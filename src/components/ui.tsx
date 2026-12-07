import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Activity,
  ArrowUpRight,
  Award,
  Baby,
  BadgeCheck,
  CalendarCheck,
  Camera,
  Check,
  ClipboardList,
  Clock,
  Ear,
  FileText,
  GraduationCap,
  MapPin,
  MessageCircle,
  MoonStar,
  Navigation,
  Phone,
  ScanFace,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Speech,
  Stethoscope,
  Wind,
  type LucideIcon,
} from "lucide-react";
import { CONTACT, LOCATIONS } from "../data/site";
import { Link } from "../lib/router";
import { cn } from "../utils/cn";
import { Reveal } from "./Reveal";

/* ---------------- Icon registry ---------------- */

export const ICONS: Record<string, LucideIcon> = {
  Activity,
  Award,
  Baby,
  BadgeCheck,
  CalendarCheck,
  Camera,
  Check,
  ClipboardList,
  Clock,
  Ear,
  FileText,
  GraduationCap,
  MapPin,
  MessageCircle,
  MoonStar,
  Navigation,
  Phone,
  ScanFace,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Speech,
  Stethoscope,
  Wind,
};

export function Icon({ name, className }: { name: string; className?: string }) {
  const Cmp = ICONS[name] ?? Sparkles;
  return <Cmp className={className} strokeWidth={1.5} />;
}

/* ---------------- Eyebrow label ---------------- */

export function Eyebrow({
  children,
  dark = false,
  className,
}: {
  children: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.32em] uppercase",
        dark ? "text-gold-300" : "text-gold-700",
        className,
      )}
    >
      <span className={cn("diamond", dark ? "bg-gold-400" : "bg-gold-500")} />
      {children}
      <span className={cn("diamond", dark ? "bg-gold-400" : "bg-gold-500")} />
    </span>
  );
}

/* ---------------- Section heading ---------------- */

export function SectionHeading({
  eyebrow,
  title,
  lede,
  dark = false,
  align = "left",
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  dark?: boolean;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <Reveal>
        <Eyebrow dark={dark} className={align === "center" ? "justify-center" : ""}>
          {eyebrow}
        </Eyebrow>
      </Reveal>
      <Reveal delay={90}>
        <h2
          className={cn(
            "mt-5 font-display text-4xl leading-[1.08] font-light tracking-tight text-balance sm:text-5xl",
            dark ? "text-ivory" : "text-forest-950",
          )}
        >
          {title}
        </h2>
      </Reveal>
      {lede && (
        <Reveal delay={180}>
          <p
            className={cn(
              "mt-5 max-w-2xl text-base leading-relaxed sm:text-lg",
              dark ? "text-forest-100/75" : "text-forest-950/65",
              align === "center" && "mx-auto",
            )}
          >
            {lede}
          </p>
        </Reveal>
      )}
    </div>
  );
}

/* ---------------- Buttons ---------------- */

type BtnVariant = "gold" | "forest" | "outline-light" | "outline-dark" | "ghost-light";

function btnClasses(variant: BtnVariant) {
  switch (variant) {
    case "gold":
      return "bg-gold-500 text-forest-950 hover:bg-gold-400 shadow-[0_18px_40px_-16px_rgba(198,166,100,0.55)]";
    case "forest":
      return "bg-forest-800 text-ivory hover:bg-forest-700";
    case "outline-light":
      return "border border-ivory/30 text-ivory hover:border-gold-400 hover:text-gold-300";
    case "outline-dark":
      return "border border-forest-950/25 text-forest-950 hover:border-gold-600 hover:text-gold-700";
    case "ghost-light":
      return "text-ivory/85 hover:text-gold-300";
  }
}

