# Plan — Google Sign-In & Storage Mode

| Field | Value |
|-------|-------|
| **Status** | Not started |
| **Phase** | 0–1 (can start early) |
| **Priority** | P1 |
| **Est. effort** | 2–3 weeks |
| **Cost** | $0 (Spark + Drive API + user quota) |
| **Depends on** | None |
| **Blocks** | Multi-device progress sync |

## Goal

Let users optionally sign in with Google, then choose **Local** (device only) or **Google Drive** (backup/sync). Core lessons stay offline in the app. No paid Firebase tier required.

## Scope

**In scope**
- Sign in with Google (OAuth)
- Storage mode picker after login
- Local mode (current behavior + skip sign-in)
- Drive backup JSON via `appDataFolder`
- Settings to switch mode and manual sync

**Out of scope (v1)**
- Google Authenticator as separate 2FA in app
- Firebase Cloud Storage / Blaze plan
- Firestore (optional later for small JSON)
- Automatic recording upload (P2)

## User flow

```
Welcome
  ├─ Continue without account → Local (default)
  └─ Sign in with Google
        └─ Choose storage: Local | Google Drive
              └─ App home
```

## Milestones

- [ ] **M1** — Google Cloud + Firebase OAuth configured (Web + Android)
- [ ] **M2** — Sign in / sign out working on APK
- [ ] **M3** — Storage mode picker + settings persistence
- [ ] **M4** — `storageAdapter` + Drive backup/restore JSON
- [ ] **M5** — QA: reinstall recovery via Drive

## Technical decisions

| Decision | Choice |
|----------|--------|
| Auth provider | Firebase Auth (Spark) or Google Identity Services |
| Cloud storage | Google Drive `appDataFolder` — not Firebase Storage |
| Recordings | Local IndexedDB first; Drive optional P2 |
| Offline | Local mode fully offline; Drive sync when online |

## Risks

| Risk | Mitigation |
|------|------------|
| Android OAuth SHA-1 mismatch | Document keystore SHA-1 in Firebase console |
| User fills 15 GB Drive | Warn; recordings stay local by default |
| Token expiry | Silent refresh + re-sign-in prompt |

## Notes

- Update [PRD.md](../../../PRD.md) section 3 constraints when starting
- Link from Profile → Storage settings

## Links

- Tasks: [TASKS.md](./TASKS.md)
- Platform: [platform-features TASKS](../../infrastructure/platform-features/TASKS.md)
