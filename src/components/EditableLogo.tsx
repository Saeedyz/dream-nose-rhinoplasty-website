import { useRef, useState } from "react";
import { ImagePlus, RefreshCw, Trash2 } from "lucide-react";
import { ASSET_KEYS, readImageAsDataURL, useStoredAsset } from "../lib/editableAssets";
import { cn } from "../utils/cn";

export function EditableLogo({
  size = "md",
  className,
}: {
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const [logo, setLogo] = useStoredAsset(ASSET_KEYS.logo);
  const [busy, setBusy] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const dim =
    size === "lg" ? "h-14 w-14" : size === "sm" ? "h-10 w-10" : "h-11 w-11";
  const text = size === "lg" ? "text-2xl" : size === "sm" ? "text-base" : "text-lg";

  const pick = async (file: File) => {
    setBusy(true);
    const res = await readImageAsDataURL(file, 512, 0.92);
    setBusy(false);
    if (res.dataUrl) setLogo(res.dataUrl);
  };

  return (
    <span className={cn("group relative inline-flex flex-none", className)}>
      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/svg+xml"
        className="sr-only"
        aria-label="Upload logo"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) pick(f);
          e.target.value = "";
        }}
      />
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        title={logo ? "Change logo" : "Insert your logo"}
        className={cn(
          "relative flex items-center justify-center overflow-hidden rounded-full border border-gold-500/60 bg-forest-950 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400",
          dim,
          !logo && "hover:border-gold-400 hover:bg-forest-900",
        )}
      >
        {logo || `${import.meta.env.BASE_URL}images/file_00000000ebac82108ee68cc282edd648.png` ? (
          <img src={logo || `${import.meta.env.BASE_URL}images/file_00000000ebac82108ee68cc282edd648.png`} alt="Dream Nose clinic logo" className="h-full w-full object-contain p-1" />
        ) : (
          <>
            <span className={cn("font-display text-gold-300 italic", text)}>S</span>
            <span className="absolute inset-0 flex items-center justify-center rounded-full bg-forest-950/0 transition-colors group-hover:bg-forest-950/70">
              <ImagePlus className="h-4 w-4 text-gold-300 opacity-0 transition-opacity group-hover:opacity-100" strokeWidth={1.8} />
            </span>
          </>
        )}
        {busy && (
          <span className="absolute inset-0 flex items-center justify-center bg-forest-950/60">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-gold-300 border-t-transparent" />
          </span>
        )}
      </button>

      {logo && (
        <span className="absolute -right-1 -bottom-1 flex gap-0.5 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              inputRef.current?.click();
            }}
            title="Replace logo"
            className="flex h-5 w-5 items-center justify-center rounded-full border border-gold-500/50 bg-forest-950 text-gold-300 shadow hover:text-gold-100"
          >
            <RefreshCw className="h-2.5 w-2.5" strokeWidth={2} />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLogo("");
            }}
            title="Remove logo"
            className="flex h-5 w-5 items-center justify-center rounded-full border border-gold-500/50 bg-forest-950 text-gold-300 shadow hover:text-gold-100"
          >
            <Trash2 className="h-2.5 w-2.5" strokeWidth={2} />
          </button>
        </span>
      )}

      <span
        aria-hidden
        className="pointer-events-none absolute -inset-1 rounded-full border border-gold-500/25 transition-transform duration-500 group-hover:scale-110"
      />
    </span>
  );
}
