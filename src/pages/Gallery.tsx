import { useEffect, useMemo, useState } from "react";
import { Camera, CirclePlus, HardDrive, Lock, ShieldCheck } from "lucide-react";
import { CaseCard } from "../components/CaseCard";
import { CaseEditor } from "../components/GalleryCaseEditor";
import { Reveal } from "../components/Reveal";
import { CTASection, PageHero, SectionHeading, WhatsAppCTA } from "../components/ui";
import {
  deleteCase,
  getAllCases,
  GALLERY_CATEGORIES,
  type GalleryCase,
  type GalleryCategory,
} from "../lib/galleryStore";
import { cn } from "../utils/cn";

type Filter = "All" | GalleryCategory;
const FILTERS: Filter[] = ["All", ...GALLERY_CATEGORIES];

export function Gallery() {
  const [cases, setCases] = useState<GalleryCase[]>([]);
  const [filter, setFilter] = useState<Filter>("All");
  const [loaded, setLoaded] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [editing, setEditing] = useState<GalleryCase | "new" | null>(null);

  useEffect(() => {
    let active = true;
    getAllCases()
      .then((items) => {
        if (active) {
          setCases(items);
          setLoaded(true);
        }
      })
      .catch((e) => {
        if (active) {
          const msg = e instanceof Error ? e.message : "";
          setLoadError(msg || "Gallery storage is not available in this browser.");
          setLoaded(true);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const visible = useMemo(
    () => (filter === "All" ? cases : cases.filter((c) => c.category === filter)),
    [cases, filter],
  );

  const onSaved = (item: GalleryCase) => {
    setCases((prev) => {
      const idx = prev.findIndex((c) => c.id === item.id);
      if (idx === -1) return [item, ...prev];
      const next = [...prev];
      next[idx] = item;
      return next.sort((a, b) => b.createdAt - a.createdAt);
    });
    setEditing(null);
  };

  const onDelete = async (id: string) => {
    try {
      await deleteCase(id);
    } catch {
      /* ignore */
    }
    setCases((prev) => prev.filter((c) => c.id !== id));
    setEditing((cur) => (cur && cur !== "new" && cur.id === id ? null : cur));
  };

  return (
    <>
      <PageHero
        eyebrow="Before & After Gallery"
        title={
          <>
            Results, shared <span className="text-gold-gradient italic">with consent</span>
          </>
        }
        lede="A private, consent-first collection of before-and-after cases. Add your own photographs below — saved in this browser — or have them added permanently to the website."
      />

      {/* ---------- Privacy principles ---------- */}
      <section className="bg-ivory py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: <Lock className="h-5 w-5" strokeWidth={1.5} />,
                t: "Consent first",
                d: "Only add photographs for which the patient has given explicit written consent. Privacy is absolute.",
              },
              {
                icon: <Camera className="h-5 w-5" strokeWidth={1.5} />,
                t: "Standardised views",
                d: "Use consistent angles and lighting — front, profile and base views — for honest, comparable documentation.",
              },
              {
                icon: <ShieldCheck className="h-5 w-5" strokeWidth={1.5} />,
                t: "No digital alteration",
                d: "Do not retouch or filter clinical photographs. Keep images anonymous — no names or identifying marks.",
              },
            ].map((c, i) => (
              <Reveal key={c.t} delay={i * 90}>
                <div className="h-full rounded-[6px] border border-forest-950/10 bg-white p-8">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold-600/35 text-gold-700">
                    {c.icon}
                  </span>
                  <h3 className="mt-5 font-display text-xl font-light tracking-tight text-forest-950">{c.t}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-forest-950/60">{c.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Collection ---------- */}
      <section className="bg-ivory-deep py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="The Collection"
              title={
                <>
                  Your <span className="text-gold-gradient italic">case gallery</span>
                </>
              }
              lede="Insert consented before-and-after photographs from your device. Each case is stored in this browser so you can build and review the collection here."
            />
            <Reveal delay={150}>
              <button
                type="button"
                onClick={() => {
                  setEditing("new");
                  requestAnimationFrame(() => {
                    document.getElementById("gallery-editor")?.scrollIntoView({ behavior: "smooth", block: "start" });
                  });
                }}
                className="inline-flex flex-none items-center justify-center gap-3 rounded-full bg-gold-500 px-7 py-3.5 text-[11px] font-bold tracking-[0.18em] text-forest-950 uppercase transition-all duration-300 hover:bg-gold-400 hover:shadow-[0_18px_40px_-14px_rgba(198,166,100,0.6)]"
              >
                <CirclePlus className="h-4 w-4" strokeWidth={2} />
                Add a case
              </button>
            </Reveal>
          </div>

          {/* Editor */}
          {editing && (
            <div id="gallery-editor" className="mt-12 scroll-mt-28">
              <CaseEditor
                initial={editing === "new" ? null : editing}
                onSaved={(item) => {
                  onSaved(item);
                  setTimeout(() => {
                    document.getElementById("gallery-grid")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
                  }, 80);
                }}
                onCancel={() => setEditing(null)}
              />
            </div>
          )}

          {/* Storage note */}
          <Reveal delay={80}>
            <div className="mt-10 flex items-start gap-4 rounded-[4px] border border-forest-950/10 bg-white px-5 py-4">
              <HardDrive className="mt-0.5 h-4 w-4 flex-none text-gold-700" strokeWidth={1.6} />
              <p className="text-[12.5px] leading-relaxed text-forest-950/60">
                <span className="font-semibold text-forest-950">Saved in this browser.</span> Cases you add here stay on this
                device and are not uploaded anywhere. To publish them on the live website for all visitors, add the image
                files to <code className="rounded bg-forest-950/5 px-1.5 py-0.5 text-forest-900">public/images/gallery/</code> in
                the project and include them in the site build.
              </p>
            </div>
          </Reveal>

          {loadError && (
            <div className="mt-4 rounded-[4px] border border-gold-600/35 bg-gold-100/40 px-5 py-4 text-[12.5px] leading-relaxed text-forest-950/75">
              <span className="font-semibold text-forest-950">Browser storage unavailable:</span> {loadError} Cases may not
              save or reload in this view — try opening the site in a regular browser window.
            </div>
          )}

          {/* Filters */}
          <Reveal delay={120}>
            <div className="mt-8 flex flex-wrap gap-2.5">
              {FILTERS.map((c) => (
                <button
                  key={c}
                  onClick={() => setFilter(c)}
                  className={cn(
                    "rounded-full border px-5 py-2 text-[11px] font-bold tracking-[0.18em] uppercase transition-all duration-300",
                    filter === c
                      ? "border-forest-950 bg-forest-950 text-gold-300"
                      : "border-forest-950/20 text-forest-950/60 hover:border-gold-600 hover:text-gold-700",
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
          </Reveal>

          {/* Grid */}
          <div id="gallery-grid" className="mt-10 grid scroll-mt-28 grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
            {/* Add tile */}
            {filter === "All" && (
              <Reveal>
                <button
                  type="button"
                  onClick={() => {
                    setEditing("new");
                    setTimeout(() => {
                      document.getElementById("gallery-editor")?.scrollIntoView({ behavior: "smooth", block: "start" });
                    }, 40);
                  }}
                  className="group flex aspect-[3/4] h-full min-h-[320px] w-full flex-col items-center justify-center gap-4 rounded-[4px] border border-dashed border-gold-600/45 bg-ivory p-8 text-center transition-all duration-300 hover:border-gold-500 hover:bg-white hover:shadow-[var(--shadow-card)]"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold-600/40 text-gold-700 transition-colors group-hover:bg-forest-950 group-hover:text-gold-300">
                    <CirclePlus className="h-6 w-6" strokeWidth={1.5} />
                  </span>
                  <span>
                    <span className="block text-[11px] font-bold tracking-[0.28em] text-forest-900 uppercase">Add a case</span>
                    <span className="mt-2 block font-display text-lg text-forest-900/70 italic">Before &amp; After</span>
                  </span>
                  <span className="max-w-[200px] text-[11px] leading-relaxed text-forest-950/45">
                    Insert photographs from your gallery — with written patient consent
                  </span>
                </button>
              </Reveal>
            )}

            {loaded &&
              visible.map((item, i) => (
                <Reveal key={item.id} delay={(i % 4) * 60}>
                  <CaseCard
                    item={item}
                    onEdit={() => {
                      setEditing(item);
                      setTimeout(() => {
                        document.getElementById("gallery-editor")?.scrollIntoView({ behavior: "smooth", block: "start" });
                      }, 40);
                    }}
                    onDelete={() => onDelete(item.id)}
                  />
                </Reveal>
              ))}
          </div>

          {loaded && cases.length === 0 && !editing && filter !== "All" && (
            <div className="mt-6 rounded-[6px] border border-forest-950/10 bg-white p-10 text-center sm:p-14">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold-600/35 text-gold-700">
                <Camera className="h-6 w-6" strokeWidth={1.4} />
              </span>
              <h3 className="mt-6 font-display text-2xl font-light tracking-tight text-forest-950">No cases yet</h3>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-forest-950/55">
                Tap <span className="font-semibold text-forest-900">Add a case</span> to insert before-and-after photographs
                from your gallery. Only add images shared with the patient’s written consent.
              </p>
            </div>
          )}

          {loaded && cases.length > 0 && visible.length === 0 && filter !== "All" && (
            <p className="mt-10 text-center text-sm text-forest-950/50 italic">No cases in this category yet.</p>
          )}

          <Reveal delay={150}>
            <div className="mt-14 flex flex-col items-center justify-between gap-6 rounded-[6px] border border-gold-600/30 bg-white p-8 sm:flex-row sm:p-10">
              <div className="max-w-xl text-center sm:text-left">
                <h3 className="font-display text-2xl font-light tracking-tight text-forest-950">
                  Prefer to review cases privately?
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-forest-950/60">
                  A complete, consented set of before-and-after photographs — matched to concerns like yours — can be
                  reviewed together during your rhinoplasty consultation.
                </p>
              </div>
              <WhatsAppCTA
                label="Book to view in clinic"
                message="Assalam-o-Alaikum, I would like to book a consultation with Prof Dr Saeed Ullah and review rhinoplasty before-and-after photographs."
              />
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
