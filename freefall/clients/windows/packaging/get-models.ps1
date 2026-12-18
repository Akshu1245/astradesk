<#
.SYNOPSIS
  Fetch Freefall's on-device speech models once, into %LOCALAPPDATA%\Freefall\models.

.DESCRIPTION
  The models are not in freefall-windows.exe or the MSI, so the exe and the
  installer stay small. Run this once; then pass `default` instead of a folder:
    freefall-windows --listen --stt-local default --voice-kokoro default ...

  Each archive is checked against its SHA-256 before it is unpacked; a
  mismatch stops the script and deletes the download. A model already
  unpacked is skipped. Nothing else is downloaded or changed.

  Sources (k2-fsa/sherpa-onnx GitHub releases, Apache-2.0 project):
    speech to text  sherpa-onnx-streaming-zipformer-en-2023-06-26  310,414,022 bytes
    voice           kokoro-int8-multi-lang-v1_1                    147,052,523 bytes
  Silero (643,854 bytes) is small and ships in the MSI's bin\ instead.

  End of speech (patch 18), one file, from pipecat-ai's Hugging Face page
  (BSD-2-Clause):
    smart-turn-v3.2-cpu.onnx                                         8,679,182 bytes

.PARAMETER Only
  stt, kokoro or turn to fetch just one.
#>
param([ValidateSet("all", "stt", "kokoro", "turn")] [string] $Only = "all")

$ErrorActionPreference = "Stop"
Set-StrictMode -Version Latest

$Base = "https://github.com/k2-fsa/sherpa-onnx/releases/download"
$Models = @(
  @{ Key = "stt"; Name = "sherpa-onnx-streaming-zipformer-en-2023-06-26"; Url = "$Base/asr-models/sherpa-onnx-streaming-zipformer-en-2023-06-26.tar.bz2"; Sha = "639E25B578E9E997131402199419C13A941F8E4E198E2DA1CE57DBF5CF401282" },
  @{ Key = "kokoro"; Name = "kokoro-int8-multi-lang-v1_1"; Url = "$Base/tts-models/kokoro-int8-multi-lang-v1_1.tar.bz2"; Sha = "259C9C8BC906D6078E4E0570421885DABB68B539C2F970FCBB890A58EEAF3E9C" },
  # A single file, not an archive: saved as smart-turn-v3.2\smart-turn-v3.2-cpu.onnx.
  @{ Key = "turn"; Name = "smart-turn-v3.2"; File = "smart-turn-v3.2-cpu.onnx"; Url = "https://huggingface.co/pipecat-ai/smart-turn-v3/resolve/main/smart-turn-v3.2-cpu.onnx"; Sha = "2BB026316B14A660486A75B1733CD3FBAB8C2FD0314DC9AF7BE49F8CCA967E4F" }
)

$Root = if ($env:FREEFALL_HOME) { Join-Path $env:FREEFALL_HOME "models" } else { Join-Path $env:LOCALAPPDATA "Freefall\models" }
New-Item -ItemType Directory -Force -Path $Root | Out-Null

foreach ($m in $Models) {
  if ($Only -ne "all" -and $Only -ne $m.Key) { continue }
  $Dest = Join-Path $Root $m.Name
  if (Test-Path -LiteralPath $Dest -PathType Container) {
    Write-Host "$($m.Name): already here"
    continue
  }
  if ($m.ContainsKey("File")) {
    New-Item -ItemType Directory -Force -Path $Dest | Out-Null
    $Out = Join-Path $Dest $m.File
    Write-Host "$($m.Name): downloading"
    & curl.exe -fL --retry 2 -o $Out $m.Url
    if ($LASTEXITCODE -ne 0) { Remove-Item -Recurse -Force -ErrorAction SilentlyContinue $Dest; throw "$($m.Name): download failed" }
    $Got = (Get-FileHash -Algorithm SHA256 -LiteralPath $Out).Hash
    if ($Got -ne $m.Sha) { Remove-Item -Recurse -Force $Dest; throw "$($m.Name): SHA-256 is $Got, expected $($m.Sha)" }
    Write-Host "$($m.Name): ready at $Out"
    continue
  }
  $Archive = Join-Path $Root "$($m.Name).tar.bz2"
  Write-Host "$($m.Name): downloading"
  # curl.exe ships with Windows 10 1803 and later; -f fails on HTTP errors.
  & curl.exe -fL --retry 2 -o $Archive $m.Url
  if ($LASTEXITCODE -ne 0) { Remove-Item -Force -ErrorAction SilentlyContinue $Archive; throw "$($m.Name): download failed" }
  $Got = (Get-FileHash -Algorithm SHA256 -LiteralPath $Archive).Hash
  if ($Got -ne $m.Sha) { Remove-Item -Force $Archive; throw "$($m.Name): SHA-256 is $Got, expected $($m.Sha)" }
  # tar.exe (bsdtar) ships with Windows 10 1803 and later and reads bzip2.
  & tar.exe -xjf $Archive -C $Root
  if ($LASTEXITCODE -ne 0) { throw "$($m.Name): unpacking failed" }
  Remove-Item -Force $Archive
  if (-not (Test-Path -LiteralPath $Dest -PathType Container)) { throw "$($m.Name): the archive did not hold $($m.Name)" }
  Write-Host "$($m.Name): ready at $Dest"
}
