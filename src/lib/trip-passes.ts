export type SelectedPlan = "free" | "solo" | "gang";
export const DEFAULT_PLAN: SelectedPlan = "free";
export const PASS_PRICES: Record<SelectedPlan, number> = { free: 0, solo: 49, gang: 89 };
export function passFeatures(pass: SelectedPlan, checkoutConfirmed: boolean) {
  const expanded = pass !== "free" && checkoutConfirmed;
  return { spotLimit: 3, itinerary: expanded, stays: expanded && pass === "gang", pdf: expanded && pass === "gang", checkoutRequired: pass !== "free" };
}
