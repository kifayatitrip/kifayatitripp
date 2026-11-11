import { beforeEach, describe, expect, it } from "vitest";
import { isValidUtr, PDF_UPGRADE_PRICE, qrImageUrl, readUnlock, saveUnlock, UNLOCK_PRICES, upiLink } from "./trip-unlock";

const store = new Map<string, string>();
beforeEach(() => {
  store.clear();
  Object.defineProperty(globalThis, "localStorage", {
    value: { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => { store.set(k, v); } },
    configurable: true,
  });
});

describe("trip unlock rules", () => {
  it("prices starter web view at 49 rupees", () => { expect(UNLOCK_PRICES.starter).toBe(49); });
  it("prices VIP web + PDF at 99 rupees", () => { expect(UNLOCK_PRICES.vip).toBe(99); });
  it("upgrades starter to VIP for 50 rupees", () => { expect(PDF_UPGRADE_PRICE).toBe(50); });
  it("accepts exactly 12 digits as UTR", () => {
    expect(isValidUtr("123456789012")).toBe(true);
    expect(isValidUtr("12345678901")).toBe(false);
    expect(isValidUtr("1234567890123")).toBe(false);
    expect(isValidUtr("12345678901a")).toBe(false);
  });
  it("builds the UPI intent with amount and plan note", () => {
    expect(upiLink(99, "vip")).toBe("upi://pay?pa=utkarshsinghnagarkoti@okaxis&pn=PlanMyYatra&am=99&cu=INR&tn=VIP%20%E2%80%94%20Web%20View%20%2B%20PDF%20Guide");
  });
  it("builds a QR image URL wrapping the UPI intent", () => {
    const url = qrImageUrl(49, "starter");
    expect(url.startsWith("https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=")).toBe(true);
    expect(decodeURIComponent(url.split("data=")[1]!)).toBe(upiLink(49, "starter"));
  });
  it("persists unlock tier per destination", () => {
    saveUnlock("Manali", "starter");
    expect(readUnlock("manali ")).toBe("starter");
    expect(readUnlock("Goa")).toBeNull();
  });
});
