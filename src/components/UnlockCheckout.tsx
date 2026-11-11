import { useEffect, useState } from "react";
import { Check, Copy, Smartphone } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { isValidUtr, PLAN_NAMES, qrImageUrl, UPI_ID, UPI_NAME, upiLink, type UnlockPlan } from "@/lib/trip-unlock";

export function UnlockCheckout({ open, plan, amount, onClose, onVerified }: { open: boolean; plan: UnlockPlan | null; amount: number; onClose: () => void; onVerified: () => void }) {
  const [utr, setUtr] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => { if (open) { setUtr(""); setError(""); } }, [open]);

  async function copyId() {
    try { await navigator.clipboard.writeText(UPI_ID); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { /* ignore */ }
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValidUtr(utr)) { setError("Please enter a valid 12-digit UTR number from your payment app"); return; }
    setError("");
    onVerified();
  }

  if (!plan) return null;

  return (
    <Dialog open={open} onOpenChange={(o) => { if (!o) onClose(); }}>
      <DialogContent className="unlock-zone unlock-modal max-h-[92vh] w-[calc(100vw-1.5rem)] max-w-md overflow-y-auto overflow-x-hidden rounded-2xl p-5 [&>*]:min-w-0">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">{PLAN_NAMES[plan]}</DialogTitle>
          <DialogDescription className="unlock-muted">Pay &amp; enter UTR to unlock instantly — no login, no email, no phone number needed.</DialogDescription>
        </DialogHeader>
        <p className="unlock-amount text-center font-display text-5xl">₹{amount}</p>

        <Button asChild className="unlock-cta h-12 md:hidden">
          <a href={upiLink(amount, plan)}><Smartphone />Pay ₹{amount} with GPay / PhonePe / Paytm</a>
        </Button>

        <div className="unlock-qr mx-auto hidden p-4 md:block">
          <img src={qrImageUrl(amount, plan)} width={220} height={220} alt={`UPI QR code for ₹${amount}`} className="rounded-lg" />
        </div>

        <div className="unlock-panel grid gap-1 p-3 text-sm">
          <p><span className="unlock-muted">Pay to:</span> <strong>{UPI_NAME}</strong></p>
          <div className="flex items-center justify-between gap-2">
            <code className="min-w-0 truncate text-xs sm:text-sm">{UPI_ID}</code>
            <Button type="button" size="sm" variant="outline" className="unlock-ghost shrink-0" onClick={copyId}>
              {copied ? <Check /> : <Copy />}{copied ? "Copied" : "Copy UPI ID"}
            </Button>
          </div>
        </div>

        <form noValidate onSubmit={submit} className="grid gap-3">
          <div>
            <label htmlFor="utr" className="text-sm font-medium">Enter 12-digit UPI Reference / UTR Number</label>
            <input id="utr" inputMode="numeric" maxLength={12} value={utr}
              onChange={(e) => { setUtr(e.target.value.replace(/\D/g, "").slice(0, 12)); setError(""); }}
              className="unlock-input mt-1 w-full font-mono tracking-widest" placeholder="123456789012" />
            {error && <p role="alert" className="mt-1 text-xs text-destructive">{error}</p>}
          </div>
          <Button type="submit" className="unlock-cta h-12 text-base">Unlock Plan</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
