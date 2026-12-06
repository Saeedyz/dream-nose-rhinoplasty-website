import { useEffect, useMemo, useState } from "react";
import QRCode from "qrcode";
import { Download, Globe, MessageCircle, ScanLine } from "lucide-react";
import { CONTACT, WEBSITE_URL } from "../data/site";
import { cn } from "../utils/cn";

const INK = "#04170f"; // deep forest — high contrast for reliable scanning
const PAPER = "#ffffff";

type Mode = "website" | "whatsapp";

const MODES: Record<
  Mode,
  { label: string; target: string; file: string; title: string; subtitle: string; blurb: string; alt: string }
> = {
  website: {
    label: "Website",
    target: WEBSITE_URL,
    file: "dr-saeed-website-qr",
    title: "Website",
    subtitle: WEBSITE_URL.replace(/^https?:\/\//, "").replace(/\/$/, ""),
    blurb: "Sends people straight to this website — ideal for visiting cards, banners, brochures and prescription pads.",
    alt: "QR code — scan to visit the website of Prof Dr Saeed Ullah",
  },
  whatsapp: {
    label: "WhatsApp booking",
    target: CONTACT.whatsappLink(),
    file: "dr-saeed-whatsapp-appointment-qr",
    title: "WhatsApp",
    subtitle: `Opens chat · ${CONTACT.whatsappDisplay}`,
    blurb: "Opens a WhatsApp chat with a pre-written appointment message — ideal for clinic reception and social posts.",
    alt: "QR code — scan to book an appointment with Prof Dr Saeed Ullah on WhatsApp",
  },
};

function triggerDownload(href: string, filename: string) {
  const a = document.createElement("a");
  a.href = href;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

export function QRCodeCard() {
  const [mode, setMode] = useState<Mode>("website");
  const [preview, setPreview] = useState<string>("");
  const m = MODES[mode];

  const opts = useMemo(
    () => ({ errorCorrectionLevel: "H" as const, color: { dark: INK, light: PAPER } }),
    [],
  );

  useEffect(() => {
    let active = true;
    setPreview("");
    QRCode.toDataURL(m.target, { ...opts, width: 600, margin: 2 }).then((u) => active && setPreview(u));
    return () => {
      active = false;
    };
  }, [m.target, opts]);

  const downloadPNG = async () => {
    const url = await QRCode.toDataURL(m.target, { ...opts, width: 2000, margin: 4 });
    triggerDownload(url, `${m.file}.png`);
  };

  const downloadSVG = async () => {
    const svg = await QRCode.toString(m.target, { ...opts, type: "svg", margin: 4 });
    const blob = new Blob([svg], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    triggerDownload(url, `${m.file}.svg`);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="relative overflow-hidden rounded-[6px] border border-gold-500/25 bg-forest-950 p-8 sm:p-11">
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 80% at 90% 0%, rgba(198,166,100,0.14) 0%, transparent 60%), radial-gradient(45% 60% at 0% 100%, rgba(33,111,78,0.35) 0%, transparent 60%)",
        }}
      />
      <div className="relative">
        {/* Mode switch */}
        <div className="mb-9 inline-flex rounded-full border border-ivory/15 p-1">
          {(Object.keys(MODES) as Mode[]).map((k) => (
            <button
              key={k}
              onClick={() => setMode(k)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[11px] font-bold tracking-[0.16em] uppercase transition-all duration-300",
                mode === k ? "bg-gold-500 text-forest-950" : "text-forest-100/65 hover:text-gold-300",
              )}
            >
              {k === "website" ? (
                <Globe className="h-3.5 w-3.5" strokeWidth={2} />
              ) : (
                <MessageCircle className="h-3.5 w-3.5" strokeWidth={2} />
              )}
              {MODES[k].label}
            </button>
          ))}
        </div>

        <div className="grid items-center gap-10 sm:grid-cols-[auto_minmax(0,1fr)]">
          {/* QR */}
          <div className="mx-auto">
            <div className="relative rounded-[4px] bg-white p-3 shadow-[var(--shadow-luxe)]">
              <span aria-hidden className="absolute -top-2 -left-2 h-5 w-5 border-t border-l border-gold-400" />
              <span aria-hidden className="absolute -top-2 -right-2 h-5 w-5 border-t border-r border-gold-400" />
              <span aria-hidden className="absolute -bottom-2 -left-2 h-5 w-5 border-b border-l border-gold-400" />
              <span aria-hidden className="absolute -right-2 -bottom-2 h-5 w-5 border-r border-b border-gold-400" />
              {preview ? (
                <img src={preview} alt={m.alt} className="h-52 w-52 sm:h-56 sm:w-56" />
              ) : (
                <div className="h-52 w-52 animate-pulse bg-forest-100 sm:h-56 sm:w-56" />
              )}
            </div>
          </div>

          {/* Copy + downloads */}
          <div>
            <p className="inline-flex items-center gap-2.5 text-[10px] font-bold tracking-[0.28em] text-gold-400 uppercase">
              <ScanLine className="h-4 w-4" strokeWidth={1.5} />
              Scan me
            </p>
            <h3 className="mt-3 font-display text-3xl leading-tight font-light tracking-tight text-ivory">
              {m.title} <span className="text-gold-gradient italic">QR code</span>
            </h3>
            <p className="mt-3 text-sm break-all text-forest-100/70">{m.subtitle}</p>
            <p className="mt-4 text-[13px] leading-relaxed text-forest-100/55">
              {m.blurb} The PNG is 2000 px — print-ready; the SVG scales to any size.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={downloadPNG}
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-gold-500 px-6 py-3.5 text-[11px] font-bold tracking-[0.18em] text-forest-950 uppercase transition-all duration-300 hover:bg-gold-400"
              >
                <Download className="h-4 w-4" strokeWidth={2} />
                Download PNG
              </button>
              <button
                onClick={downloadSVG}
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-ivory/25 px-6 py-3.5 text-[11px] font-bold tracking-[0.18em] text-ivory uppercase transition-colors duration-300 hover:border-gold-400 hover:text-gold-300"
              >
                <Download className="h-4 w-4" strokeWidth={1.8} />
                Download SVG
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
