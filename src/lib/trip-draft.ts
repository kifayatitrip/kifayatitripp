// Carries the trip draft and chosen pass between the landing form, /plans and
// /itinerary without any login. Session storage only — nothing leaves the browser.
import { z } from "zod";
import { DEFAULT_PLAN, type SelectedPlan } from "./trip-passes";

const DRAFT_KEY = "kifayati_trip_draft";
const TIER_KEY = "kifayati_trip_tier";

const Draft = z.object({
  region: z.string().min(1).max(100),
  days: z.number().int().min(1).max(30),
  budget: z.number().min(0).max(100000000),
});
export type TripDraft = z.infer<typeof Draft>;

export function saveTripDraft(draft: TripDraft): void {
  try {
    sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  } catch {
    // Storage disabled — /plans will send the visitor back to the form.
  }
}

export function readTripDraft(): TripDraft | null {
  try {
    const raw = sessionStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    const parsed = Draft.safeParse(JSON.parse(raw));
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}

export function saveSelectedTier(tier: SelectedPlan): void {
  try {
    sessionStorage.setItem(TIER_KEY, tier);
  } catch {
    // Storage disabled — /itinerary falls back to the free pass.
  }
}

export function readSelectedTier(): SelectedPlan {
  try {
    const raw = sessionStorage.getItem(TIER_KEY);
    if (raw === "free" || raw === "solo" || raw === "gang") return raw;
  } catch {
    // fall through
  }
  return DEFAULT_PLAN;
}
