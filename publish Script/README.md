# Publish builds — SwarSargam

Step-by-step guide to build the **Android APK** or **static web site** without manual steps.

---

## Before you start

1. Open a terminal in the project root: `D:\PROJECT\SangeetGuru`
2. **Stop the dev server** — close any window running `npm run dev`
3. Make sure dependencies are installed (first time only):

```powershell
npm install
```

---

## Build Android APK

### Option A — Double-click (easiest)

1. Open folder `publish Script`
2. Double-click **`build-apk.bat`**
3. Wait for the build to finish (first run may take 10–20 minutes if Android SDK setup is needed)

### Option B — From terminal

```powershell
cd D:\PROJECT\SangeetGuru
npm run publish:apk
```

Or:

```powershell
node "publish Script/build-apk.mjs"
```

### What the script does

1. Stops dev servers on ports 3000 / 3001 (if running)
2. Clears the `.next` cache
3. Builds the web app (`npm run build`)
4. Bumps version (patch + version code) — see [Version](#version)
5. Syncs Capacitor to Android
6. Builds a signed release APK with Gradle

### Output (APK files)

All APKs are saved here:

```
publish Script/builds/apk/
```

| File | Use |
|------|-----|
| `SwarSargam-v1.0.2.apk` | **Install this on your phone** — version is in the name |
| `SwarSargam-release.apk` | Same build as above; always overwritten on the next build |

### Install or update on your phone

1. Copy **`SwarSargam-v{version}.apk`** to your phone (USB, Drive, email, etc.)
2. Open the APK and tap **Install** or **Update**
3. **Do not uninstall** the old app first — your progress stays when you update over the existing app

> Progress (completed chapters, profile, streak) is stored on the phone. Updating keeps it. Uninstalling removes it.

### Rebuild same version (no bump)

If a build failed or you only changed assets and want the same version number:

```powershell
npm run publish:apk -- --no-bump
```

---

## Build static web site

For hosting on a web server or testing the exported site locally.

### Option A — Double-click

1. Open folder `publish Script`
2. Double-click **`build-web.bat`**

### Option B — From terminal

```powershell
cd D:\PROJECT\SangeetGuru
npm run publish:web
```

Or:

```powershell
node "publish Script/build-web.mjs"
```

### What the script does

1. Stops dev servers and clears `.next`
2. Runs `npm run build` (Next.js static export → `out/`)
3. Copies output to deploy folders in the project root

### Output (web folders)

| Folder | Use |
|--------|-----|
| `SwarSargam-web/` | Latest build — upload this folder to your host |
| `SwarSargam-web-v1.0.2/` | Versioned copy for archive |

### Preview locally

```powershell
npx serve SwarSargam-web
```

Then open the URL shown in the terminal (usually `http://localhost:3000`).

---

## Version

Version is managed in **`publish Script/version.json`**.

Each **APK** build automatically:

- Increments `versionCode` (required by Android for updates)
- Bumps patch version (`1.0.2` → `1.0.3`)
- Updates `android/app/build.gradle` and `package.json`

**Web builds** do not bump version; they use the current value from `version.json`.

To set a starting version manually, edit `version.json` before building.

---

## Troubleshooting

### `EPERM: operation not permitted, open '.next\trace'`

Another process is locking the `.next` folder (usually `npm run dev`).

1. Close all terminals running `npm run dev`
2. Run:

```powershell
npm run clean
npm run publish:apk
```

### Build failed after version was bumped

The version only bumps **after** the web build succeeds. If Gradle fails later, run again with `--no-bump` to retry the same version.

### First APK build is slow

The script may download the Android SDK once (~5–10 min). Later builds are faster.

### APK not installing on phone

- Enable **Install unknown apps** for your file manager or browser
- If you see “App not installed”, you may have a debug build installed — uninstall that once, then install the release APK (progress from debug builds is separate)

---

## Quick reference

| Goal | Command |
|------|---------|
| Release APK | `npm run publish:apk` |
| Web export | `npm run publish:web` |
| Same APK version again | `npm run publish:apk -- --no-bump` |
| Clear Next.js cache | `npm run clean` |

APK output folder: **`publish Script/builds/apk/`**
