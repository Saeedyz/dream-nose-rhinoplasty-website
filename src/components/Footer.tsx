import { MapPin, MessageCircle } from "lucide-react";
import { CONTACT, DISCLAIMER, LOCATIONS, NAV, SURGEON } from "../data/site";
import { Link, useHashRoute } from "../lib/router";
import { EditableLogo } from "./EditableLogo";
import { EditableSocials } from "./EditableSocials";

export function Footer() {
  const path = useHashRoute();
  const explore = NAV.filter((n) => ["/about", "/ent-services", "/rhinoplasty", "/gallery"].includes(n.to));
  const patient = NAV.filter((n) => ["/patient-information", "/locations", "/contact"].includes(n.to));

  return (
    <footer className="relative bg-forest-950 text-ivory">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />

      <div className="mx-auto max-w-7xl px-5 pt-20 pb-10 sm:px-8">
        {/* Brand statement */}
        <div className="flex flex-col gap-10 border-b border-ivory/10 pb-14 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <div className="flex items-center gap-4">
              <EditableLogo size="lg" />
              <div>
                <p className="font-display text-2xl tracking-tight">{SURGEON.name}</p>
                <p className="mt-1 text-[10px] font-bold tracking-[0.3em] text-gold-400 uppercase">
                  MBBS · FCPS (ENT &amp; HNS) · MHPE
                </p>
              </div>
            </div>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-forest-100/60">
              A comprehensive ENT &amp; Head and Neck surgical practice — and home of{" "}
              <span className="text-gold-300 italic">Dream Nose</span>, rhinoplasty by Dr Saeed. Consultations in
              Islamabad, Multan and Swabi.
            </p>
          </div>
          <a
            href={CONTACT.whatsappLink()}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-fit items-center gap-3 rounded-full bg-gold-500 px-8 py-4 text-[12px] font-bold tracking-[0.18em] text-forest-950 uppercase transition-all duration-300 hover:bg-gold-400 hover:shadow-[0_18px_40px_-14px_rgba(198,166,100,0.6)]"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={2} />
            WhatsApp {CONTACT.whatsappDisplay}
          </a>
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-2 gap-10 py-14 md:grid-cols-4">
          <div>
            <p className="text-[10px] font-bold tracking-[0.32em] text-gold-500 uppercase">Explore</p>
            <ul className="mt-5 space-y-3">
              <li>
                <Link to="/" className="text-sm text-forest-100/70 transition-colors hover:text-gold-300">
                  Home
                </Link>
              </li>
              {explore.map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className="text-sm text-forest-100/70 transition-colors hover:text-gold-300">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[10px] font-bold tracking-[0.32em] text-gold-500 uppercase">For Patients</p>
            <ul className="mt-5 space-y-3">
              {patient.map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className="text-sm text-forest-100/70 transition-colors hover:text-gold-300">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[10px] font-bold tracking-[0.32em] text-gold-500 uppercase">Clinics</p>
            <ul className="mt-5 space-y-4">
              {LOCATIONS.map((l) => (
                <li key={l.city}>
                  <Link to="/locations" className="group block">
                    <span className="flex items-center gap-2 text-sm font-semibold text-forest-100/85 transition-colors group-hover:text-gold-300">
                      <MapPin className="h-3.5 w-3.5 text-gold-500" strokeWidth={1.5} />
                      {l.city}
                    </span>
                    <span className="mt-1 block text-[11px] text-forest-100/40 italic">{l.address}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[10px] font-bold tracking-[0.32em] text-gold-500 uppercase">Follow</p>
            <EditableSocials variant="dark" showHint className="mt-5" />
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-4 border-t border-ivory/10 pt-8">
          <p className="text-[11px] leading-relaxed text-forest-100/40">{DISCLAIMER}</p>
          <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <p className="text-[11px] tracking-[0.14em] text-forest-100/45 uppercase">
              © {new Date().getFullYear()} {SURGEON.name} · {SURGEON.brand} — {SURGEON.brandLine}
            </p>
            {path !== "/" && (
              <Link to="/" className="text-[11px] font-bold tracking-[0.22em] text-gold-400 uppercase transition-colors hover:text-gold-300">
                Back to home
              </Link>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
