# Google Sign-In & Drive Backup Setup ($0)

Follow these steps once to enable **Sign in with Google** and optional **Google Drive** sync.

## 1. Firebase project (Spark — free, no credit card)

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. **Add project** → name it `sangeet-guru` (or any name)
3. Disable Google Analytics if you want zero telemetry
4. Choose **Spark plan** only — do **not** upgrade to Blaze

## 2. Enable Google Sign-In

1. Firebase → **Build** → **Authentication** → **Get started**
2. **Sign-in method** → **Google** → Enable → Save
3. Copy the **Web client ID** shown (you'll use it in OAuth consent)

## 3. Register web app

1. Project **Settings** (gear) → **Your apps** → **Web** (`</>`)
2. App nickname: `Sangeet Guru Web`
3. Copy the `firebaseConfig` object values

## 4. Create `.env.local`

Copy from the project root:

```bash
cp .env.local.example .env.local
```

Fill in values from Firebase:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
```

Restart `npm run dev` after saving.

## 5. Google Cloud — Drive API

1. [Google Cloud Console](https://console.cloud.google.com/) → select the **same project** as Firebase
2. **APIs & Services** → **Library** → enable **Google Drive API**
3. **OAuth consent screen** → External → Testing mode → add your Gmail as test user
4. Scopes (already requested by the app):
   - `openid`, `email`, `profile`
   - `https://www.googleapis.com/auth/drive.appdata` (hidden app folder)

## 6. Authorized domains

Firebase → Authentication → **Settings** → **Authorized domains**:

- `localhost` (dev)
- Your production domain if hosting the PWA

## 7. Android APK (Capacitor)

Package name: `com.sangeetguru.app`

1. Firebase → Add **Android app** with that package name
2. Download `google-services.json` → place in `android/app/`
3. Get **SHA-1** of your debug/release keystore:

```bash
cd android
./gradlew signingReport
```

4. Add SHA-1 in Firebase Android app settings
5. Create **OAuth 2.0 Client ID** (Android) in Google Cloud with same package + SHA-1
6. Create **OAuth 2.0 Client ID** (Web) for redirect URIs used by Firebase Auth

On Android, sign-in uses redirect flow in the WebView when popup is blocked.

## 8. Verify

1. Run `npm run dev`
2. Open app → **Sign in with Google** (should no longer show “needs Firebase keys”)
3. Choose **Google Drive backup** → complete a lesson → Profile → **Sync now**
4. Check sync status shows last synced time

## Cost guardrails

| Service | Cost |
|---------|------|
| Firebase Auth (Spark) | $0 |
| Google Drive API | $0 — data in user's 15 GB quota |
| Firebase Storage / Blaze | **Not used** |

## Troubleshooting

| Issue | Fix |
|-------|-----|
| `auth/unauthorized-domain` | Add domain in Firebase authorized domains |
| `popup-blocked` | App falls back to redirect; reload after sign-in |
| Drive 403 | Enable Drive API + add `drive.appdata` scope to consent screen |
| Android sign-in fails | Verify SHA-1 + `google-services.json` |

## What gets synced

| Data | Local | Drive backup |
|------|-------|--------------|
| Progress, XP, streak | ✓ | ✓ JSON |
| Profile, settings | ✓ | ✓ JSON |
| Voice recordings | IndexedDB | Device only |
| Lesson content | Bundled APK | Never synced |
