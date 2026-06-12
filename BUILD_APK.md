# Build Your Personal Sangeet Guru APK (Virus-Free)

This app is **built by you, on your computer**, from open source code in this folder.  
No ads, no trackers, no cloud, no third-party SDKs — only:

- Your Next.js app (static files)
- [Capacitor](https://capacitorjs.com/) (official Ionic wrapper)
- Standard Android WebView

**Why this is virus-free:** You compile the APK yourself from source. Nothing is downloaded from random websites. Scan the APK with Windows Defender or [VirusTotal](https://www.virustotal.com/) after building if you want extra confidence.

---

## Requirements (one-time)

1. **Node.js** 20+ (you already have this)
2. **Android Studio** — https://developer.android.com/studio  
   Install → open → SDK Manager → install **Android SDK** + **Build Tools**
3. **Set SDK path** (required for APK build):

**Option A — Environment variable (PowerShell as Admin):**
```powershell
[System.Environment]::SetEnvironmentVariable("ANDROID_HOME", "$env:LOCALAPPDATA\Android\Sdk", "User")
```

**Option B — Create `android/local.properties` file:**
```
sdk.dir=C\:\\Users\\YOUR_USERNAME\\AppData\\Local\\Android\\Sdk
```
(Copy from `android/local.properties.example` and fix your username)

Add to PATH: `%LOCALAPPDATA%\Android\Sdk\platform-tools`

---

## Build steps

```powershell
cd D:\PROJECT\SangeetGuru

# 1. Install dependencies (includes Capacitor)
npm install

# 2. Build static web app → creates /out folder
npm run build

# 3. First time only — add Android project
npx cap add android

# 4. Sync web files into Android project
npx cap sync android

# 5. Build debug APK (for personal install — no Play Store)
cd android
.\gradlew assembleDebug
```

**Your APK file:**

```
android\app\build\outputs\apk\debug\app-debug.apk
```

Copy to phone → open → allow "Install from unknown sources" for your file manager only.

---

## Permissions (minimal & safe)

The app only needs:

| Permission | Why |
|------------|-----|
| `RECORD_AUDIO` | Pitch Lab + voice recording |
| `INTERNET` | Optional — only if you use browser features; app works offline |

**No** contacts, location, SMS, or storage access to external servers.

After `cap add android`, verify `android/app/src/main/AndroidManifest.xml` contains only:

```xml
<uses-permission android:name="android.permission.RECORD_AUDIO" />
```

Remove any permission you do not want (e.g. `ACCESS_FINE_LOCATION` if Capacitor added it).

---

## Rebuild after code changes

```powershell
npm run build
npx cap sync android
cd android
.\gradlew assembleDebug
```

Or use the shortcut:

```powershell
npm run apk
```

---

## Install on phone

1. Enable **Developer options** → **USB debugging** (optional, for USB install)
2. Or copy `app-debug.apk` via USB / Google Drive / email to phone
3. Tap APK → Install
4. Open **Sangeet Guru** — grant microphone when asked

---

## Release APK (optional, signed)

For a permanent install without "debug" label, create your own keystore (never share it):

```powershell
keytool -genkey -v -keystore sangeet-guru.keystore -alias sangeetguru -keyalg RSA -keysize 2048 -validity 10000
```

Configure signing in `android/app/build.gradle` — see Android Studio docs.

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| Mic not working in APK | Grant microphone in Android Settings → Apps → Sangeet Guru |
| Tanpura silent | Turn up media volume; tap Start after opening app |
| Build fails | Open `android/` in Android Studio → let Gradle sync |
| White screen | Run `npm run build` then `npx cap sync android` again |

---

## What is NOT in this APK

- ❌ Play Store publishing
- ❌ Firebase / analytics
- ❌ Ad networks
- ❌ Cloud database
- ❌ Hidden background services

Your lessons, progress, and recordings stay **on your phone only**.
