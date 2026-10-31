import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Copy, Pencil, Share2, Check } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { Disclaimer } from "@/components/Disclaimer";
import { SiteFooter } from "@/components/SiteFooter";
import { Button } from "@/components/ui/button";
import { buildMockPlan, TRAVEL_STYLES, whatsappSummary, type MockPlan, type Scope, type TravelStyle, type TripInput } from "@/lib/mock-plan";
import { plannerSearch } from "@/lib/planner-search";

export const Route = createFileRoute("/planner")({
  validateSearch: plannerSearch,
  head: () => ({
    meta: [
      { title: "Trip Planner — Kifayati Trip" },
      { name: "description", content: "Tell Kifayati Trip your destination, days, travellers and budget to get the route, day-by-day plan and expense breakdown instantly." },
      { property: "og:title", content: "Trip Planner — Kifayati Trip" },
      { property: "og:description", content: "Route, day-wise plan and every rupee — instantly." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Planner,
});

const inr = (v: number) => "₹" + Math.round(v).toLocaleString("en-IN");
const LABELS: Record<Scope, string> = { place: "Destination City/Place", state: "State", country: "Country" };

function Planner() {
  const search = Route.useSearch();
  const [form, setForm] = useState({ scope: "place" as Scope, destination: search.destination, origin: "", stopover: "", days: String(search.days), travellers: "2", budget: "40000", style: "Comfort" as TravelStyle });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<{ input: TripInput; plan: MockPlan } | null>(null);
  const [copied, setCopied] = useState(false);
  const set = (k: keyof typeof form, v: string) => setForm((f) => ({ ...f, [k]: v }));

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const err: Partial<Record<"destination" | "origin" | "days" | "travellers" | "budget", string>> = {};
    const days = Number(form.days), travellers = Number(form.travellers), budget = Number(form.budget);
    if (!form.destination.trim()) err.destination = `Please enter a ${LABELS[form.scope].toLowerCase()}.`;
    if (!form.origin.trim()) err.origin = "Please enter where you start from.";
    if (!Number.isInteger(days) || days < 1 || days > 30) err.days = "Days must be 1–30.";
    if (!Number.isInteger(travellers) || travellers < 1 || travellers > 20) err.travellers = "Travellers must be 1–20.";
    if (!Number.isFinite(budget) || budget < 1000) err.budget = "Budget must be at least ₹1,000.";
    setErrors(err);
    if (Object.keys(err).length) return;
    const input: TripInput = { ...form, destination: form.destination.trim().slice(0, 100), origin: form.origin.trim().slice(0, 100), stopover: form.stopover.trim().slice(0, 100), days, travellers, budget };
    setResult({ input, plan: buildMockPlan(input) });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function copy() {
    if (!result) return;
    await navigator.clipboard.writeText(whatsappSummary(result.input, result.plan));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  async function share() {
    if (!result) return;
    const text = whatsappSummary(result.input, result.plan);
    if (navigator.share) {
      try { await navigator.share({ title: "My Kifayati Trip plan", text }); return; } catch { return; }
    }
    const url = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
    const a = document.createElement("a");
    a.href = url; a.download = "kifayati-trip-plan.txt"; a.click();
    URL.revokeObjectURL(url);
  }

  const Err = ({ k }: { k: string }) => errors[k] ? <p className="mt-1 text-xs text-destructive">{errors[k]}</p> : null;

  return (
    <main className="min-h-screen">
      <SiteHeader />
      <section className="mx-auto max-w-3xl px-5 pt-10 pb-14">
        {!result ? (
          <div className="animate-in fade-in duration-300">
            <span className="chip">Kifayati Trip 🙏</span>
            <h1 className="mt-6 font-display text-5xl md:text-6xl leading-[0.95]">Plan my yatra</h1>
            <p className="mt-4 text-muted-foreground text-lg">Route, day-wise plan and every rupee — instantly.</p>
            <form noValidate onSubmit={submit} className="ticket mt-8 p-5 md:p-8 grid gap-5">
              <div role="radiogroup" aria-label="Destination type" className="flex gap-2">
                {(["place", "state", "country"] as Scope[]).map((s) => (
                  <button key={s} type="button" role="radio" aria-checked={form.scope === s} onClick={() => set("scope", s)}
                    className={`flex-1 rounded-full border px-4 py-2 text-sm font-medium capitalize transition-colors ${form.scope === s ? "bg-primary text-primary-foreground border-primary" : "border-border hover:bg-secondary"}`}>
                    {s}
                  </button>
                ))}
              </div>
              <div>
                <label htmlFor="destination" className="field-label">{LABELS[form.scope]}</label>
                <input id="destination" className="field" maxLength={100} value={form.destination} onChange={(e) => set("destination", e.target.value)} placeholder={form.scope === "place" ? "Manali" : form.scope === "state" ? "Rajasthan" : "Vietnam"} />
                <Err k="destination" />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="origin" className="field-label">Starting From</label>
                  <input id="origin" className="field" maxLength={100} value={form.origin} onChange={(e) => set("origin", e.target.value)} placeholder="Delhi" />
                  <Err k="origin" />
                </div>
                <div>
                  <label htmlFor="stopover" className="field-label">Stopover On The Way (Optional)</label>
                  <input id="stopover" className="field" maxLength={100} value={form.stopover} onChange={(e) => set("stopover", e.target.value)} placeholder="Chandigarh" />
                </div>
              </div>
              <div className="grid gap-5 sm:grid-cols-3">
                <div>
                  <label htmlFor="days" className="field-label">Days</label>
                  <input id="days" className="field" type="number" min={1} max={30} value={form.days} onChange={(e) => set("days", e.target.value)} />
                  <Err k="days" />
                </div>
                <div>
                  <label htmlFor="travellers" className="field-label">Travellers</label>
                  <input id="travellers" className="field" type="number" min={1} max={20} value={form.travellers} onChange={(e) => set("travellers", e.target.value)} />
                  <Err k="travellers" />
                </div>
                <div>
                  <label htmlFor="budget" className="field-label">Total Budget (₹)</label>
                  <input id="budget" className="field" type="number" min={1000} step={1000} value={form.budget} onChange={(e) => set("budget", e.target.value)} />
                  <Err k="budget" />
                </div>
              </div>
              <div>
                <label htmlFor="style" className="field-label">Travel Style</label>
                <select id="style" className="field" value={form.style} onChange={(e) => set("style", e.target.value)}>
                  {TRAVEL_STYLES.map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
              <Button type="submit" className="h-auto min-h-12 py-3 text-base">Plan my yatra <ArrowRight /></Button>
            </form>
          </div>
        ) : (
          <Result {...result} copied={copied} onCopy={copy} onShare={share} onEdit={() => setResult(null)} />
        )}
      </section>
      <Disclaimer />
      <SiteFooter />
    </main>
  );
}

function Result({ input, plan, copied, onCopy, onShare, onEdit }: { input: TripInput; plan: MockPlan; copied: boolean; onCopy: () => void; onShare: () => void; onEdit: () => void }) {
  const ratio = Math.min(plan.total / input.budget, 1.5);
  const over = plan.total > input.budget;
  return (
    <div className="grid gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="ticket p-5 md:p-7">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Your route</p>
        <h1 className="mt-2 font-display text-3xl md:text-4xl leading-tight">{plan.route.join(" → ")}</h1>
        <div className="mt-4 flex flex-wrap gap-2 text-sm">
          {[`${input.days} Days`, `${input.travellers} Travellers`, input.style].map((b) => (
            <span key={b} className="rounded-full border border-border bg-secondary px-3 py-1">{b}</span>
          ))}
        </div>
        <div className="mt-6">
          <div className="flex justify-between text-sm">
            <span>Estimated <strong>{inr(plan.total)}</strong></span>
            <span className="text-muted-foreground">Your budget {inr(input.budget)}</span>
          </div>
          <div className="mt-2 h-3 rounded-full bg-secondary overflow-hidden">
            <div className={`h-full rounded-full transition-all duration-700 ${over ? "bg-destructive" : "bg-primary"}`} style={{ width: `${(ratio / 1.5) * 100}%` }} />
          </div>
          <p className="mt-2 text-xs text-muted-foreground">Includes 12% contingency/local buffer · {over ? `${inr(plan.total - input.budget)} over budget` : `${inr(input.budget - plan.total)} under budget`}</p>
        </div>
      </div>

      <div>
        <h2 className="section-title">Expense breakdown</h2>
        <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
          {plan.expenses.map((e) => (
            <div key={e.key} className="ticket p-4">
              <p className="text-xs text-muted-foreground">{e.label}</p>
              <p className="mt-1 font-display text-2xl">{inr(e.amount)}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="section-title">Day-wise itinerary</h2>
        <ol className="grid gap-4">
          {plan.dayList.map((d) => (
            <li key={d.day} className="ticket p-5 flex gap-4">
              <div className="day-badge">{d.day}</div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-semibold text-lg">{d.title}</h3>
                  <span className="rounded-full bg-secondary px-3 py-1 text-xs font-mono">~{inr(d.spend)}/day</span>
                </div>
                <ul className="mt-3 grid gap-1 text-sm">
                  <li><strong>🌅 Morning:</strong> {d.morning}</li>
                  <li><strong>☀️ Afternoon:</strong> {d.afternoon}</li>
                  <li><strong>🌙 Evening:</strong> {d.evening}</li>
                </ul>
                <span className="mt-3 inline-block rounded-full border border-primary/40 px-3 py-1 text-xs text-primary">💡 {d.tip}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="sticky bottom-4 z-10 ticket p-3 flex flex-wrap gap-2 bg-background/95 backdrop-blur">
        <Button onClick={onCopy}>{copied ? <Check /> : <Copy />}{copied ? "Copied!" : "Copy Summary for WhatsApp"}</Button>
        <Button variant="outline" onClick={onShare}><Share2 />Share / Download Plan</Button>
        <Button variant="ghost" onClick={onEdit}><Pencil />Edit Inputs</Button>
      </div>
    </div>
  );
}
