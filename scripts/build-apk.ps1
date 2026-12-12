# Genera l'APK Android dentro Docker. Requisito: Docker Desktop avviato.
# Output: build-output\cedolino.apk (copiato anche nella root del progetto)
# Uso: .\scripts\build-apk.ps1                      -> solo arm64 (veloce)
#      .\scripts\build-apk.ps1 -Archs all           -> tutte le architetture
param([string]$Archs = 'arm64-v8a')
if ($Archs -eq 'all') { $Archs = 'armeabi-v7a,arm64-v8a,x86,x86_64' }
$ErrorActionPreference = 'Stop'
$root = Split-Path $PSScriptRoot -Parent
$out = Join-Path $root 'build-output'
New-Item -ItemType Directory -Force $out | Out-Null

Write-Host '==> Build immagine (solo la prima volta e lenta)'
docker build -t cedolino-android -f (Join-Path $root 'docker\android.Dockerfile') (Join-Path $root 'docker')
if ($LASTEXITCODE -ne 0) { throw 'docker build fallito' }

Write-Host '==> Build APK nel container'
# I volumi con nome tengono in cache Gradle, npm e SDK: le build successive sono molto piu veloci.
docker run --rm `
  -e "ARCHS=$Archs" `
  -v "${root}:/src:ro" `
  -v "${out}:/out" `
  -v cedolino-gradle:/root/.gradle `
  -v cedolino-npm:/root/.npm `
  -v cedolino-sdk:/opt/android-sdk `
  cedolino-android
if ($LASTEXITCODE -ne 0) { throw 'build APK fallita' }

Copy-Item (Join-Path $out 'cedolino.apk') (Join-Path $root 'cedolino.apk') -Force
Write-Host "APK: $root\cedolino.apk"
