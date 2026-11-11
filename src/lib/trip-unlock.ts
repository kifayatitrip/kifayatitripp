// Trip unlock plans + UPI details. The UTR check is format-only (no bank lookup),
// so an unlock here is a self-declared payment, not proof of payment.
export type UnlockPlan = "starter" | "vip";
export const UNLOCK_PRICES: Record<UnlockPlan, number> = { starter: 49, vip: 99 };
export const PDF_UPGRADE_PRICE = UNLOCK_PRICES.vip - UNLOCK_PRICES.starter;
export const PLAN_NAMES: Record<UnlockPlan, string> = {
  starter: "Starter — Full Web View",
  vip: "VIP — Web View + PDF Guide",
};
export const UPI_ID = "utkarshsinghnagarkoti@okaxis";
export const UPI_NAME = "PlanMyYatra";

export function upiLink(amount: number, plan: UnlockPlan): string {
  return `upi://pay?pa=${UPI_ID}&pn=${UPI_NAME}&am=${amount}&cu=INR&tn=${encodeURIComponent(PLAN_NAMES[plan])}`;
}

export function qrImageUrl(amount: number, plan: UnlockPlan): string {
  return `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(upiLink(amount, plan))}`;
}

export function isValidUtr(value: string): boolean {
  return /^\d{12}$/.test(value);
}

const key = (destination: string) => `unlocked_tier:${destination.trim().toLowerCase()}`;

export function readUnlock(destination: string): UnlockPlan | null {
  try {
    const v = localStorage.getItem(key(destination));
    return v === "starter" || v === "vip" ? v : null;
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
