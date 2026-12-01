import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

const fieldClass =
  "h-12 rounded-none border-line bg-panel-2 text-ink placeholder:text-ink-mute/70 focus-visible:border-ultra focus-visible:ring-1 focus-visible:ring-ultra";

/** Sends a sign-up to the team inbox for now. Swap the endpoint for a newsletter provider when one is chosen. */
export default function NewsletterForm() {
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) return;
    setBusy(true);
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: "4a2c14ab-3913-4287-8cf6-d08aa5c2aaef",
          email,
          subject: "Newsletter sign-up",
          message: `Please add ${email} to the newsletter. The person agreed to receive it.`,
          to: "team@kabadigitalinc.com",
        }),
      });
      const result = await res.json();
      if (!res.ok || result.success !== true) throw new Error("failed");
      toast({
        title: "Request received",
        description: "We will confirm your newsletter sign-up by email.",
      });
      setEmail("");
      setConsent(false);
    } catch {
      toast({
        title: "Something went wrong",
        description: "Please email team@kabadigitalinc.com instead.",
        variant: "destructive",
      });
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="space-y-2">
        <Label
          htmlFor="nl-email"
          className="text-[14px] font-medium text-ink-mute"
        >
          Email
        </Label>
        <Input
          id="nl-email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className={fieldClass}
        />
      </div>
      <label className="flex items-start gap-3 text-[14px] leading-relaxed text-ink-mute">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          required
          className="mt-1 h-4 w-4 accent-[#a9c2ff]"
        />
        <span>
          Send me new labs and tutorials by email. I can unsubscribe at any
          time.{" "}
          <a href="/privacy/" className="link-underline text-ink">
            Privacy
          </a>
        </span>
      </label>
      <button
        type="submit"
        disabled={busy || !consent}
        className="btn-solid w-full disabled:opacity-60"
      >
        {busy ? "Signing up…" : "Sign up"}
      </button>
    </form>
  );
}
