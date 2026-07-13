#Requires -Version 5.1
<#
.SYNOPSIS
  Deploy static games hub to shared Hetzner server (games-thing.sytes.net via NO-IP).

.EXAMPLE
  .\deploy.ps1
#>
[CmdletBinding()]
param(
  [string]$ServerIp = "167.233.219.134",
  [string]$GamesDomain = "games-thing.sytes.net",
  [string]$SshUser = "root",
  [string]$SshKey = "$env:USERPROFILE\.ssh\id_ed25519",
  [string]$RemoteDir = "/opt/games",
  [string]$PaulFloodDir = "/opt/paulflood"
)

$ErrorActionPreference = "Stop"
$RepoRoot = Resolve-Path (Join-Path $PSScriptRoot "..\..")
$sshArgs = @()
if (Test-Path $SshKey) { $sshArgs += @("-i", $SshKey) }
$sshTarget = "$SshUser@$ServerIp"

Write-Host "Syncing games to $ServerIp..."
ssh @sshArgs -o StrictHostKeyChecking=accept-new $sshTarget "mkdir -p $RemoteDir"

$archive = Join-Path $env:TEMP "games-src.tar"
if (Test-Path $archive) { Remove-Item $archive -Force }
Push-Location $RepoRoot
try {
  tar --exclude=.git --exclude=server/node_modules --exclude=server/data `
    -cf $archive .
} finally {
  Pop-Location
}
scp @sshArgs $archive "${sshTarget}:/tmp/games-src.tar"
Remove-Item $archive -Force
scp @sshArgs (Join-Path $RepoRoot "deploy\Caddyfile.games-snippet") "${sshTarget}:/tmp/caddy-games-snippet"

$remoteScript = @(
  "set -e"
  "mkdir -p $RemoteDir"
  "tar -xf /tmp/games-src.tar -C $RemoteDir"
  "rm -f /tmp/games-src.tar"
  "rm -f $RemoteDir/CNAME"
  ""
  "PF_ENV=$PaulFloodDir/deploy/.env"
  "if ! grep -q '^GAMES_DOMAIN=' `"`$PF_ENV`"; then"
  "  echo GAMES_DOMAIN=$GamesDomain >> `"`$PF_ENV`""
  "else"
  "  sed -i 's/^GAMES_DOMAIN=.*/GAMES_DOMAIN=$GamesDomain/' `"`$PF_ENV`""
  "fi"
  ""
  "CADDY=$PaulFloodDir/deploy/Caddyfile"
  "if ! grep -q 'root \* /srv/games' `"`$CADDY`"; then"
  "  cat /tmp/caddy-games-snippet >> `"`$CADDY`""
  "fi"
  "rm -f /tmp/caddy-games-snippet"
  ""
  "COMPOSE=$PaulFloodDir/deploy/docker-compose.prod.yml"
  "if ! grep -q '/opt/games:/srv/games' `"`$COMPOSE`"; then"
  "  sed -i '/Caddyfile:\/etc\/caddy\/Caddyfile/a\\      - /opt/games:/srv/games:ro' `"`$COMPOSE`""
  "fi"
  "if ! grep -q 'GAMES_DOMAIN:' `"`$COMPOSE`"; then"
  "  sed -i '/GAMES_DOMAIN/d' `"`$COMPOSE`""
  "  sed -i '/MINI_DOMAIN:/a\\      GAMES_DOMAIN: \\\${GAMES_DOMAIN:-}' `"`$COMPOSE`""
  "fi"
  ""
  "cd $PaulFloodDir/deploy"
  "export COMPOSE_PROJECT_NAME=paulflood"
  "docker compose -f docker-compose.prod.yml --env-file .env up -d --force-recreate caddy"
) -join "`n"

ssh @sshArgs $sshTarget $remoteScript
if ($LASTEXITCODE -ne 0) { Write-Error "Deploy failed" }

Write-Host ""
Write-Host "Games hub deployed: https://$GamesDomain"
Write-Host "NO-IP: point $GamesDomain to $ServerIp (A record / hostname). No TXT needed."
