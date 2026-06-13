/** Dev-only helpers — stripped in production builds via NODE_ENV check. */

/**
 * When true, all parts/levels are accessible regardless of progress (`npm run dev` only).
 * On by default in development; set NEXT_PUBLIC_DEV_UNLOCK_ALL=false to test lock UI.
 */
export const DEV_UNLOCK_ALL =
  process.env.NODE_ENV === "development" &&
  process.env.NEXT_PUBLIC_DEV_UNLOCK_ALL !== "false";
