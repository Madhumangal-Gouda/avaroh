# Google Sign-In & Storage Mode (Local vs Google Drive)

**Goal:** Optional Google OAuth login; after auth user chooses **Local** or **Google Drive** for data. **$0 cost** — Spark plan + user's Drive quota (no Firebase Storage, no credit card).

> **Deferred (do later):** Firebase/GCP setup (`AUTH-SETUP-*`), Android native sign-in (`AUTH-OAUTH-004`), token refresh (`AUTH-OAUTH-007`), Drive conflict/P2 items, testing checklist. App code is ready — needs `.env.local` when you return to this track.

---

## Product & PRD

- [x] **AUTH-PRD-001** [P0] Update PRD — optional sign-in; cloud sync opt-in only
- [x] **AUTH-PRD-002** [P0] Document flow: Skip → local only | Sign in → choose storage mode
- [x] **AUTH-ABS-001** [P0] `src/lib/storageAdapter.js` — unified API: get/set progress, profile, export, import
- [x] **AUTH-ABS-002** [P0] Implement `LocalStorageAdapter`
- [x] **AUTH-PRD-003** [P1] Privacy copy — what stays on device vs Drive
- [x] **AUTH-PRD-004** [P1] Clarify: Sign in with Google (OAuth), not Google Authenticator app

## Google Cloud setup ($0) — **deferred**

- [ ] **AUTH-SETUP-001** [P0] Create Firebase project (Spark plan — no billing) — *later*
- [ ] **AUTH-SETUP-002** [P0] Enable Google Sign-In in Firebase Authentication
- [ ] **AUTH-SETUP-003** [P0] Create OAuth 2.0 client — Web (Next.js)
- [ ] **AUTH-SETUP-004** [P0] Create OAuth 2.0 client — Android (Capacitor package `com.sangeetguru.app`)
- [ ] **AUTH-SETUP-005** [P0] Enable Google Drive API in Google Cloud Console
- [ ] **AUTH-SETUP-006** [P0] Configure OAuth consent screen (External / Testing mode for personal use)
- [ ] **AUTH-SETUP-007** [P1] Request scopes: `openid`, `email`, `profile`, `drive.appdata` (hidden app folder)
- [ ] **AUTH-SETUP-008** [P2] Optional scope `drive.file` for user-visible backup files

## Sign in with Google (OAuth)

- [x] **AUTH-OAUTH-001** [P0] Add Firebase SDK or Google Identity Services to app
- [x] **AUTH-OAUTH-002** [P0] Welcome screen — "Continue without account" | "Sign in with Google"
- [x] **AUTH-OAUTH-003** [P0] Implement Google Sign-In on web (PWA / browser)
- [ ] **AUTH-OAUTH-004** [P0] Implement Google Sign-In on Android — *deferred*
- [x] **AUTH-OAUTH-005** [P1] Store auth state — user id, email, display name (minimal)
- [x] **AUTH-OAUTH-006** [P1] Sign out flow — clear tokens, keep or wipe local data (user choice)
- [ ] **AUTH-OAUTH-007** [P2] Handle token refresh silently

## Storage mode selection

- [x] **AUTH-STORE-001** [P0] Post-login screen — choose **Local** or **Google Drive**
- [x] **AUTH-STORE-002** [P0] Save `sg_settings.storageMode`: `"local"` | `"drive"`
- [x] **AUTH-STORE-003** [P0] Settings — change storage mode anytime
- [x] **AUTH-STORE-004** [P1] Show current mode in Profile (icon + label)
- [x] **AUTH-STORE-005** [P1] Warn before switching mode (merge vs replace data)
- [x] **AUTH-STORE-006** [P2] Allow signed-in user to stay on Local (identity only, no Drive)

## Local storage mode (existing + extend)

- [ ] **AUTH-LOCAL-001** [x] localStorage — progress, profile, streak, settings (done)
- [ ] **AUTH-LOCAL-002** [x] IndexedDB — voice recordings (done)
- [x] **AUTH-LOCAL-003** [P1] Works without sign-in (default path)
- [x] **AUTH-LOCAL-004** [P1] Manual export JSON file (existing PRD task FEAT-STORE-004)

