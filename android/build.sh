#!/usr/bin/env bash
# Builds the Android APK. The web app at the repo root is bundled as the app's assets.
#   sudo apt-get install android-sdk-platform-23 aapt dalvik-exchange zipalign apksigner default-jdk
# Signing: set KEYSTORE / KS_PASS (a new key is generated if none exists — keep it private and reuse it for updates).
set -euo pipefail
cd "$(dirname "$0")"
ANDROID_JAR=${ANDROID_JAR:-/usr/lib/android-sdk/platforms/android-23/android.jar}
OUT=build
KS=${KEYSTORE:-keystore/makhzan-release.jks}
KS_PASS=${KS_PASS:?set KS_PASS to your keystore password}
rm -rf "$OUT"; mkdir -p "$OUT"/{gen,obj,assets/www}
(cd .. && tar --exclude=./android --exclude=./download --exclude=./.git --exclude=./README.md --exclude=./.gitignore --exclude=./.nojekyll -cf - .) | tar -xf - -C "$OUT/assets/www"
aapt package -f -m -J "$OUT/gen" -M app/AndroidManifest.xml -S app/res -A "$OUT/assets" -I "$ANDROID_JAR" -0 arsc -F "$OUT/unsigned.apk"
javac -nowarn -Xlint:-options -source 8 -target 8 -encoding UTF-8 -bootclasspath "$ANDROID_JAR" -d "$OUT/obj" $(find app/src "$OUT/gen" -name '*.java')
dalvik-exchange --dex --min-sdk-version=21 --output="$OUT/classes.dex" "$OUT/obj"
(cd "$OUT" && aapt add -f unsigned.apk classes.dex >/dev/null)
if [ ! -f "$KS" ]; then mkdir -p "$(dirname "$KS")"; keytool -genkeypair -keystore "$KS" -storepass "$KS_PASS" -keypass "$KS_PASS" -alias makhzan -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Makhzan" >/dev/null 2>&1; fi
zipalign -f -p 4 "$OUT/unsigned.apk" "$OUT/aligned.apk"
apksigner sign --ks "$KS" --ks-pass "pass:$KS_PASS" --ks-key-alias makhzan --out "$OUT/makhzan.apk" "$OUT/aligned.apk"
apksigner verify "$OUT/makhzan.apk" && ls -lh "$OUT/makhzan.apk"
