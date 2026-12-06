import { useEffect, useState } from "react";
import { MapPin, Menu, MessageCircle, X } from "lucide-react";
import { CONTACT, LOCATIONS, NAV, SURGEON } from "../data/site";
import { Link, useHashRoute } from "../lib/router";
import { cn } from "../utils/cn";
import { EditableLogo } from "./EditableLogo";
import { EditableSocials } from "./EditableSocials";

export function Navbar() {
  const path = useHashRoute();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const desktopLinks = NAV.filter((n) => n.to !== "/" && n.to !== "/contact");

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        {/* Utility ribbon */}
        <div
          className={cn(
            "hidden overflow-hidden bg-forest-950 transition-all duration-500 lg:block",
            scrolled ? "max-h-0" : "max-h-10",
          )}
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-2.5">
            <div className="flex items-center gap-6">
              {LOCATIONS.map((l) => (
                <span key={l.city} className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.26em] text-forest-100/60 uppercase">
                  <MapPin className="h-3 w-3 text-gold-400" strokeWidth={1.5} />
                  {l.city}
                </span>
              ))}
            </div>
            <a
              href={CONTACT.whatsappLink()}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.26em] text-gold-300 uppercase transition-colors hover:text-gold-200"
            >
              <MessageCircle className="h-3 w-3" strokeWidth={1.5} />
              WhatsApp {CONTACT.whatsappDisplay}
            </a>
          </div>
        </div>

        {/* Main bar */}
        <div
          className={cn(
            "transition-all duration-500",
            scrolled || open
              ? "border-b border-gold-500/15 bg-forest-950/92 shadow-[0_20px_50px_-30px_rgba(4,23,15,0.8)] backdrop-blur-xl"
              : "border-b border-transparent bg-transparent",
          )}
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
            {/* Brand */}
            <div className="flex items-center gap-3.5">
              <EditableLogo size="md" />
              <Link to="/" className="leading-tight" onClick={() => setOpen(false)}>
                <span className="block font-display text-[17px] tracking-tight text-ivory">{SURGEON.name}</span>
                <span className="block text-[9px] font-bold tracking-[0.3em] text-gold-400/90 uppercase">
                  ENT · Head &amp; Neck · Rhinoplasty
                </span>
              </Link>
            </div>

            {/* Desktop nav */}
            <nav className="hidden items-center gap-7 xl:gap-8 lg:flex">
              {desktopLinks.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={cn(
                    "nav-link text-[11.5px] font-bold tracking-[0.18em] uppercase transition-colors",
                    path === item.to ? "active text-gold-300" : "text-ivory/75 hover:text-ivory",
                  )}
                >
                  {item.label === "Patient Information" ? "Patients" : item.label === "Before & After" ? "Gallery" : item.label}
                </Link>
              ))}
              <a
                href={CONTACT.whatsappLink()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-gold-500 px-6 py-2.5 text-[11px] font-bold tracking-[0.18em] text-forest-950 uppercase transition-all duration-300 hover:bg-gold-400 hover:shadow-[0_14px_35px_-12px_rgba(198,166,100,0.6)]"
              >
                <MessageCircle className="h-3.5 w-3.5" strokeWidth={2} />
                Book Appointment
              </a>
            </nav>

            {/* Mobile toggle */}
            <button
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/20 text-ivory lg:hidden"
              onClick={() => setOpen(!open)}
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Menu className="h-5 w-5" strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={cn(
          "fixed inset-0 z-40 flex flex-col bg-forest-950 transition-all duration-500 lg:hidden",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(70% 50% at 80% 10%, rgba(198,166,100,0.12) 0%, transparent 60%), radial-gradient(50% 50% at 10% 95%, rgba(33,111,78,0.35) 0%, transparent 60%)",
          }}
        />
        <nav className="relative flex flex-1 flex-col justify-center gap-1 overflow-y-auto px-8 pt-28 pb-6">
          {NAV.map((item, i) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              className={cn(
                "group flex items-baseline gap-4 border-b border-ivory/8 py-3.5 transition-all duration-500",
                open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
              )}
              style={{ transitionDelay: open ? `${120 + i * 55}ms` : "0ms" }}
            >
              <span className="text-[10px] font-bold tracking-[0.3em] text-gold-500">0{i + 1}</span>
              <span
                className={cn(
                  "font-display text-3xl font-light tracking-tight transition-colors",
                  path === item.to ? "text-gold-300 italic" : "text-ivory group-hover:text-gold-200",
                )}
              >
                {item.label}
              </span>
            </Link>
          ))}
        </nav>
        <div
          className={cn(
            "relative px-8 pb-10 transition-all delay-300 duration-500",
            open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
          )}
        >
          <a
            href={CONTACT.whatsappLink()}
            target="_blank"
            rel="noreferrer"
            className="flex w-full items-center justify-center gap-3 rounded-full bg-gold-500 py-4 text-[12px] font-bold tracking-[0.2em] text-forest-950 uppercase"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={2} />
            WhatsApp {CONTACT.whatsappDisplay}
          </a>
          <div className="mt-6">
            <EditableSocials variant="menu" iconClassName="h-5 w-5" />
          </div>
        </div>
      </div>
    </>
  );
}
