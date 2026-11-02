// Trip unlock plans + UPI details. The UTR check is format-only (no bank lookup),
// so an unlock here is a self-declared payment, not proof of payment.
export type UnlockPlan = "web" | "pdf";
export const UNLOCK_PRICES: Record<UnlockPlan, number> = { web: 49, pdf: 99 };
export const PDF_UPGRADE_PRICE = UNLOCK_PRICES.pdf - UNLOCK_PRICES.web;
export const UPI_ID = "utkarshsinghnagarkoti@okaxis";
export const UPI_NAME = "Utkarsh Singh Nagarkoti";

export function upiLink(amount: number): string {
  return `upi://pay?pa=${UPI_ID}&pn=${encodeURIComponent(UPI_NAME)}&am=${amount}&cu=INR`;
}

export function isValidUtr(value: string): boolean {
  return /^\d{12}$/.test(value);
}

const key = (destination: string) => `kifayati_unlock:${destination.trim().toLowerCase()}`;

export function readUnlock(destination: string): UnlockPlan | null {
  try {
    const v = localStorage.getItem(key(destination));
    return v === "web" || v === "pdf" ? v : null;
  } catch {
    return null;
  }
}

export function saveUnlock(destination: string, plan: UnlockPlan): void {
  try {
    localStorage.setItem(key(destination), plan);
  } catch {
    // storage disabled — unlock lasts for this visit only
  }
}
