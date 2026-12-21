/**
 * Frontend password verification for protected case studies.
 *
 * How to set or change your password:
 * 1. Locally (not committed to git): add REACT_APP_CASE_STUDY_PASSWORD=your-password
 *    to `.env.local` in the project root and restart `npm start`.
 * 2. On Netlify: Site configuration -> Environment variables -> Add
 *    `REACT_APP_CASE_STUDY_PASSWORD` (or `REACT_APP_CASE_STUDY_PASSWORD_HASH`
 *    for a SHA-256 hex digest) and trigger a redeploy.
 */

const STORAGE_KEY_PREFIX = "portfolio_case_study_unlocked_";

// Fallback SHA-256 digest used only when no env var is set ("berlin2026").
// Override via REACT_APP_CASE_STUDY_PASSWORD or REACT_APP_CASE_STUDY_PASSWORD_HASH.
const FALLBACK_DEV_HASH =
  "58a1df5956ab34758b5a171fdd0f2b9ea66958864a1f68af42358ff118b44c5e";

async function sha256Hex(value) {
  if (
    typeof window !== "undefined" &&
    window.crypto &&
    window.crypto.subtle
  ) {
    const encoded = new TextEncoder().encode(value);
    const digest = await window.crypto.subtle.digest("SHA-256", encoded);
    return Array.from(new Uint8Array(digest))
      .map((byte) => byte.toString(16).padStart(2, "0"))
      .join("");
  }
  return null;
}

export function isCaseStudyUnlocked(scope = "shared") {
  try {
    return window.sessionStorage.getItem(`${STORAGE_KEY_PREFIX}${scope}`) === "true";
  } catch {
    return false;
  }
}

export function markCaseStudyUnlocked(scope = "shared") {
  try {
    window.sessionStorage.setItem(`${STORAGE_KEY_PREFIX}${scope}`, "true");
  } catch {
    // Ignore storage errors (e.g., strict private browsing)
  }
}

export async function verifyCaseStudyPassword(input, customHash) {
  const candidate = (input || "").trim();
  if (!candidate) return false;

  const envHash = (
    customHash ||
    process.env.REACT_APP_CASE_STUDY_PASSWORD_HASH ||
    ""
  )
    .trim()
    .toLowerCase();

  if (envHash) {
    const hashed = await sha256Hex(candidate);
    if (hashed) return hashed === envHash;
  }

  const envPlain = (process.env.REACT_APP_CASE_STUDY_PASSWORD || "").trim();
  if (envPlain) {
    return candidate === envPlain;
  }

  // Fallback when running without env vars configured
  const hashed = await sha256Hex(candidate);
  if (hashed) {
    return hashed === FALLBACK_DEV_HASH;
  }
  return candidate === "berlin2026";
}
