import { describe, expect, it } from "vitest";
import { DEFAULT_PLAN, PASS_PRICES, passFeatures } from "./trip-passes";

describe("trip pass rules", () => {
  it("preselects the zero-rupee Free pass", () => { expect(DEFAULT_PLAN).toBe("free"); expect(PASS_PRICES.free).toBe(0); });
  it("prices Solo Hustler at 49 rupees", () => { expect(PASS_PRICES.solo).toBe(49); });
  it("prices The Gang Pass at 89 rupees", () => { expect(PASS_PRICES.gang).toBe(89); });
  it("limits free spots to three and locks itinerary, stays and PDF", () => { expect(passFeatures("free", true)).toEqual({ spotLimit: 3, itinerary: false, stays: false, pdf: false, checkoutRequired: false }); });
  it("requires checkout before revealing Solo Hustler", () => { expect(passFeatures("solo", false).itinerary).toBe(false); expect(passFeatures("solo", true).itinerary).toBe(true); });
  it("requires checkout before revealing The Gang Pass", () => { expect(passFeatures("gang", false).stays).toBe(false); expect(passFeatures("gang", true).stays).toBe(true); });
  it("keeps PDF and stays exclusive to The Gang Pass", () => { expect(passFeatures("solo", true).pdf).toBe(false); expect(passFeatures("solo", true).stays).toBe(false); expect(passFeatures("gang", true).pdf).toBe(true); });
});
