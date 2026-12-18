# One-shot: queue a prompt, print reply. Usage: .\relay.ps1 -Provider claude -Prompt "Reply OK"
param([string]$Provider="claude",[string]$Prompt="Reply OK")
$body=@{model=$Provider;messages=@(@{role="user";content=$Prompt})} | ConvertTo-Json -Depth 5
$r=Invoke-RestMethod -Uri http://127.0.0.1:8790/v1/chat/completions -Method Post -ContentType "application/json" -Body $body -TimeoutSec 200
$r.choices[0].message.content
