# Laptop worker: generic UIA browser relay. No API keys, no CLI relay.
# Run: powershell -ExecutionPolicy Bypass -File worker.ps1
# Polls queue\*.job.json, opens provider in Brave, UIA finds message box, types, polls reply text diff.
param([string]$QueueDir="$PSScriptRoot\queue",[int]$PollMs=300,[int]$ReplyTimeoutSec=170)
Add-Type -AssemblyName UIAutomationClient
Add-Type -AssemblyName System.Windows.Forms
New-Item -ItemType Directory -Force $QueueDir | Out-Null
function Get-Texts($root){
  $els=$root.FindAll([System.Windows.Automation.TreeScope]::Descendants,[System.Windows.Automation.Condition]::TrueCondition)
  $out=@(); foreach($e in $els){ try{ $n=$e.Current.Name; if($n -and $n.Length -gt 20){$out+=$n} }catch{} }
  return $out
}
function Find-Box($root,$names){
  $els=$root.FindAll([System.Windows.Automation.TreeScope]::Descendants,[System.Windows.Automation.Condition]::TrueCondition)
  $cands=@()
  foreach($e in $els){ try{
    $ct=$e.Current.ControlType.ProgrammaticName
    if($ct -match 'Edit|Document' -and $e.Current.Name -notmatch 'Address|Search'){
      $score=0; foreach($n in $names){ if($e.Current.Name -like "*$n*"){$score+=10} }
      if($e.Current.IsKeyboardFocusable){$score+=5}
      $cands+=@{el=$e;score=$score;name=$e.Current.Name}
    }}catch{} }
  if($cands.Count){ return ($cands | Sort-Object score -Descending | Select-Object -First 1).el }
  return $null
}
function Run-Job($job){
  $browser=if($job.browser){"$($job.browser).exe"}else{"brave.exe"}
  Start-Process $browser $job.url; Start-Sleep -Seconds 3
  $procName=[IO.Path]::GetFileNameWithoutExtension($browser)
  $p=Get-Process $procName -ErrorAction SilentlyContinue | Where-Object MainWindowTitle | Select-Object -First 1
  if(-not $p){ throw "browser $browser not found" }
  (New-Object -ComObject WScript.Shell).AppActivate($p.Id) | Out-Null; Start-Sleep -Milliseconds 500
  $root=[System.Windows.Automation.AutomationElement]::FromHandle($p.MainWindowHandle)
  $before=Get-Texts $root
  $box=$null; $deadline=(Get-Date).AddSeconds(20)
  while(-not $box -and (Get-Date) -lt $deadline){ $box=Find-Box $root $job.box; if(-not $box){Start-Sleep -Milliseconds 500; $root=[System.Windows.Automation.AutomationElement]::FromHandle($p.MainWindowHandle)} }
  if(-not $box){ throw "message box not found for $($job.provider); login/page check needed" }
  $box.SetFocus(); Start-Sleep -Milliseconds 300
  [System.Windows.Forms.Clipboard]::SetText([string]$job.prompt)
  [System.Windows.Forms.SendKeys]::SendWait("^v"); Start-Sleep -Milliseconds 300
  [System.Windows.Forms.SendKeys]::SendWait("{ENTER}")
  $stable=0; $last=""; $deadline=(Get-Date).AddSeconds($ReplyTimeoutSec)
  while((Get-Date) -lt $deadline){
    Start-Sleep -Milliseconds 800
    $root=[System.Windows.Automation.AutomationElement]::FromHandle($p.MainWindowHandle)
    $new=@(Get-Texts $root | Where-Object { $before -notcontains $_ -and $_ -ne $job.prompt })
    $cur=($new | Select-Object -Last 3) -join "`n"
    if($cur -and $cur -eq $last){ $stable++ } else { $stable=0; $last=$cur }
    if($stable -ge 3 -and $last){ return $last }
  }
  if($last){ return $last }; throw "reply timeout $($job.provider)"
}
Write-Host "worker polling $QueueDir"
while($true){
  $jobs=Get-ChildItem $QueueDir -Filter *.job.json -ErrorAction SilentlyContinue | Sort-Object LastWriteTime
  foreach($f in $jobs){
    $job=Get-Content $f.FullName -Raw | ConvertFrom-Json
    $result=Join-Path $QueueDir "$($job.id).result.json"
    try{ $text=Run-Job $job; @{ok=$true;text=$text;provider=$job.provider} | ConvertTo-Json | Set-Content $result }
    catch{ @{ok=$false;error=$_.Exception.Message;provider=$job.provider} | ConvertTo-Json | Set-Content $result }
    Remove-Item $f.FullName -Force -ErrorAction SilentlyContinue
  }
  Start-Sleep -Milliseconds $PollMs
}
