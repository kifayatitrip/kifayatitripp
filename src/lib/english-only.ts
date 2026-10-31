// The visitor's chosen language lives only in localStorage. Google Translate's
// own "googtrans" cookie can stick across subdomains and override the choice,
// so it is wiped on every load and re-applied from localStorage.
export const LANG_KEY = "pmy-lang";

export function clearTranslateCookies() {
  const host = location.hostname;
  const parts = host.split(".");
  const expire = "expires=Thu, 01 Jan 1970 00:00:00 GMT";
  const domains = [""];
  for (let i = 0; i < parts.length - 1; i++) {
    const d = parts.slice(i).join(".");
    domains.push(`; domain=${d}`, `; domain=.${d}`);
  }
  for (const domain of domains) {
    document.cookie = `googtrans=; ${expire}; path=/${domain}`;
    document.cookie = `googtrans=; ${expire}; path=/${domain}; SameSite=None; Secure`;
  }
}

export function getSavedLang(): string {
  try { return localStorage.getItem(LANG_KEY) || "en"; } catch { return "en"; }
}
