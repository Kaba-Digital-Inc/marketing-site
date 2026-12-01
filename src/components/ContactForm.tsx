import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

const interests = [
  "Co-build a venture",
  "A studio venture",
  "Join or host a lab",
  "Book a team lab",
  "Sponsor the labs",
  "Speaking or press",
  "Something else",
];

/** A short pointer under the choice, for the options that have a better first step. */
const hints: Record<string, { text: string; href?: string; link?: string }> = {
  "Join or host a lab": {
    text: "To hear about dates first, you can also join the newsletter.",
    href: "/newsletter/",
    link: "Join the newsletter",
  },
  "Book a team lab": {
    text: "Tell us the team, the stack, and what they should be able to do afterwards. We scope a lab around it.",
    href: "/workshops/",
    link: "How team labs work",
  },
  "Sponsor the labs": {
    text: "Sponsorship is clearly labelled and independent of the content.",
    href: "/sponsors/",
    link: "Read the rules",
  },
};

const placeholders: Record<string, string> = {
  "Co-build a venture":
    "The problem you are solving, who it is for, what you have built, and where you would like a co-builder.",
  "A studio venture":
    "Which venture, and what would you like to know or share?",
  "Join or host a lab":
    "Which theme interests you, and whether you would like to attend or host.",
  "Book a team lab":
    "Who attends, the stack they use, and what they should be able to do afterwards.",
  "Sponsor the labs":
    "What you would like to support and how you would like to be credited.",
  "Speaking or press": "The event or publication, the topic, and the date.",
};

const fieldClass =
  "h-11 rounded-none border-line bg-panel-2 text-ink placeholder:text-ink-mute/70 focus-visible:border-ultra focus-visible:ring-1 focus-visible:ring-ultra";

export default function ContactForm({
  compact = false,
}: {
  compact?: boolean;
}) {
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    interest: interests[0],
    message: "",
  });

  const update = (key: keyof typeof form, value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: "4a2c14ab-3913-4287-8cf6-d08aa5c2aaef",
          name: form.name,
          email: form.email,
          company: form.company,
          interest: form.interest,
          message: form.message,
          subject: `New enquiry: ${form.interest}`,
          to: "team@kabadigitalinc.com",
        }),
      });

      const result = await response.json();
      if (!response.ok || result.success !== true)
        throw new Error("Failed to send message");

      toast({
        title: "Message sent",
        description: "Thanks. We will reply within one business day.",
      });
      setForm({
        name: "",
        email: "",
        company: "",
        interest: interests[0],
        message: "",
      });
    } catch {
      toast({
        title: "Something went wrong",
        description: "Please email team@kabadigitalinc.com instead.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className={`grid gap-5 ${compact ? "" : "sm:grid-cols-2"}`}>
        <div className="space-y-2">
          <Label
            htmlFor="name"
            className="text-[14px] font-medium text-ink-mute"
          >
            Name
          </Label>
          <Input
            id="name"
            required
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            autoComplete="name"
            placeholder="Your name"
            className={fieldClass}
          />
        </div>
        <div className="space-y-2">
          <Label
            htmlFor="email"
            className="text-[14px] font-medium text-ink-mute"
          >
            Email
          </Label>
          <Input
            id="email"
            type="email"
            required
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            autoComplete="email"
            placeholder="you@company.com"
            className={fieldClass}
          />
        </div>
      </div>

      <div className={`grid gap-5 ${compact ? "" : "sm:grid-cols-2"}`}>
        <div className="space-y-2">
          <Label
            htmlFor="company"
            className="text-[14px] font-medium text-ink-mute"
          >
            Company or community (optional)
          </Label>
          <Input
            id="company"
            value={form.company}
            onChange={(e) => update("company", e.target.value)}
            autoComplete="organization"
            placeholder="Company name"
            className={fieldClass}
          />
        </div>
        <div className="space-y-2">
          <Label
            htmlFor="interest"
            className="text-[14px] font-medium text-ink-mute"
          >
            What would you like to discuss?
          </Label>
          <select
            id="interest"
            value={form.interest}
            onChange={(e) => update("interest", e.target.value)}
            className="h-11 w-full rounded-none border border-line bg-panel-2 px-3 text-[15px] text-ink outline-none focus:border-ultra"
          >
            {interests.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          {hints[form.interest] && (
            <p className="text-[14px] leading-relaxed text-ink-mute">
              {hints[form.interest].text}{" "}
              {hints[form.interest].href && (
                <a
                  href={hints[form.interest].href}
                  className="link-underline text-ink"
                >
                  {hints[form.interest].link}
                </a>
              )}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label
          htmlFor="message"
          className="text-[14px] font-medium text-ink-mute"
        >
          Your message
        </Label>
        <Textarea
          id="message"
          required
          rows={5}
          value={form.message}
          onChange={(e) => update("message", e.target.value)}
          placeholder={
            placeholders[form.interest] ??
            "What you would like to learn or build, and any timeline."
          }
          className="rounded-none border-line bg-panel-2 text-ink placeholder:text-ink-mute/70 focus-visible:border-ultra focus-visible:ring-1 focus-visible:ring-ultra"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="btn-solid w-full disabled:opacity-60"
      >
        {submitting ? "Sending…" : "Send message"}
      </button>
      <p className="text-center text-[14px] text-ink-mute">
        We reply within one business day and use your details only to answer
        you.{" "}
        <a href="/privacy/" className="link-underline">
          Privacy
        </a>
      </p>
    </form>
  );
}
