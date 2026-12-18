<#
.SYNOPSIS
  Build the Freefall MSI for Windows x64: the client and the bundled brain.

.DESCRIPTION
  1. cargo build --locked --release of freefall-windows. With -SileroModel
     (patch 7) it is built with Silero voice detection, and sherpa-onnx's DLLs
     and silero_vad.onnx (checked against its SHA-256) go into bin\.
  2. Python, checked against the SHA-256 you pass. Default (patch 15,
     -PythonKind embed): python.org's Windows embeddable package for x64, the
     smallest CPython (about 11 MB zipped). -PythonKind standalone keeps the
     python-build-standalone "install_only" archive of patches 1 to 14.
  3. The brain from this checkout with its pinned packages, wheels only.
     Default: only the 12 packages the brain runs on (brain-windows.txt) and
     no unused Pillow codecs (AVIF, WebP, fonts, colour profiles, Tk): about
     8 MB instead of 43 MB. -FullBrain installs every pinned dependency,
     which `freefall mcp` and signed in-place updates need.
  4. WiX Toolset 5 (pinned) builds out\Freefall-<version>-x64.msi.

  It builds a file. It does not sign, upload or publish anything.
  Patch 7: first run on a real machine is the laptop test in the batch prompt.

.EXAMPLE
  pwsh clients/windows/packaging/build-msi.ps1 -PythonUrl <python-3.13.x-embed-amd64.zip URL> -PythonSha256 <hex from python.org>
  pwsh clients/windows/packaging/build-msi.ps1 -PythonKind standalone -PythonUrl <archive URL> -PythonSha256 <hex> -FullBrain
#>
param(
  [Parameter(Mandatory = $true)] [string] $PythonUrl,
  [Parameter(Mandatory = $true)] [ValidatePattern('^[0-9a-fA-F]{64}$')] [string] $PythonSha256,
  [string] $Version = "0.2.1",
  [string] $SileroModel = "",
  [string] $WixVersion = "5.0.2",
  [ValidateSet("embed", "standalone")] [string] $PythonKind = "embed",
  [switch] $FullBrain,
  # embed only: a Python on this build machine runs pip for the brain.
  [string] $HostPython = "py"
)

$ErrorActionPreference = "Stop"
Set-StrictMode -Version Latest

# silero_vad.onnx from k2-fsa/sherpa-onnx's asr-models release (MIT), 643,854 bytes.
$SileroSha256 = "9E2449E1087496D8D4CABA907F23E0BD3F78D91FA552479BB9C23AC09CBB1FD6"
$WithSilero = [bool]$SileroModel
if ($WithSilero) {
  $Got = (Get-FileHash -Algorithm SHA256 -LiteralPath $SileroModel).Hash
  if ($Got -ne $SileroSha256) { throw "silero_vad.onnx SHA-256 is $Got, expected $SileroSha256" }
}

$Here = $PSScriptRoot
$Root = (Resolve-Path -LiteralPath (Join-Path $Here "..\..\..")).Path
$Out = Join-Path $Here "out"
$Stage = Join-Path $Out "stage"
$Target = Join-Path $Out "target"

if (Test-Path -LiteralPath $Stage) { Remove-Item -LiteralPath $Stage -Recurse -Force }
New-Item -ItemType Directory -Force -Path (Join-Path $Stage "bin"), (Join-Path $Stage "brain") | Out-Null

Write-Host "1/4 client (release)"
# No build-machine paths in the binary: panic locations name the checkout
# and the cargo registry (which holds the user name); map both to neutral names.
$CargoHome = if ($env:CARGO_HOME) { $env:CARGO_HOME } else { Join-Path $HOME ".cargo" }
$PreviousRustFlags = $env:RUSTFLAGS
try {
  $env:RUSTFLAGS = "--remap-path-prefix=$Root=freefall --remap-path-prefix=$CargoHome=cargo"
  # Our own target folder, so a CARGO_TARGET_DIR set in the shell can't send
  # the build elsewhere, and sherpa-onnx's DLLs are found below.
  $Features = if ($WithSilero) { @("--features", "silero") } else { @() }
  cargo build --locked --release --manifest-path (Join-Path $Root "clients\Cargo.toml") --target-dir $Target -p freefall-windows --bin freefall-windows @Features
  if ($LASTEXITCODE -ne 0) { throw "cargo build failed" }
} finally {
  $env:RUSTFLAGS = $PreviousRustFlags
}
$Bin = Join-Path $Stage "bin"
Copy-Item -LiteralPath (Join-Path $Target "release\freefall-windows.exe") -Destination $Bin
if ($WithSilero) {
  # The client loads sherpa-onnx-c-api.dll, which loads onnxruntime.dll: all
  # of the prebuilt package's DLLs go beside the exe, and the model too
  # (the client looks for silero_vad.onnx in its own folder).
  $Dlls = @(Get-ChildItem -Path (Join-Path $Target "sherpa-onnx-prebuilt\*\lib\*.dll"))
  if ($Dlls.Count -lt 2) { throw "sherpa-onnx's DLLs were not found under $Target\sherpa-onnx-prebuilt" }
  $Dlls | Copy-Item -Destination $Bin
  Copy-Item -LiteralPath $SileroModel -Destination (Join-Path $Bin "silero_vad.onnx")
}