export function WhatsAppCTA({
  label = "Book on WhatsApp",
  message,
  variant = "gold",
  className,
  withIcon = true,
}: {
  label?: string;
  message?: string;
  variant?: BtnVariant;
  className?: string;
  withIcon?: boolean;
}) {
  return (
    <a
      href={CONTACT.whatsappLink(message)}
      target="_blank"
      rel="noreferrer"
      className={cn(
        "group inline-flex items-center justify-center gap-3 rounded-full px-7 py-3.5 text-[13px] font-bold tracking-[0.14em] uppercase transition-all duration-300",
        btnClasses(variant),
        className,
      )}
    >
      {withIcon && (
        <MessageCircle className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-12" strokeWidth={2} />
      )}
      {label}
    </a>
  );
}

export function ArrowLink({
  to,
  children,
  dark = false,
  external = false,
  href,
  className,
}: {
  to?: string;
  children: ReactNode;
  dark?: boolean;
  external?: boolean;
  href?: string;
  className?: string;
}) {
  const inner = (
    <>
      <span className="relative">
        {children}
        <span
          className={cn(
            "absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 transition-transform duration-500 group-hover:origin-left group-hover:scale-x-100",
            dark ? "bg-gold-400" : "bg-gold-600",
          )}
        />
      </span>
      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2} />
    </>
  );
  const cls = cn(
    "group inline-flex items-center gap-2.5 text-[13px] font-bold tracking-[0.18em] uppercase",
    dark ? "text-gold-300" : "text-forest-800",
    className,
  );
  if (external && href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={cls}>
        {inner}
      </a>
    );
  }
  return (
    <Link to={to ?? "/contact"} className={cls}>
      {inner}
    </Link>
  );
}

/* ---------------- Page hero (inner pages) ---------------- */

export function PageHero({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
}) {
  return (
    <header className="relative overflow-hidden bg-forest-950 pt-40 pb-20 sm:pt-48 sm:pb-28">
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 80% at 85% 10%, rgba(198,166,100,0.14) 0%, transparent 60%), radial-gradient(50% 70% at 10% 90%, rgba(33,111,78,0.35) 0%, transparent 60%)",
        }}
      />
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />
      {/* faint oversized outline text */}
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-6 left-1/2 w-full -translate-x-1/2 text-center font-display text-[22vw] leading-none font-light tracking-tight whitespace-nowrap text-ivory/[0.035] italic select-none"
      >
        Dr Saeed
      </div>
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <Eyebrow dark>{eyebrow}</Eyebrow>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="mt-6 max-w-4xl font-display text-5xl leading-[1.04] font-light tracking-tight text-balance text-ivory sm:text-6xl lg:text-7xl">
            {title}
          </h1>
        </Reveal>
        {lede && (
          <Reveal delay={200}>
            <p className="mt-7 max-w-2xl text-base leading-relaxed text-forest-100/70 sm:text-lg">{lede}</p>
          </Reveal>
        )}
      </div>
    </header>
  );
}

/* ---------------- Marquee ---------------- */

