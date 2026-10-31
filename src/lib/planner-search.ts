export function plannerSearch(search: Record<string, unknown>) {
  const days = Number(search['days']);
  return {
    destination: typeof search['destination'] === "string" ? search['destination'].trim().slice(0, 100) : "",
    days: Number.isInteger(days) && days >= 1 && days <= 30 ? days : 5,
  };
}