## Google Drive sync mode ($0 — user's quota)

- [x] **AUTH-DRIVE-001** [P0] `src/lib/driveSync.js` — Drive API client with OAuth token
- [x] **AUTH-DRIVE-002** [P0] Backup file format — `sangeet-guru-backup.json` (progress, profile, streak, settings)
- [x] **AUTH-DRIVE-003** [P0] Upload backup to `appDataFolder` (hidden from user Drive UI)
- [x] **AUTH-DRIVE-004** [P0] Restore backup from Drive on new device / reinstall
- [x] **AUTH-DRIVE-005** [P1] Auto-sync on app close or after lesson complete (debounced)
- [x] **AUTH-DRIVE-006** [P1] Manual "Sync now" button in Profile
- [x] **AUTH-DRIVE-007** [P1] Last synced timestamp in UI
- [ ] **AUTH-DRIVE-008** [P2] Optional upload recordings to Drive (user toggle — large files)
- [ ] **AUTH-DRIVE-009** [P2] Conflict resolution — local newer vs Drive newer
- [ ] **AUTH-DRIVE-010** [P1] Offline queue — sync when back online

## Storage abstraction layer

- [x] **AUTH-ABS-003** [P0] Implement `DriveStorageAdapter` (wraps local cache + Drive sync)
- [x] **AUTH-ABS-004** [P1] App reads/writes through adapter based on `storageMode`
- [x] **AUTH-ABS-005** [P1] Lesson content always bundled — never synced to Drive

## Security

- [ ] **AUTH-SEC-001** [P1] Store OAuth tokens securely (Capacitor Preferences / encrypted where possible)
- [ ] **AUTH-SEC-002** [P1] Never log or expose refresh tokens
- [ ] **AUTH-SEC-003** [P1] Minimal scopes — only `drive.appdata` unless user opts into visible files
- [ ] **AUTH-SEC-004** [P2] Optional app lock (PIN) before opening backup — local only

## UI / UX

- [x] **AUTH-UI-001** [P0] Welcome / auth screen design
- [x] **AUTH-UI-002** [P0] Storage mode picker (two cards: device vs cloud)
- [x] **AUTH-UI-003** [P1] Sync status indicator (synced / pending / error)
- [x] **AUTH-UI-004** [P1] Error states — auth failed, Drive quota exceeded, network off
- [ ] **AUTH-UI-005** [P2] First-time tooltips explaining Local vs Drive

## Testing

- [ ] **AUTH-TEST-001** [P1] Test: fresh install → local only → no Google required
- [ ] **AUTH-TEST-002** [P1] Test: sign in → Drive mode → progress survives reinstall
- [ ] **AUTH-TEST-003** [P1] Test: switch Local → Drive (upload existing data)
- [ ] **AUTH-TEST-004** [P1] Test: Android APK Google Sign-In end-to-end
- [ ] **AUTH-TEST-005** [P2] Test: offline lesson + queue sync when online

## Cost guardrails ($0)

- [x] **AUTH-COST-001** [P0] Use Firebase Spark only — no Blaze / no Cloud Storage bucket
- [x] **AUTH-COST-002** [P0] Drive API only — data on user's 15 GB free quota
- [x] **AUTH-COST-003** [P1] Document: no credit card required for this feature set

---

## Data stored (reference)

| Data | Local | Google Drive |
|------|-------|--------------|
| Progress, XP, streak | localStorage | JSON in appDataFolder |
| Profile, Sa pitch, goals | localStorage | Same JSON |
| Riyaz log | localStorage | Same JSON |
| Voice recordings | IndexedDB | Local only (optional P2 upload) |
| Lesson content (125 ch) | Bundled in APK | Never synced |

---

**Depends on:** None (can parallel with architecture)  
**See also:** [PLAN.md](./PLAN.md), [platform-features TASKS](../../infrastructure/platform-features/TASKS.md)
