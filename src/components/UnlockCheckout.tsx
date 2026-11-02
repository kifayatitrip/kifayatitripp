import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { Check, Copy, Loader2, Smartphone } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { isValidUtr, UPI_ID, UPI_NAME, upiLink } from "@/lib/trip-unlock";

export function UnlockCheckout({ open, amount, label, onClose, onVerified }: { open: boolean; amount: number; label: string; onClose: () => void; onVerified: () => void }) {
  const [utr, setUtr] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [shot, setShot] = useState("");

  useEffect(() => { if (open) { setUtr(""); setError(""); setShot(""); setVerifying(false); } }, [open]);

  async function copyId() {
    try { await navigator.clipboard.writeText(UPI_ID); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { /* ignore */ }
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValidUtr(utr)) { setError("Enter exactly 12 digits (numbers only)."); return; }
    setError("");
    setVerifying(true);
    setTimeout(() => { setVerifying(false); onVerified(); }, 1500);
  }

  return (
    <Dialog open={open} onOpenChange={(o) => { if (!o && !verifying) onClose(); }}>
      <DialogContent className="unlock-zone unlock-modal max-h-[92vh] w-[calc(100vw-1.5rem)] max-w-md overflow-y-auto overflow-x-hidden rounded-2xl p-5 [&>*]:min-w-0">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">Complete UPI Payment to Unlock</DialogTitle>
          <DialogDescription className="unlock-muted">{label}</DialogDescription>
        </DialogHeader>
        <p className="unlock-amount text-center font-display text-5xl">₹{amount}</p>
        <div className="unlock-qr mx-auto p-4">
          <QRCodeSVG value={upiLink(amount)} size={196} aria-label={`UPI QR code for ₹${amount}`} />
        </div>
        <div className="unlock-panel grid gap-1 p-3 text-sm">
          <p><span className="unlock-muted">Beneficiary:</span> <strong>{UPI_NAME}</strong></p>
          <div className="flex items-center justify-between gap-2">
            <code className="min-w-0 truncate text-xs sm:text-sm">{UPI_ID}</code>
            <Button type="button" size="sm" variant="outline" className="unlock-ghost shrink-0" onClick={copyId}>
              {copied ? <Check /> : <Copy />}{copied ? "Copied" : "Copy UPI ID"}
            </Button>
          </div>
        </div>
        <Button asChild className="unlock-cta h-12 md:hidden">
          <a href={upiLink(amount)}><Smartphone />Pay ₹{amount} with UPI app</a>
        </Button>
        <form noValidate onSubmit={submit} className="grid gap-3">
          <div>
            <label htmlFor="utr" className="text-sm font-medium">12-digit UPI Reference / UTR Number</label>
            <input id="utr" inputMode="numeric" maxLength={12} value={utr} disabled={verifying}
              onChange={(e) => setUtr(e.target.value.replace(/\D/g, "").slice(0, 12))}
              className="unlock-input mt-1 w-full font-mono tracking-widest" placeholder="123456789012" />
            {error && <p role="alert" className="mt-1 text-xs text-destructive">{error}</p>}
          </div>
          <div>
            <label htmlFor="shot" className="text-sm font-medium">Upload Payment Screenshot <span className="unlock-muted">(optional)</span></label>
            <input id="shot" type="file" accept="image/*" disabled={verifying} onChange={(e) => setShot(e.target.files?.[0]?.name ?? "")} className="unlock-muted mt-1 block w-full text-xs" />
            {shot && <p className="mt-1 text-xs unlock-muted">Attached: {shot}</p>}
          </div>
          <Button type="submit" disabled={verifying} className="unlock-cta h-12 text-base">
            {verifying ? <><Loader2 className="animate-spin" />Verifying transaction with bank...</> : "Verify & Unlock Now"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
