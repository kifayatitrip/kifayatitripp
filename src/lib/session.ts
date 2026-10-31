// Where a visitor should land after a full-page sign-in round trip.
// Only same-origin, known paths survive — never an attacker-supplied URL.
const AUTH_DEST_KEY = "kifayati_auth_dest";

const KNOWN_DESTINATIONS = ["/notes"] as const;
type KnownDestination = (typeof KNOWN_DESTINATIONS)[number];

export function rememberDestination(path: string): void {
  try {
    sessionStorage.setItem(AUTH_DEST_KEY, path);
  } catch {
    // Storage disabled (private mode) — the flow still works, it just lands on "/".
  }
}

export function takeDestination(): KnownDestination | "/" {
  let stored: string | null = null;
  try {
    stored = sessionStorage.getItem(AUTH_DEST_KEY);
    sessionStorage.removeItem(AUTH_DEST_KEY);
  } catch {
    return "/";
  }
  return (KNOWN_DESTINATIONS as readonly string[]).includes(stored ?? "")
    ? (stored as KnownDestination)
    : "/";
}
