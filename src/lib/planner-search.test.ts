import { describe, expect, it } from "vitest";
import { plannerSearch } from "./planner-search";
describe("welcome planner handoff", () => {
  it("keeps the selected destination and days", () => {
    expect(plannerSearch({ destination: "Manali", days: "3" })).toEqual({ destination: "Manali", days: 3 });
  });
  it("rejects invalid day counts", () => {
    expect(plannerSearch({ days: 31 }).days).toBe(5);
    expect(plannerSearch({ days: 0 }).days).toBe(5);
  });
});