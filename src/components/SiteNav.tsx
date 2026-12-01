import { useEffect, useRef, useState } from "react";
import BrandMark from "@/components/BrandMark";
import { navigation } from "@/lib/navigation";
import { site } from "@/lib/site";
function Chevron() {
  return (
    <svg
      viewBox="0 0 12 12"
      width="12"
      height="12"
      aria-hidden="true"
      fill="none"
    >
      <path d="m3 4 3 3 3-3" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
export default function SiteNav({
  currentPath = "/",
}: {
  currentPath?: string;
}) {
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const active = (href: string) =>
    !href.includes("#") && currentPath === href ? ("page" as const) : undefined;
  useEffect(() => {
    const close = (event: PointerEvent) => {
      if (header.current && !header.current.contains(event.target as Node)) {
        header.current
          .querySelectorAll("details[open]")
          .forEach((item) => item.removeAttribute("open"));
      }
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, []);
  const onToggle = (event: React.SyntheticEvent<HTMLDetailsElement>) => {
    const selected = event.currentTarget;
    if (selected.open)
      selected.parentElement
        ?.querySelectorAll("details[open]")
        .forEach((item) => {
          if (item !== selected) item.removeAttribute("open");
        });
  };
  return (
    <header
      className="site-header"
      ref={header}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          const focused = (event.target as HTMLElement).closest(
            "details",
          ) as HTMLDetailsElement | null;
          if (focused?.open) {
            focused.open = false;
            focused.querySelector("summary")?.focus();
          } else if (open) {
            setOpen(false);
            toggle.current?.focus();
          }
        }
      }}
    >
      <div className="shell nav-inner">
        <a className="wordmark" href="/" aria-label={`${site.name} home`}>
          <BrandMark />
          <span>{site.name}</span>
        </a>
        <nav className="desktop-nav" aria-label="Primary">
          {navigation.map((group) => (
            <details
              key={group.label}
              className="nav-group"
              onToggle={onToggle}
            >
              <summary
                data-active={
                  group.items.some(
                    (item) => currentPath === item.href.split("#")[0],
                  ) || undefined
                }
              >
                {group.label}
                <Chevron />
              </summary>
              <div className="nav-dropdown">
                {group.items.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    aria-current={active(item.href)}
                    onClick={() => header.current?.querySelectorAll("details[open]").forEach(item => item.removeAttribute("open"))}
                  >
                    <span className="nav-item-title">{item.label}</span>
                    <span className="nav-item-note">{item.note}</span>
                  </a>
                ))}
              </div>
            </details>
          ))}
          <a className="btn-solid nav-contact" href="/contact/">
            Let’s talk <span aria-hidden="true">↗</span>
          </a>
        </nav>
        <button
          className="mobile-toggle"
          ref={toggle}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <nav
        id="mobile-nav"
        className="shell mobile-nav"
        aria-label="Mobile"
        hidden={!open}
      >
        {navigation.map((group) => (
          <details
            className="mobile-nav-group"
            key={group.label}
            onToggle={onToggle}
          >
            <summary>
              {group.label}
              <Chevron />
            </summary>
            <div>
              {group.items.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={active(item.href)}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </details>
        ))}
        <a className="btn-solid" href="/contact/">
          Let’s talk ↗
        </a>
      </nav>
    </header>
  );
}
