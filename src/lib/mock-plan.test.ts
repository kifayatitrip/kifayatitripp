import { describe, expect, it } from "vitest";
import { buildMockPlan } from "./mock-plan";

const input = { scope: "place" as const, destination: "Goa", origin: "Pune", stopover: "", days: 3, travellers: 2, budget: 30000, style: "Budget" as const };

describe("mock plan", () => {
  it("adds a 12% contingency buffer on top of the base costs", () => {
    const p = buildMockPlan(input);
    expect(p.base).toBe(9000);
    expect(p.buffer).toBe(1080);
    expect(p.total).toBe(10080);
  });
  it("makes one card per day", () => {
    expect(buildMockPlan(input).dayList).toHaveLength(3);
  });
  it("includes the stopover in the route when given", () => {
    expect(buildMockPlan({ ...input, stopover: "Kolhapur" }).route).toEqual(["Pune", "Kolhapur", "Goa"]);
  });
});
