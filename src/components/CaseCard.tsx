import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import type { GalleryCase } from "../lib/galleryStore";
import { cn } from "../utils/cn";

export function CaseCard({
  item,
  onEdit,
  onDelete,
}: {
  item: GalleryCase;
  onEdit: () => void;
  onDelete: () => void;
}) {
  const [confirm, setConfirm] = useState(false);
  const [view, setView] = useState<"after" | "before" | "split">("split");

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[4px] border border-forest-950/10 bg-white shadow-[0_10px_30px_-18px_rgba(4,23,15,0.25)]">
      {/* Image area */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-forest-950">
        {view === "split" ? (
          <div className="grid h-full grid-cols-2">
            <div className="relative h-full overflow-hidden border-r border-ivory/20">
              <img src={item.before} alt="Before treatment" className="h-full w-full object-cover" />
              <span className="absolute bottom-2 left-2 rounded-full bg-forest-950/75 px-2.5 py-1 text-[8.5px] font-bold tracking-[0.2em] text-ivory uppercase backdrop-blur-sm">
                Before
              </span>
            </div>
            <div className="relative h-full overflow-hidden">
              <img src={item.after} alt="After treatment" className="h-full w-full object-cover" />
              <span className="absolute right-2 bottom-2 rounded-full bg-gold-500/90 px-2.5 py-1 text-[8.5px] font-bold tracking-[0.2em] text-forest-950 uppercase">
                After
              </span>
            </div>
          </div>
        ) : (
          <div className="relative h-full">
            <img
              src={view === "before" ? item.before : item.after}
              alt={view === "before" ? "Before treatment" : "After treatment"}
              className="h-full w-full object-cover"
            />
            <span
              className={cn(
                "absolute bottom-3 left-3 rounded-full px-3 py-1 text-[9px] font-bold tracking-[0.2em] uppercase backdrop-blur-sm",
                view === "after" ? "bg-gold-500/90 text-forest-950" : "bg-forest-950/75 text-ivory",
              )}
            >
              {view}
            </span>
          </div>
        )}

        {/* View toggle */}
        <div className="absolute top-2 left-1/2 z-10 flex -translate-x-1/2 gap-1 rounded-full border border-ivory/20 bg-forest-950/70 p-0.5 backdrop-blur-sm opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
          {(["split", "before", "after"] as const).map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setView(v)}
              className={cn(
                "rounded-full px-2.5 py-1 text-[8.5px] font-bold tracking-[0.16em] uppercase transition-colors",
                view === v ? "bg-gold-500 text-forest-950" : "text-ivory/80 hover:text-gold-300",
              )}
            >
              {v}
            </button>
          ))}
        </div>

        {/* Edit/delete */}
        <div className="absolute top-2 right-2 z-10 flex gap-1.5 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
          <button
            type="button"
            onClick={onEdit}
            title="Edit case"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-ivory/30 bg-forest-950/75 text-ivory backdrop-blur hover:border-gold-400 hover:text-gold-300"
          >
            <Pencil className="h-3.5 w-3.5" strokeWidth={1.8} />
          </button>
          <button
            type="button"
            onClick={() => setConfirm(true)}
            title="Remove case"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-ivory/30 bg-forest-950/75 text-ivory backdrop-blur hover:border-gold-400 hover:text-gold-300"
          >
            <Trash2 className="h-3.5 w-3.5" strokeWidth={1.8} />
          </button>
        </div>

        {confirm && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-4 bg-forest-950/88 p-5 text-center backdrop-blur-sm">
            <p className="text-sm font-medium text-ivory">Remove this case from the gallery?</p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={onDelete}
                className="rounded-full bg-gold-500 px-4 py-2 text-[10px] font-bold tracking-[0.16em] text-forest-950 uppercase"
              >
                Remove
              </button>
              <button
                type="button"
                onClick={() => setConfirm(false)}
                className="rounded-full border border-ivory/30 px-4 py-2 text-[10px] font-bold tracking-[0.16em] text-ivory uppercase"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Meta */}
      <div className="flex flex-1 flex-col p-4">
        <p className="text-[9.5px] font-bold tracking-[0.22em] text-gold-700 uppercase">{item.category}</p>
        {item.note ? (
          <p className="mt-1.5 text-[13px] leading-relaxed text-forest-950/70">{item.note}</p>
        ) : (
          <p className="mt-1.5 text-[12px] leading-relaxed text-forest-950/40 italic">Consented case</p>
        )}
      </div>
      <span className="absolute top-3 left-3 h-3.5 w-3.5 border-t border-l border-gold-500/60" />
      <span className="absolute right-3 bottom-16 h-3.5 w-3.5 border-r border-b border-gold-500/40" />
    </article>
  );
}
