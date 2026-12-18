<#
For an agent with a shell on this laptop (Juno, Dude, Instinct): take the
next planner request for your brain, then write your answer.

  # wait up to 10 minutes for the next request; prints it as JSON
  powershell -File scripts\brain_inbox.ps1 -Brain juno -Next -Wait 600

  # answer it: one -Lines item per command line
  powershell -File scripts\brain_inbox.ps1 -Brain juno -Id <id> -Lines 'open "notepad"','done "Notepad is open"'

Requests hold the screen as text. They are deleted once answered or timed out.
#>
param(
  [Parameter(Mandatory)][ValidateSet('juno','dude','instinct')][string]$Brain,
  [switch]$Next,
  [int]$Wait = 600,
  [string]$Id,
  [string[]]$Lines
)
$ErrorActionPreference = 'Stop'
$root = if ($env:FREEFALL_BRIDGE_DIR) { $env:FREEFALL_BRIDGE_DIR } else { Join-Path $env:LOCALAPPDATA 'Freefall\bridge' }
$inbox = Join-Path $root "$Brain\inbox"
$outbox = Join-Path $root "$Brain\outbox"

if ($Next) {
  $end = (Get-Date).AddSeconds($Wait)
  while ((Get-Date) -lt $end) {
    $f = Get-ChildItem -Path $inbox -Filter '*.json' -ErrorAction SilentlyContinue | Sort-Object Name | Select-Object -First 1
    if ($f) { Get-Content -Raw -Encoding UTF8 $f.FullName; exit 0 }
    Start-Sleep -Milliseconds 200
  }
  Write-Output "NO_REQUEST within $Wait s"
  exit 3
}

if (-not $Id -or -not $Lines) { throw 'give -Next, or -Id and -Lines' }
if ($Id -notmatch '^[0-9]{8}-[0-9]{6}-[0-9a-f]{6}$') { throw "bad id $Id" }
if (-not (Test-Path (Join-Path $inbox "$Id.json"))) { throw "no open request $Id (answered or timed out)" }
$out = Join-Path $outbox "$Id.txt"
$part = "$out.part"
[IO.File]::WriteAllText($part, ($Lines -join "`n") + "`n", (New-Object Text.UTF8Encoding $false))
Move-Item -Force $part $out
Write-Output "ANSWERED $Id"
