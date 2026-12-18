/**
 * Runtime frontend configuration read from Vite environment variables.
 * External services are intentionally disconnected in Phase 2A.
 */
export const APP_CONFIG = {
  brandName: "Kaaryen",
  tagline: "Build Better. Work Smarter. Move Forward.",
  location: "Nashik, Maharashtra, India",
  apiBaseUrl: (import.meta.env.VITE_API_BASE_URL ?? "").trim().replace(/\/$/, ""),
} as const;
