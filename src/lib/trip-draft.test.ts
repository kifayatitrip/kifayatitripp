import { beforeEach, describe, expect, it } from "vitest";
import { readSelectedTier, readTripDraft, saveSelectedTier, saveTripDraft } from "./trip-draft";

const store = new Map<string, string>();
const fakeStorage = {
  getItem: (key: string) => store.get(key) ?? null,
  setItem: (key: string, value: string) => { store.set(key, value); },
  removeItem: (key: string) => { store.delete(key); },
};

beforeEach(() => {
  store.clear();
  Object.defineProperty(globalThis, "sessionStorage", { value: fakeStorage, configurable: true });
});

describe("trip draft storage", () => {
  it("round-trips a saved draft", () => {
    saveTripDraft({ region: "Manali", days: 5, budget: 40000 });
    expect(readTripDraft()).toEqual({ region: "Manali", days: 5, budget: 40000 });
  });
  it("returns null when nothing was saved", () => {
    expect(readTripDraft()).toBeNull();
  });
  it("rejects a tampered draft", () => {
    store.set("kifayati_trip_draft", JSON.stringify({ region: "", days: 99, budget: -5 }));
    expect(readTripDraft()).toBeNull();
  });
  it("round-trips a paid tier and defaults to free", () => {
    expect(readSelectedTier()).toBe("free");
    saveSelectedTier("gang");
    expect(readSelectedTier()).toBe("gang");
  });
  it("ignores an unknown stored tier", () => {
    store.set("kifayati_trip_tier", "platinum");
    expect(readSelectedTier()).toBe("free");
  });
});
