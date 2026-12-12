# syntax=docker/dockerfile:1
# Ambiente di build Android per Cedolino: JDK 17 + Node + Android SDK.
# Il codice NON viene copiato nell'immagine: viene montato in sola lettura a runtime (vedi scripts/build-apk.ps1).
FROM eclipse-temurin:17-jdk-jammy

ENV ANDROID_HOME=/opt/android-sdk \
    ANDROID_SDK_ROOT=/opt/android-sdk \
    DEBIAN_FRONTEND=noninteractive \
    CI=1
ENV PATH=$PATH:$ANDROID_HOME/cmdline-tools/latest/bin:$ANDROID_HOME/platform-tools

RUN apt-get update \
 && apt-get install -y --no-install-recommends curl unzip git rsync ca-certificates \
 && curl -fsSL https://deb.nodesource.com/setup_24.x | bash - \
 && apt-get install -y --no-install-recommends nodejs \
 && rm -rf /var/lib/apt/lists/*

# Android command line tools (sdkmanager). Platform, build-tools e NDK li scarica Gradle alla prima build.
ARG CMDLINE_TOOLS_VERSION=13114758
RUN mkdir -p $ANDROID_HOME/cmdline-tools \
 && curl -fsSL "https://dl.google.com/android/repository/commandlinetools-linux-${CMDLINE_TOOLS_VERSION}_latest.zip" -o /tmp/ct.zip \
 && unzip -q /tmp/ct.zip -d $ANDROID_HOME/cmdline-tools \
 && mv $ANDROID_HOME/cmdline-tools/cmdline-tools $ANDROID_HOME/cmdline-tools/latest \
 && rm /tmp/ct.zip \
 && yes | sdkmanager --licenses > /dev/null \
 && sdkmanager "platform-tools"

COPY --chmod=755 <<'EOF' /usr/local/bin/build-apk
#!/usr/bin/env bash
set -euo pipefail
echo "==> Copia sorgenti (senza node_modules/android)"
mkdir -p /app
rsync -a --delete \
  --exclude node_modules --exclude android --exclude ios --exclude .expo \
  --exclude dist --exclude .git --exclude build-output \
  /src/ /app/
cd /app
echo "==> npm ci"
npm ci --no-audit --no-fund
echo "==> expo prebuild (android)"
npx expo prebuild -p android --clean --no-install
cd android
echo "==> gradle assembleRelease"
# ARCHS: architetture native (default solo arm64, valido per quasi tutti i telefoni dal 2017).
# Per tutte: ARCHS=armeabi-v7a,arm64-v8a,x86,x86_64
./gradlew assembleRelease --no-daemon -PreactNativeArchitectures="${ARCHS:-arm64-v8a}"
mkdir -p /out
cp app/build/outputs/apk/release/app-release.apk /out/cedolino.apk
echo "==> APK pronto: build-output/cedolino.apk"
EOF

WORKDIR /app
CMD ["build-apk"]
