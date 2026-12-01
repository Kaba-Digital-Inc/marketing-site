import { useEffect, useRef, useState } from "react";
import { loadAnalytics, readConsent, saveConsent } from "@/lib/consent";
export default function ConsentBanner() {
  const [open, setOpen] = useState(false);
  const activeConsent = useRef<"granted" | "denied" | null>(null);
  useEffect(() => {
    const current = readConsent();
    activeConsent.current = current;
    if (current === "granted") void loadAnalytics();
    if (current === null) setOpen(true);
    const reopen = () => {
      setOpen(true);
      requestAnimationFrame(() =>
        document
          .getElementById("analytics-choice")
          ?.scrollIntoView({ block: "nearest" }),
      );
    };
    window.addEventListener("kaba:consent-open", reopen);
    return () => window.removeEventListener("kaba:consent-open", reopen);
  }, []);
  if (!open) return null;
  const choose = (value: "granted" | "denied") => {
    const previous = activeConsent.current;
    activeConsent.current = value;
    saveConsent(value);
    if (value === "granted") void loadAnalytics();
    if (value === "denied" && previous === "granted") {
      window.location.reload();
      return;
    }
    setOpen(false);
  };
  return (
    <section
      id="analytics-choice"
      aria-label="Analytics choice"
      className="consent-choice"
    >
      <div className="shell consent-layout">
        <div>
          <h2 className="text-[24px] mb-3">Your privacy choice.</h2>
          <p>
            Analytics are off until you choose. Google Analytics counts visits
            and LogRocket records anonymised sessions. Form fields are masked.{" "}
            <a href="/privacy/" className="link-underline">
              How we use your data
            </a>
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button onClick={() => choose("denied")} className="btn-quiet">
            Keep them off
          </button>
          <button onClick={() => choose("granted")} className="btn-solid">
            Allow analytics
          </button>
        </div>
      </div>
    </section>
  );
}
