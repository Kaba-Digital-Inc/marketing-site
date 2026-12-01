import { useEffect, useState } from "react";
import BookingEmbed from "@/components/BookingEmbed";
import ContactForm from "@/components/ContactForm";
type Tab = "message" | "call";
export default function ContactChooser() {
  const [tab, setTab] = useState<Tab>("message");
  const [calSeen, setCalSeen] = useState(false);
  const pick = (next: Tab) => {
    setTab(next);
    if (next === "call") setCalSeen(true);
    history.replaceState(null, "", next === "call" ? "#book" : "#message");
  };
  useEffect(() => {
    const sync = () => {
      const call = location.hash === "#book";
      setTab(call ? "call" : "message");
      if (call) setCalSeen(true);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  return (
    <div>
      <div
        className="contact-tabs"
        role="tablist"
        aria-label="Contact options"
        onKeyDown={(e) => {
          if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) {
            e.preventDefault();
            const next =
              e.key === "Home"
                ? "message"
                : e.key === "End"
                  ? "call"
                  : tab === "message"
                    ? "call"
                    : "message";
            pick(next);
            document.getElementById(`tab-${next}`)?.focus();
          }
        }}
      >
        {(
          [
            ["message", "Send a message"],
            ["call", "Book a call · $80"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            role="tab"
            id={`tab-${id}`}
            aria-selected={tab === id}
            aria-controls={`panel-${id}`}
            tabIndex={tab === id ? 0 : -1}
            onClick={() => pick(id)}
          >
            {label}
          </button>
        ))}
      </div>
      <div
        id="panel-message"
        role="tabpanel"
        aria-labelledby="tab-message"
        hidden={tab !== "message"}
        className="contact-panel"
      >
        <h2 className="text-[28px]">A few lines is enough.</h2>
        <p className="mt-3 mb-8">
          The problem, the product, and where you are today.
        </p>
        <ContactForm />
      </div>
      <div
        id="panel-call"
        role="tabpanel"
        aria-labelledby="tab-call"
        hidden={tab !== "call"}
        className="contact-panel !max-w-none"
      >
        <h2 className="text-[28px]">A 30-minute enquiry call.</h2>
        <p className="mt-3 mb-8">
          This is a paid call ($80). Choose a time and bring your questions. The
          price is shown again when booking.
        </p>
        {calSeen && <BookingEmbed />}
        <p className="mt-6">
          Having trouble with the calendar?{" "}
          <a
            className="link-underline"
            href="https://cal.com/kaba-digital-inc/30min"
            target="_blank"
            rel="noopener noreferrer"
          >
            Open the booking page ↗
          </a>
        </p>
      </div>
    </div>
  );
}
