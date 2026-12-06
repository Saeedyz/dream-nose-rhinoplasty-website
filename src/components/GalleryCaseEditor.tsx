import { useRef, useState, type DragEvent } from "react";
import { ImagePlus, RefreshCw, Save, Trash2, X } from "lucide-react";
import {
  GALLERY_CATEGORIES,
  makeId,
  readImageFile,
  saveCase,
  type GalleryCase,
  type GalleryCategory,
} from "../lib/galleryStore";
import { cn } from "../utils/cn";

type Draft = {
  id: string;
  category: GalleryCategory;
  before: string;
  after: string;
  note: string;
  createdAt: number;
};

function blankDraft(): Draft {
  return {
    id: makeId(),
    category: GALLERY_CATEGORIES[0],
    before: "",
    after: "",
    note: "",
    createdAt: Date.now(),
  };
}

function SlotPicker({
  label,
  value,
  onPick,
  onClear,
}: {
  label: "Before" | "After";
  value: string;
  onPick: (file: File) => void;
  onClear: () => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);

  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const f = e.dataTransfer.files?.[0];
    if (f) onPick(f);
  };

  return (
    <div className="flex flex-col">
      <p className="mb-2 text-[10px] font-bold tracking-[0.24em] text-forest-950/60 uppercase">{label}</p>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/avif"
        className="sr-only"
        aria-label={`Choose ${label.toLowerCase()} photograph`}
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) onPick(f);
          e.target.value = "";
        }}
      />
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={onDrop}
        className={cn(
          "group relative flex aspect-[3/4] w-full items-center justify-center overflow-hidden rounded-[4px] border transition-all duration-300",
          dragOver
            ? "border-gold-500 ring-2 ring-gold-400/40"
            : "border-forest-950/15 hover:border-gold-600/50",
          value ? "bg-forest-950" : "bg-ivory-deep",
        )}
      >
        {value ? (
          <>
            <img src={value} alt={`${label} photograph`} className="h-full w-full object-cover" />
            <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-forest-950/70 to-transparent" />
            <span className="absolute top-3 left-3 rounded-full border border-gold-400/50 bg-forest-950/60 px-3 py-1 text-[9px] font-bold tracking-[0.22em] text-gold-200 uppercase backdrop-blur-sm">
              {label}
            </span>
            <div className="absolute right-2 bottom-2 flex gap-2 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                title="Replace photograph"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-ivory/30 bg-forest-950/80 text-ivory backdrop-blur hover:border-gold-400 hover:text-gold-300"
              >
                <RefreshCw className="h-3.5 w-3.5" strokeWidth={1.8} />
              </button>
              <button
                type="button"
                onClick={onClear}
                title="Remove photograph"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-ivory/30 bg-forest-950/80 text-ivory backdrop-blur hover:border-gold-400 hover:text-gold-300"
              >
                <Trash2 className="h-3.5 w-3.5" strokeWidth={1.8} />
              </button>
            </div>
          </>
        ) : (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="flex h-full w-full cursor-pointer flex-col items-center justify-center gap-3 px-4 text-center"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold-600/40 text-gold-700">
              <ImagePlus className="h-5 w-5" strokeWidth={1.5} />
            </span>
            <span className="text-[10px] font-bold tracking-[0.22em] text-forest-950/60 uppercase">{label}</span>
            <span className="text-[10px] leading-relaxed text-forest-950/40">Click or drag photo</span>
          </button>
        )}
      </div>
    </div>
  );
}