export function Marquee({ items, dark = true }: { items: string[]; dark?: boolean }) {
  const row = [...items, ...items, ...items];
  return (
    <div
      className={cn(
        "relative overflow-hidden py-4",
        dark ? "hairline-t hairline-b bg-forest-950" : "border-y border-forest-950/10 bg-ivory",
      )}
    >
      <div className="animate-marquee flex w-max items-center gap-10 pr-10">
        {[0, 1].map((half) => (
          <div key={half} className="flex items-center gap-10" aria-hidden={half === 1}>
            {row.map((item, i) => (
              <span key={`${half}-${i}`} className="flex items-center gap-10">
                <span
                  className={cn(
                    "text-[12px] font-semibold tracking-[0.34em] whitespace-nowrap uppercase",
                    dark ? "text-gold-300/85" : "text-forest-800/80",
                  )}
                >
                  {item}
                </span>
                <span className={cn("diamond", dark ? "bg-gold-500/70" : "bg-gold-500")} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Portrait frame (editable) ---------------- */

export function PortraitFrame({
  className,
  aspect = "aspect-[3/4]",
  hint = "Portrait photograph",
}: {
  className?: string;
  aspect?: string;
  hint?: string;
}) {
  const [photo, setPhoto] = useState("");
  const [busy, setBusy] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const KEY = "dream-nose-profile";
  const EVT = "dream-nose-assets-updated";
  const fallbackPhoto = `${import.meta.env.BASE_URL}images/20260910_121622(1).png`;

  useEffect(() => {
    try {
      setPhoto(window.localStorage.getItem(KEY) || "");
    } catch { /* ignore */ }
    const sync = (e: Event) => {
      const d = (e as CustomEvent<{ key: string }>).detail;
      if (d?.key === KEY) {
        try { setPhoto(window.localStorage.getItem(KEY) || ""); } catch { /* ignore */ }
      }
    };
    window.addEventListener(EVT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const save = (value: string) => {
    setPhoto(value);
    try {
      if (value) window.localStorage.setItem(KEY, value);
      else window.localStorage.removeItem(KEY);
    } catch { /* ignore */ }
    window.dispatchEvent(new CustomEvent(EVT, { detail: { key: KEY } }));
  };

  const handleFile = async (file: File) => {
    if (!file.type.startsWith("image/")) return;
    setBusy(true);
    const reader = new FileReader();
    reader.onload = () => {
      const raw = String(reader.result);
      const img = new Image();
      img.onload = () => {
        try {
          const MAX = 1400;
          const scale = Math.min(1, MAX / Math.max(img.width, img.height));
          const c = document.createElement("canvas");
          c.width = Math.round(img.width * scale);
          c.height = Math.round(img.height * scale);
          const ctx = c.getContext("2d");
          if (!ctx) { save(raw); setBusy(false); return; }
          ctx.drawImage(img, 0, 0, c.width, c.height);
          save(c.toDataURL("image/jpeg", 0.9));
        } catch { save(raw); }
        setBusy(false);
      };
      img.onerror = () => setBusy(false);
      img.src = raw;
    };
    reader.onerror = () => setBusy(false);
    reader.readAsDataURL(file);
  };

  const onPick = () => inputRef.current?.click();

  return (
    <div
      className={cn("group relative w-full overflow-hidden rounded-[4px] bg-forest-950", aspect, className)}
      onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
      onDragLeave={() => setDragOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragOver(false);
        const f = e.dataTransfer.files?.[0];
        if (f) handleFile(f);
      }}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/avif"
        className="sr-only"
        aria-label="Upload profile photograph"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) handleFile(f);
          e.target.value = "";
        }}
      />

      {photo || fallbackPhoto ? (
        <>
          <img
            src={photo || fallbackPhoto}
            alt="Prof Dr Saeed Ullah"
            className="absolute inset-0 h-full w-full object-cover object-[center_15%]"
          />
          <div aria-hidden className="pointer-events-none absolute inset-3 border border-gold-400/25" />
          <div aria-hidden className="pointer-events-none absolute inset-3">
            <span className="absolute top-0 left-0 h-4 w-4 border-t border-l border-gold-300/80" />
            <span className="absolute top-0 right-0 h-4 w-4 border-t border-r border-gold-300/80" />
            <span className="absolute bottom-0 left-0 h-4 w-4 border-b border-l border-gold-300/80" />
            <span className="absolute right-0 bottom-0 h-4 w-4 border-r border-b border-gold-300/80" />
          </div>
          <div className="absolute top-3 left-3 z-10 flex gap-2 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
            <button type="button" onClick={onPick} title="Replace photo" className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/30 bg-forest-950/80 text-ivory backdrop-blur hover:border-gold-400 hover:text-gold-300">
              <span className="text-[15px] leading-none">↻</span>
            </button>
            <button type="button" onClick={() => save("")} title="Remove photo" className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/30 bg-forest-950/80 text-ivory backdrop-blur hover:border-gold-400 hover:text-gold-300">
              <span className="text-[15px] leading-none">×</span>
            </button>
          </div>
        </>
      ) : (
        <button
          type="button"
          onClick={onPick}
          className={cn(
            "absolute inset-0 flex cursor-pointer flex-col items-center justify-center gap-4 px-8 text-center transition-colors",
            dragOver ? "bg-forest-900" : "hover:bg-forest-900/60",
          )}
        >
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(70% 55% at 50% 28%, rgba(198,166,100,0.12) 0%, transparent 62%), linear-gradient(165deg, #0a2d21 0%, #04170f 100%)",
            }}
          />
          <div aria-hidden className="pointer-events-none absolute inset-4 border border-gold-500/30" />
          <div aria-hidden className="pointer-events-none absolute inset-4">
            <span className="absolute top-0 left-0 h-5 w-5 border-t border-l border-gold-400/90" />
            <span className="absolute top-0 right-0 h-5 w-5 border-t border-r border-gold-400/90" />
            <span className="absolute bottom-0 left-0 h-5 w-5 border-b border-l border-gold-400/90" />
            <span className="absolute right-0 bottom-0 h-5 w-5 border-r border-b border-gold-400/90" />
          </div>
          <span className="relative flex h-14 w-14 items-center justify-center rounded-full border border-gold-500/45 text-gold-400">
            <Camera className="h-6 w-6" strokeWidth={1.4} />
          </span>
          <span className="relative">
            <span className="block text-[10px] font-bold tracking-[0.28em] text-gold-400 uppercase">{hint}</span>
            <span className="mt-2 block font-display text-xl leading-snug font-light text-ivory/90 italic">
              Click to insert photo
            </span>
          </span>
          <span className="relative inline-flex items-center gap-2 rounded-full border border-gold-500/40 px-4 py-2 text-[10px] font-bold tracking-[0.18em] text-gold-200 uppercase transition-colors group-hover:border-gold-400 group-hover:bg-gold-500 group-hover:text-forest-950">
            Choose image
          </span>
          <span className="relative max-w-[200px] text-[10px] leading-relaxed text-forest-100/40">
            Or drag &amp; drop here · JPG, PNG, WebP
          </span>
        </button>
      )}

      {busy && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-forest-950/60">
          <span className="h-8 w-8 animate-spin rounded-full border-2 border-gold-300 border-t-transparent" />
        </div>
      )}
    </div>
  );
}

export function PlaceholderTile({ category, className }: { category: string; className?: string }) {
  return (
    <div
      className={cn(
        "group relative aspect-[3/4] w-full overflow-hidden rounded-[4px] border border-forest-950/10 bg-ivory-deep",
        className,
      )}
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-60"
        style={{
          background:
            "linear-gradient(150deg, rgba(14,55,40,0.06) 0%, rgba(198,166,100,0.10) 55%, rgba(14,55,40,0.05) 100%)",
        }}
      />
      <div className="relative flex h-full flex-col items-center justify-center gap-4 px-6 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold-600/40 text-gold-700">
          <Camera className="h-5 w-5" strokeWidth={1.5} />
        </span>
        <div>
          <p className="text-[11px] font-bold tracking-[0.28em] text-forest-900 uppercase">Before · After</p>
          <p className="mt-2 font-display text-lg text-forest-900/80 italic">{category}</p>
        </div>
        <p className="max-w-[220px] text-[11px] leading-relaxed text-forest-950/50">
          Photograph to be added — published only with written patient consent
        </p>
      </div>
      <span className="absolute top-4 left-4 h-4 w-4 border-t border-l border-gold-600/50" />
      <span className="absolute right-4 bottom-4 h-4 w-4 border-r border-b border-gold-600/50" />
    </div>
  );
}

/* ---------------- Social icons (stroke style, matching Lucide) ---------------- */

export function SocialIcon({ label, className }: { label: string; className?: string }) {
  const common = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  switch (label) {
    case "Facebook":
      return (
        <svg {...common}>
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
    case "Instagram":
      return (
        <svg {...common}>
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case "YouTube":
      return (
        <svg {...common}>
          <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
          <path d="m10 15 5-3-5-3z" />
        </svg>
      );
    case "TikTok":
      return (
        <svg {...common}>
          <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
        </svg>
      );
    case "WhatsApp Channel":
      return (
        <svg {...common}>
          <path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.7A8.5 8.5 0 1 1 20.5 11.5Z" />
          <path d="M8.5 8.5c.3-.6.6-.6.9-.6h.5c.2 0 .4.1.5.4l.7 1.7c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.6 1 1.4 1.8 2.5 2.3.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.6.8c.3.1.4.3.4.5 0 .3-.2 1.1-.7 1.5-.5.5-1.2.7-1.9.6-1.1-.2-2.5-.8-4-2.1-1.2-1.1-2-2.5-2.2-3.5-.2-.8.1-1.7.4-2.5Z" />
        </svg>
      );
    case "LinkedIn":
      return (
        <svg {...common}>
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect width="4" height="12" x="2" y="9" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
        </svg>
      );
  }
}

/* ---------------- Accordion ---------------- */

export function Accordion({
  items,
  dark = false,
}: {
  items: { q: string; a: ReactNode }[];
  dark?: boolean;
}) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className={cn("divide-y", dark ? "divide-ivory/10" : "divide-forest-950/10")}>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={i}>
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-6 py-6 text-left"
              aria-expanded={isOpen}
            >
              <span
                className={cn(
                  "font-display text-xl font-light tracking-tight sm:text-2xl",
                  dark ? "text-ivory" : "text-forest-950",
                )}
              >
                {item.q}
              </span>
              <span
                className={cn(
                  "flex h-9 w-9 flex-none items-center justify-center rounded-full border transition-all duration-300",
                  dark ? "border-gold-500/40 text-gold-300" : "border-gold-600/40 text-gold-700",
                  isOpen && "rotate-45",
                )}
              >
                +
              </span>
            </button>
            <div
              className={cn(
                "grid transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                isOpen ? "grid-rows-[1fr] pb-7 opacity-100" : "grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="overflow-hidden">
                <div className={cn("max-w-2xl text-[15px] leading-relaxed", dark ? "text-forest-100/70" : "text-forest-950/65")}>
                  {item.a}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ---------------- Shared CTA banner ---------------- */

export function CTASection({
  title = "Begin with a consultation",
  lede = "Every treatment plan starts with a careful, unhurried assessment. Appointments are available in Islamabad, Multan and Swabi.",
}: {
  title?: string;
  lede?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-forest-950 py-24 sm:py-32">
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(55% 90% at 80% 20%, rgba(198,166,100,0.16) 0%, transparent 60%), radial-gradient(45% 70% at 8% 85%, rgba(33,111,78,0.4) 0%, transparent 60%)",
        }}
      />
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <Reveal>
              <Eyebrow dark>Appointments</Eyebrow>
            </Reveal>
            <Reveal delay={90}>
              <h2 className="mt-5 font-display text-4xl leading-[1.06] font-light tracking-tight text-balance text-ivory sm:text-5xl lg:text-6xl">
                {title}
              </h2>
            </Reveal>
            <Reveal delay={180}>
              <p className="mt-6 text-base leading-relaxed text-forest-100/70 sm:text-lg">{lede}</p>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                {LOCATIONS.map((l) => (
                  <span key={l.city} className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.24em] text-gold-300/85 uppercase">
                    <MapPin className="h-3.5 w-3.5" strokeWidth={1.5} />
                    {l.city}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
          <Reveal delay={200} className="flex flex-col items-stretch gap-4 sm:flex-row lg:flex-col">
            <WhatsAppCTA />
            <ArrowLink to="/contact" dark className="justify-center">
              Contact &amp; directions
            </ArrowLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