$PyDir = Join-Path $Stage "brain\python"
$Trimmed = Join-Path $Here "brain-windows.txt"
if ($PythonKind -eq "embed") {
  Write-Host "2/4 embeddable Python, checked"
  $Archive = Join-Path $Out "python-embed.zip"
  Invoke-WebRequest -Uri $PythonUrl -OutFile $Archive -UseBasicParsing
  $Actual = (Get-FileHash -Algorithm SHA256 -LiteralPath $Archive).Hash
  if ($Actual -ne $PythonSha256.ToUpperInvariant()) { throw "Python zip SHA-256 is $Actual, expected $PythonSha256" }
  Expand-Archive -LiteralPath $Archive -DestinationPath $PyDir
  $Python = Join-Path $PyDir "python.exe"
  $Pth = @(Get-ChildItem -LiteralPath $PyDir -Filter "python3*._pth")
  if ($Pth.Count -ne 1) { throw "the zip has no single python3XX._pth (use the embeddable package)" }
  $PyVer = $Pth[0].BaseName -replace '^python3', '3.'
  $Site = Join-Path $PyDir "Lib\site-packages"
  New-Item -ItemType Directory -Path $Site -Force | Out-Null
  # The ._pth file is the whole search path: add site-packages, keep site off
  # (no .pth files, no user site), so only what this build installs loads.
  Add-Content -LiteralPath $Pth[0].FullName -Value "Lib\site-packages" -Encoding ascii

  Write-Host "3/4 brain and its pinned packages (wheels only)"
  $Wheels = Join-Path $Out "wheels"
  & $HostPython -m pip wheel --disable-pip-version-check --no-cache-dir --no-deps -w $Wheels $Root
  if ($LASTEXITCODE -ne 0) { throw "cannot build the brain wheel (needs pip on $HostPython)" }
  $BrainWheel = @(Get-ChildItem -LiteralPath $Wheels -Filter "freefall-*.whl")
  if ($BrainWheel.Count -ne 1) { throw "expected one freefall wheel in $Wheels" }
  $Target = @("--disable-pip-version-check", "--no-cache-dir", "--no-compile", "--target", $Site,
    "--platform", "win_amd64", "--python-version", $PyVer, "--implementation", "cp",
    "--abi", ("cp" + ($PyVer -replace '\.', '')), "--only-binary=:all:")
  if ($FullBrain) {
    & $HostPython -m pip install @Target $BrainWheel[0].FullName
  } else {
    & $HostPython -m pip install @Target -r $Trimmed
    if ($LASTEXITCODE -ne 0) { throw "pip install of the brain's packages failed" }
    & $HostPython -m pip install @Target --no-deps $BrainWheel[0].FullName
  }
  if ($LASTEXITCODE -ne 0) { throw "pip install of the brain failed" }
  $Bin = Join-Path $Site "bin"
  if (Test-Path -LiteralPath $Bin) { Remove-Item -LiteralPath $Bin -Recurse -Force }
} else {
  Write-Host "2/4 standalone Python, checked"
  $Archive = Join-Path $Out "python.tar.gz"
  Invoke-WebRequest -Uri $PythonUrl -OutFile $Archive -UseBasicParsing
  $Actual = (Get-FileHash -Algorithm SHA256 -LiteralPath $Archive).Hash
  if ($Actual -ne $PythonSha256.ToUpperInvariant()) { throw "Python archive SHA-256 is $Actual, expected $PythonSha256" }
  tar -xzf $Archive -C (Join-Path $Stage "brain")
  if ($LASTEXITCODE -ne 0) { throw "cannot extract the Python archive" }
  $Python = Join-Path $PyDir "python.exe"
  if (-not (Test-Path -LiteralPath $Python)) { throw "the archive has no python\python.exe (use an install_only build)" }

  Write-Host "3/4 brain and its pinned packages (wheels only)"
  if ($FullBrain) {
    & $Python -I -m pip install --disable-pip-version-check --no-cache-dir --no-compile --no-warn-script-location --only-binary=:all: $Root
  } else {
    & $Python -I -m pip install --disable-pip-version-check --no-cache-dir --no-compile --no-warn-script-location --only-binary=:all: -r $Trimmed
    if ($LASTEXITCODE -ne 0) { throw "pip install of the brain's packages failed" }
    & $Python -I -m pip install --disable-pip-version-check --no-cache-dir --no-compile --no-warn-script-location --no-deps $Root
  }
  if ($LASTEXITCODE -ne 0) { throw "pip install of the brain failed" }
  $Site = Join-Path $PyDir "Lib\site-packages"
}
if (-not $FullBrain) {
  # Pillow codecs the brain never uses (it reads and writes JPEG and PNG
  # only; tests pass with these removed). About 10.9 MB on Windows.
  foreach ($m in "_avif", "_webp", "_imagingtk", "_imagingcms", "_imagingft") {
    Get-ChildItem -LiteralPath (Join-Path $Site "PIL") -Filter "$m.*.pyd" | Remove-Item -Force
  }
}
# Strip this machine's paths, as the macOS DMG build does:
# - direct_url.json records the checkout this was installed from (file:///...);
# - console-script launchers in Scripts\ embed the build-time python.exe path
#   (the brain runs as `python.exe -m freefall.cli`, pip as `python -m pip`);
# - byte-code is compiled once here with the stage folder stripped (-s) and a
#   neutral prefix (-p), and unchecked-hash so it stays valid wherever it lands.
#   -B and -f, as the macOS DMG build does: -I ignores PYTHONDONTWRITEBYTECODE,
#   so the modules compileall and its workers import would be cached with full
#   paths first and then skipped as up to date.
Get-ChildItem -LiteralPath (Join-Path $PyDir "Lib\site-packages") -Recurse -Filter "direct_url.json" | Remove-Item -Force
$Scripts = Join-Path $PyDir "Scripts"
if (Test-Path -LiteralPath $Scripts) { Remove-Item -LiteralPath $Scripts -Recurse -Force }
Get-ChildItem -LiteralPath $PyDir -Recurse -Directory -Filter "__pycache__" | Remove-Item -Recurse -Force
& $Python -I -B -m compileall -f -q -j 0 --invalidation-mode unchecked-hash -s $PyDir -p "brain\python" (Join-Path $PyDir "Lib")
if ($LASTEXITCODE -ne 0) { throw "compileall failed" }
& $Python -I -B -c "import freefall, sys; print('brain', freefall.__name__, sys.version)"
if ($LASTEXITCODE -ne 0) { throw "the bundled brain does not import" }
Copy-Item -LiteralPath (Join-Path $Here "freefall-brain.cmd") -Destination $Stage
Copy-Item -LiteralPath (Join-Path $Root "LICENSE") -Destination (Join-Path $Stage "LICENSE.txt")