export function CaseEditor({
  initial,
  onSaved,
  onCancel,
}: {
  initial?: GalleryCase | null;
  onSaved: (item: GalleryCase) => void;
  onCancel: () => void;
}) {
  const [draft, setDraft] = useState<Draft>(() =>
    initial
      ? { id: initial.id, category: initial.category, before: initial.before, after: initial.after, note: initial.note, createdAt: initial.createdAt }
      : blankDraft(),
  );
  const [busy, setBusy] = useState<"before" | "after" | "save" | null>(null);
  const [error, setError] = useState("");

  const pick = async (which: "before" | "after", file: File) => {
    setBusy(which);
    setError("");
    const res = await readImageFile(file);
    setBusy(null);
    if (res.error || !res.dataUrl) {
      setError(res.error || "Could not load that image.");
      return;
    }
    setDraft((d) => ({ ...d, [which]: res.dataUrl }));
  };

  const submit = async () => {
    if (!draft.before || !draft.after) {
      setError("Please add both a Before and an After photograph.");
      return;
    }
    setBusy("save");
    setError("");
    const item: GalleryCase = { ...draft };
    try {
      await saveCase(item);
      onSaved(item);
    } catch (e) {
      const msg = e instanceof Error ? e.message : "";
      if (msg && /storage|indexed|available|blocked|denied|support/i.test(msg)) {
        setError(`Could not save: ${msg}`);
      } else {
        setError(
          "Could not save this case. The browser may be blocking storage here, or the photos are too large — try smaller images or a different browser.",
        );
      }
    } finally {
      setBusy(null);
    }
  };

  const inputCls =
    "w-full rounded-[4px] border border-forest-950/15 bg-white px-4 py-3 text-sm text-forest-950 transition-colors focus:border-gold-600 focus:outline-none";

  return (
    <div className="rounded-[6px] border border-gold-600/35 bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[10px] font-bold tracking-[0.28em] text-gold-700 uppercase">
            {initial ? "Edit case" : "Add a case"}
          </p>
          <h3 className="mt-2 font-display text-2xl font-light tracking-tight text-forest-950">
            Before &amp; After photographs
          </h3>
        </div>
        <button
          type="button"
          onClick={onCancel}
          className="flex h-9 w-9 flex-none items-center justify-center rounded-full border border-forest-950/15 text-forest-950/60 transition-colors hover:border-gold-600 hover:text-gold-700"
          aria-label="Close"
        >
          <X className="h-4 w-4" strokeWidth={1.8} />
        </button>
      </div>

      <div className="mt-7 grid gap-4 sm:grid-cols-2">
        <SlotPicker
          label="Before"
          value={draft.before}
          onPick={(f) => pick("before", f)}
          onClear={() => setDraft((d) => ({ ...d, before: "" }))}
        />
        <SlotPicker
          label="After"
          value={draft.after}
          onPick={(f) => pick("after", f)}
          onClear={() => setDraft((d) => ({ ...d, after: "" }))}
        />
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-[11px] font-bold tracking-[0.22em] text-forest-950/60 uppercase">
            Category
          </label>
          <select
            value={draft.category}
            onChange={(e) => setDraft((d) => ({ ...d, category: e.target.value as GalleryCategory }))}
            className={inputCls}
          >
            {GALLERY_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-2 block text-[11px] font-bold tracking-[0.22em] text-forest-950/60 uppercase">
            Note <span className="font-medium normal-case text-forest-950/40">(optional, keep anonymous)</span>
          </label>
          <input
            value={draft.note}
            onChange={(e) => setDraft((d) => ({ ...d, note: e.target.value }))}
            placeholder="e.g. Frontal & profile, 6 months"
            className={inputCls}
          />
        </div>
      </div>

      <p className="mt-5 rounded-[4px] border border-gold-600/25 bg-gold-100/40 px-4 py-3 text-[12px] leading-relaxed text-forest-950/65">
        Only add photographs with the patient’s <strong className="font-semibold text-forest-950">written consent</strong>.
        Keep images anonymous (no names or identifying marks). Cases are saved in this browser; to publish them on the
        website for all visitors, place the images in <code className="rounded bg-forest-950/5 px-1.5 py-0.5">public/images/gallery/</code>{" "}
        and add them to the site files.
      </p>

      {error && (
        <p role="status" className="mt-4 rounded-[4px] border border-forest-950/15 bg-ivory-deep px-4 py-3 text-[12px] text-forest-950/80">
          {error}
        </p>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={submit}
          disabled={busy === "save"}
          className="inline-flex items-center justify-center gap-2.5 rounded-full bg-gold-500 px-7 py-3.5 text-[11px] font-bold tracking-[0.18em] text-forest-950 uppercase transition-all duration-300 hover:bg-gold-400 disabled:opacity-60"
        >
          <Save className="h-4 w-4" strokeWidth={2} />
          {busy === "save" ? "Saving…" : initial ? "Save changes" : "Save case"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="inline-flex items-center justify-center gap-2.5 rounded-full border border-forest-950/20 px-7 py-3.5 text-[11px] font-bold tracking-[0.18em] text-forest-950/70 uppercase transition-colors hover:border-gold-600 hover:text-gold-700"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
