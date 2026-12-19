# Asks for the Google Cloud (Vertex AI) API key at a hidden prompt and saves it into .env.local and into the
# Cloudflare secret GEMINI_API_KEY. The key is never printed.
# Usage: run this, copy the key in Google Cloud, paste it at the prompt:  powershell -ExecutionPolicy Bypass -File scripts\set-gemini-key.ps1

$ErrorActionPreference = "Stop"
Set-Location (Split-Path $PSScriptRoot -Parent)

# Ask for the key at a hidden prompt: paste it with right-click or Ctrl+V, then press Enter.
$secure = Read-Host -AsSecureString "Paste the API key (it stays hidden) and press Enter"
$key = [Runtime.InteropServices.Marshal]::PtrToStringAuto([Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure))
if ($key) { $key = $key.Trim() }
if (-not $key -or $key -notmatch '^[A-Za-z0-9._\-]{30,200}$') {
  Write-Host "That doesn't look like an API key. In Google Cloud click Copy key, run this again and paste at the prompt." -ForegroundColor Yellow
  exit 1
}

$envFile = ".env.local"
$lines = @()
if (Test-Path $envFile) { $lines = @(Get-Content $envFile | Where-Object { $_ -notmatch '^GEMINI_API_KEY=' }) }
$lines += "GEMINI_API_KEY=$key"
[IO.File]::WriteAllLines((Join-Path (Get-Location) $envFile), [string[]]$lines)
Write-Host "Saved to .env.local" -ForegroundColor Green

$key | npx wrangler secret put GEMINI_API_KEY
if ($LASTEXITCODE -eq 0) { Write-Host "Saved as a Cloudflare secret" -ForegroundColor Green } else { Write-Host "Cloudflare step failed: run 'npx wrangler login' and then this script again." -ForegroundColor Yellow }

Set-Clipboard -Value " "
Write-Host "Clipboard cleared." -ForegroundColor Green