# Nothing in the package may name the checkout or the stage folder: fail the
# build if any file does. The cargo home (the build user's profile) is checked
# in the files we build ourselves: the client, the brain's own package, its
# dist-info and the launcher. Not in the prebuilt PyPI wheels: their Rust
# extensions (cryptography, pydantic-core, rpds-py) are built by their
# maintainers on GitHub-hosted runners and carry that runner's
# C:\Users\runneradmin\.cargo paths, the same string as this runner's cargo
# home but not this machine.
$Needles = @($Root, $Stage) | ForEach-Object { $_; $_.Replace('\', '/') } | Select-Object -Unique
$CargoNeedles = @($CargoHome) | ForEach-Object { $_; $_.Replace('\', '/') } | Select-Object -Unique
$SitePackages = Join-Path $PyDir "Lib\site-packages"
$Own = @(Get-Item -LiteralPath (Join-Path $Stage "bin\freefall-windows.exe")) +
  @(Get-ChildItem -LiteralPath $SitePackages -Directory | Where-Object { $_.Name -eq "freefall" -or $_.Name -like "freefall-*.dist-info" } |
    Get-ChildItem -Recurse -File) +
  @(Get-Item -LiteralPath (Join-Path $Stage "freefall-brain.cmd"))
if ($Own.Count -lt 3) { throw "the files to check for the cargo home were not found" }
$Hits = @(Get-ChildItem -LiteralPath $Stage -Recurse -File | Select-String -SimpleMatch -Pattern $Needles -List) +
  @($Own | Select-String -SimpleMatch -Pattern $CargoNeedles -List)
if ($Hits) {
  $Hits | ForEach-Object { Write-Host "build path in: $($_.Path)" }
  throw "build-machine paths left in the package (see above)"
}

Write-Host "4/4 MSI (WiX $WixVersion)"
# Keep each pin in its own directory so changing -WixVersion or building
# another release cannot silently reuse the previous wix.exe.
$Tools = Join-Path $Out ("tools\wix-" + [Uri]::EscapeDataString($WixVersion))
if (-not (Test-Path -LiteralPath (Join-Path $Tools "wix.exe"))) {
  dotnet tool install --tool-path $Tools wix --version $WixVersion
  if ($LASTEXITCODE -ne 0) { throw "cannot install WiX $WixVersion" }
}
$Msi = Join-Path $Out "Freefall-$Version-x64.msi"
& (Join-Path $Tools "wix.exe") build (Join-Path $Here "Freefall.wxs") -arch x64 -d "Version=$Version" -d "StageDir=$Stage" -o $Msi
if ($LASTEXITCODE -ne 0) { throw "wix build failed" }

$Hash = (Get-FileHash -Algorithm SHA256 -LiteralPath $Msi).Hash
Write-Host "built $Msi"
Write-Host "sha256 $Hash"
Write-Host "Not signed and not published. Install for a test with: msiexec /i `"$Msi`""
