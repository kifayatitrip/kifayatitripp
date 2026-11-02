import { beforeEach, describe, expect, it } from "vitest";
import { isValidUtr, PDF_UPGRADE_PRICE, readUnlock, saveUnlock, UNLOCK_PRICES, upiLink } from "./trip-unlock";

const store = new Map<string, string>();
beforeEach(() => {
  store.clear();
  Object.defineProperty(globalThis, "localStorage", {
    value: { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => { store.set(k, v); } },
    configurable: true,
  });
});

describe("trip unlock rules", () => {
  it("prices web view at 49 rupees", () => { expect(UNLOCK_PRICES.web).toBe(49); });
  it("prices web + PDF at 99 rupees", () => { expect(UNLOCK_PRICES.pdf).toBe(99); });
  it("upgrades web to PDF for 50 rupees", () => { expect(PDF_UPGRADE_PRICE).toBe(50); });
  it("accepts exactly 12 digits as UTR", () => {
    expect(isValidUtr("123456789012")).toBe(true);
    expect(isValidUtr("12345678901")).toBe(false);
    expect(isValidUtr("1234567890123")).toBe(false);
    expect(isValidUtr("12345678901a")).toBe(false);
  });
  it("builds the UPI intent with the amount", () => {
    expect(upiLink(99)).toBe("upi://pay?pa=utkarshsinghnagarkoti@okaxis&pn=Utkarsh%20Singh%20Nagarkoti&am=99&cu=INR");
  });
  it("persists unlock per destination", () => {
    saveUnlock("Manali", "web");
    expect(readUnlock("manali ")).toBe("web");
    expect(readUnlock("Goa")).toBeNull();
  });
});
