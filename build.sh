#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
sdk=${ANDROID_HOME:?Set ANDROID_HOME}
tools=${BUILD_TOOLS:-$sdk/build-tools/35.0.0}
platform=${ANDROID_JAR:-$sdk/platforms/android-35/android.jar}
out=$(mktemp -d)
trap 'rm -rf "$out"' EXIT
mkdir -p builds "$out/classes"
compiler=(javac)
if [[ -n ${ECJ:-} ]]; then compiler=(java -jar "$ECJ"); fi
"${compiler[@]}" -source 8 -target 8 -bootclasspath "$platform:$tools/core-lambda-stubs.jar" -d "$out/classes" android/Ranch.java
"$tools/d8" --min-api 26 --lib "$platform" --output "$out" "$out/classes/de/sonnenbach/fantasticranch/"*.class
"$tools/aapt" package -f -M android/AndroidManifest.xml -I "$platform" -S android/res -A src -F "$out/game.apk"
zip -qj "$out/game.apk" "$out/classes.dex"
"$tools/zipalign" -f 4 "$out/game.apk" "$out/aligned.apk"
key=${KEYSTORE:-$HOME/.android/debug.keystore}
if [[ -z ${KEYSTORE:-} ]]; then
  export STOREPASS=android
  if [[ ! -f $key ]]; then
    mkdir -p "$(dirname "$key")"
    keytool -genkeypair -keystore "$key" -alias androiddebugkey -storepass:env STOREPASS -keypass:env STOREPASS -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Android Debug,O=Android,C=DE"
  fi
fi
apk=builds/Fantastic-Ranch-0.10.0.apk
"$tools/apksigner" sign --ks "$key" --ks-pass env:STOREPASS --v4-signing-enabled false --out "$apk" "$out/aligned.apk"
"$tools/apksigner" verify --verbose "$apk"
sha256sum "$apk" > "$apk.sha256"
