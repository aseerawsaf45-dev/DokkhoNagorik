# Copies the ElevenLabs API key from the clipboard into .env.local and into the Cloudflare
# secret, then clears the clipboard. The key is never printed.
# Usage: copy the key in ElevenLabs, then run:  powershell -ExecutionPolicy Bypass -File scripts\set-elevenlabs-key.ps1

$ErrorActionPreference = "Stop"
Set-Location (Split-Path $PSScriptRoot -Parent)

$key = (Get-Clipboard -Raw)
if ($key) { $key = $key.Trim() }
if (-not $key -or $key -notmatch '^sk_[A-Za-z0-9]{20,}$') {
  Write-Host "The clipboard doesn't hold an ElevenLabs key (it starts with sk_). Click Copy next to the key and run this again." -ForegroundColor Yellow
  exit 1
}

# .env.local: replace an existing line or add one.
$envFile = ".env.local"
$lines = @()
if (Test-Path $envFile) { $lines = @(Get-Content $envFile | Where-Object { $_ -notmatch '^ELEVENLABS_API_KEY=' }) }
$lines += "ELEVENLABS_API_KEY=$key"
[IO.File]::WriteAllLines((Join-Path (Get-Location) $envFile), [string[]]$lines)
Write-Host "Saved to .env.local" -ForegroundColor Green

# Cloudflare: wrangler reads the secret from standard input.
$key | npx wrangler secret put ELEVENLABS_API_KEY
if ($LASTEXITCODE -eq 0) { Write-Host "Saved as a Cloudflare secret" -ForegroundColor Green }

Set-Clipboard -Value " "
Write-Host "Clipboard cleared." -ForegroundColor Green
