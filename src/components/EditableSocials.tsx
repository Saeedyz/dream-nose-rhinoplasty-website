import { useEffect, useRef, useState } from "react";
import { Check, ExternalLink, PencilLine, Trash2, X } from "lucide-react";
import { SOCIALS } from "../data/site";
import { normalizeSocialUrl, useSocials } from "../lib/editableAssets";
import { cn } from "../utils/cn";
import { SocialIcon } from "./ui";

type Variant = "dark" | "light" | "menu";

const styles = {
  dark: {
    iconSet:
      "border-ivory/15 text-forest-100/70 hover:border-gold-500/60 hover:text-gold-300",
    iconUnset:
      "border-ivory/10 text-forest-100/40 hover:border-gold-500/40 hover:text-gold-300/80",
    panel: "bg-forest-950 border-gold-500/30 text-ivory",
    input:
      "bg-forest-900 border-ivory/15 text-ivory placeholder:text-forest-100/35 focus:border-gold-500",
    hint: "text-forest-100/45",
  },
  light: {
    iconSet:
      "border-forest-950/20 text-forest-950/70 hover:border-gold-600 hover:text-gold-700",
    iconUnset:
      "border-forest-950/15 text-forest-950/45 hover:border-gold-600/60 hover:text-gold-700",
    panel: "bg-white border-gold-600/30 text-forest-950",
    input:
      "bg-ivory border-forest-950/15 text-forest-950 placeholder:text-forest-950/35 focus:border-gold-600",
    hint: "text-forest-950/45",
  },
  menu: {
    iconSet: "text-gold-300 hover:text-gold-200",
    iconUnset: "text-forest-100/50 hover:text-gold-300/80",
    panel: "bg-forest-950 border-gold-500/30 text-ivory",
    input:
      "bg-forest-900 border-ivory/15 text-ivory placeholder:text-forest-100/35 focus:border-gold-500",
    hint: "text-forest-100/45",
  },
};

function SingleSocial({
  label,
  variant,
  iconClassName,
}: {
  label: string;
  variant: Variant;
  iconClassName?: string;
}) {
  const [map, setOne] = useSocials();
  const href = map[label] || "";
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const wrapRef = useRef<HTMLDivElement>(null);
  const s = styles[variant];

  useEffect(() => {
    if (open) setDraft(href);
  }, [open, href]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const save = () => {
    const v = normalizeSocialUrl(label, draft);
    setOne(label, v);
    setOpen(false);
  };

  const remove = () => {
    setOne(label, "");
    setOpen(false);
  };

  const isMenu = variant === "menu";

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        title={href ? `${label} — click to edit` : `${label} — click to add link`}
        aria-label={href ? `Edit ${label} link` : `Add ${label} link`}
        className={cn(
          "relative flex items-center justify-center transition-all duration-300",
          isMenu ? "h-auto w-auto p-1" : "h-10 w-10 rounded-full border",
          href ? s.iconSet : s.iconUnset,
          open && "ring-1 ring-gold-500/60",
        )}
      >
        <SocialIcon label={label} className={iconClassName ?? "h-[18px] w-[18px]"} />
        {href && !isMenu && (
          <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border border-forest-950 bg-gold-500" />
        )}
      </button>

      {open && (
        <div
          className={cn(
            "absolute z-50 mt-2 w-72 rounded-[6px] border p-4 shadow-[0_20px_50px_-20px_rgba(4,23,15,0.55)]",
            s.panel,
            // position: prefer left-aligned but keep on screen-ish
            "left-1/2 -translate-x-1/2",
          )}
        >
          <div className="flex items-center justify-between gap-3">
            <p className="flex items-center gap-2 text-[10px] font-bold tracking-[0.22em] uppercase text-gold-500">
              <PencilLine className="h-3.5 w-3.5" strokeWidth={1.8} />
              {label}
            </p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="opacity-60 transition-opacity hover:opacity-100"
              aria-label="Close"
            >
              <X className="h-4 w-4" strokeWidth={1.8} />
            </button>
          </div>
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={label === "YouTube" ? "https://youtube.com/@channel" : `https://${label.toLowerCase()}.com/...`}
            className={cn(
              "mt-3 w-full rounded-[4px] border px-3 py-2.5 text-[13px] outline-none",
              s.input,
            )}
            autoFocus
            onKeyDown={(e) => {
              if (e.key === "Enter") save();
            }}
          />
          <p className={cn("mt-2 text-[10.5px] leading-relaxed", s.hint)}>
            Paste your profile link or @handle, then save.
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={save}
              className="inline-flex items-center gap-1.5 rounded-full bg-gold-500 px-4 py-2 text-[10px] font-bold tracking-[0.16em] text-forest-950 uppercase transition-colors hover:bg-gold-400"
            >
              <Check className="h-3.5 w-3.5" strokeWidth={2.2} /> Save
            </button>
            {href && (
              <>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-gold-500/40 px-3.5 py-2 text-[10px] font-bold tracking-[0.16em] text-gold-500 uppercase transition-colors hover:border-gold-400 hover:text-gold-300"
                >
                  <ExternalLink className="h-3.5 w-3.5" strokeWidth={2} /> Visit
                </a>
                <button
                  type="button"
                  onClick={remove}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-[10px] font-bold tracking-[0.16em] uppercase transition-colors",
                    variant === "light"
                      ? "border-forest-950/20 text-forest-950/60 hover:border-forest-950/40"
                      : "border-ivory/20 text-forest-100/60 hover:border-ivory/40",
                  )}
                >
                  <Trash2 className="h-3.5 w-3.5" strokeWidth={2} /> Remove
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export function EditableSocials({
  variant = "dark",
  className,
  iconClassName,
  showHint = false,
}: {
  variant?: Variant;
  className?: string;
  iconClassName?: string;
  showHint?: boolean;
}) {
  return (
    <div className={className}>
      <div className={cn("flex flex-wrap gap-3", variant === "menu" && "items-center justify-center gap-5")}>
        {SOCIALS.map((s) => (
          <SingleSocial key={s.label} label={s.label} variant={variant} iconClassName={iconClassName} />
        ))}
      </div>
      {showHint && (
        <p
          className={cn(
            "mt-4 text-[11px] leading-relaxed italic",
            variant === "light" ? "text-forest-950/45" : "text-forest-100/40",
          )}
        >
          Click an icon to add or edit your profile link. Saved in this browser.
        </p>
      )}
    </div>
  );
}
