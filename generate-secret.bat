@echo off
echo Generating NEXTAUTH_SECRET...
echo.

REM Generate a base64-encoded random string for NEXTAUTH_SECRET
REM This uses PowerShell to generate a secure random secret

powershell -Command "Write-Host '[+] Your NEXTAUTH_SECRET:' -ForegroundColor Green; Write-Host ([Convert]::ToBase64String([System.Security.Cryptography.RandomNumberGenerator]::GetBytes(32))) -ForegroundColor Yellow"

echo.
echo [*] Copy the value above and paste it into your .env.local file
echo [*] Then restart your dev server with: npm run dev
echo.
pause
