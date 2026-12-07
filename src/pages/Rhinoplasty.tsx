import { ArrowDown, Check, ShieldCheck } from "lucide-react";
import { RHINOPLASTY_FOCUS, SURGEON } from "../data/site";
import { Reveal } from "../components/Reveal";
import { Accordion, ArrowLink, CTASection, Eyebrow, SectionHeading, WhatsAppCTA } from "../components/ui";

const PILLARS = [
  { n: "I", t: "Harmony", d: "A nose is never designed in isolation — it is planned against your whole face, profile and proportions." },
  { n: "II", t: "Function", d: "Breathing is assessed as carefully as appearance. Form and airway are corrected together where needed." },
  { n: "III", t: "Planning", d: "Structured consultation, photographic analysis and honest discussion of what surgery can — and cannot — achieve." },
  { n: "IV", t: "Aftercare", d: "Scheduled follow-up through recovery, with direct access for concerns during healing." },
];

const JOURNEY = [
  { n: "01", t: "Consultation", d: "A detailed discussion of your concerns — aesthetic and functional — with examination and nasal assessment.", tag: "Clinic · 30–45 min" },
  { n: "02", t: "Analysis & planning", d: "Photographic analysis and an individual surgical plan. Risks, alternatives and realistic expectations are discussed openly.", tag: "Personalised" },
  { n: "03", t: "Surgery", d: "Operative arrangements, hospital details and pre-operative instructions are provided at consultation and confirmation.", tag: "[Hospital details — to be added]" },
  { n: "04", t: "Recovery & follow-up", d: "Structured aftercare: splint removal, review visits and guidance through the months of refinement that follow.", tag: "Scheduled reviews" },
];

const FAQS = [
  {
    q: "Am I a candidate for rhinoplasty?",
    a: "Candidacy depends on your nasal anatomy, skin, breathing, general health and — most importantly — your expectations. This is assessed carefully at consultation; surgery is advised only when it is genuinely appropriate.",
  },
  {
    q: "Will my breathing be treated at the same time?",
    a: "Yes — where a deviated septum, valve weakness or turbinate enlargement contributes to obstruction, functional correction can be combined with aesthetic refinement (septorhinoplasty).",
  },
  {
    q: "Where is surgery performed?",
    a: "Operative and hospital arrangements are discussed during consultation and confirmed at booking. Verified facility details will be published on this page in due course.",
  },
  {
    q: "Can I see before-and-after photographs?",
    a: "Yes. Out of respect for patient privacy, photographs are shared only with written consent — a fuller set is reviewed together during your consultation.",
  },
  {
    q: "Do you see patients for revision rhinoplasty?",
    a: "Revision concerns are assessed on an individual basis. Please bring previous operative notes and reports to your consultation wherever possible.",
  },
  {
    q: "How do I book?",
    a: "WhatsApp 0333 686 6608 with your name, city of choice (Islamabad, Multan or Swabi) and a brief note about your concern. You will receive the next available appointment options.",
  },
];

export function Rhinoplasty() {
  return (
    <>
      {/* ---------- Brand hero ---------- */}
      <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-forest-950">
        <div className="absolute inset-0">
          <img src="/images/dream-nose.jpg" alt="Classical marble facial profile illustrating the Dream Nose rhinoplasty practice" className="img-treated h-full w-full object-cover object-[70%_center] opacity-55" />
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(96deg, rgba(4,23,15,0.97) 0%, rgba(4,23,15,0.9) 42%, rgba(4,23,15,0.45) 75%, rgba(4,23,15,0.6) 100%), linear-gradient(to top, rgba(4,23,15,1) 0%, transparent 36%)",
            }}
          />
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-x-5 top-24 bottom-6 hidden border border-gold-500/12 sm:inset-x-8 lg:block" />

        <div className="relative mx-auto w-full max-w-7xl px-5 pt-40 pb-24 sm:px-8 sm:pb-28">
          <Reveal>
            <Eyebrow dark>{SURGEON.brandLine}</Eyebrow>
          </Reveal>
          <Reveal delay={110}>
            <h1 className="mt-7 font-display text-[16vw] leading-[0.95] font-light tracking-tight text-ivory sm:text-8xl lg:text-[120px]">
              <span className="text-gold-gradient italic">Dream</span> Nose
            </h1>
          </Reveal>
          <Reveal delay={220}>
            <p className="mt-7 max-w-xl font-display text-xl font-light text-forest-100/90 italic sm:text-2xl">
              Rhinoplasty where facial aesthetics and clear breathing are planned as one.
            </p>
          </Reveal>
          <Reveal delay={320}>
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-forest-100/70 sm:text-base">
              A dedicated rhinoplasty practice within the ENT &amp; Head and Neck surgery of Prof Dr Saeed Ullah —
              fellowship-trained, function-first, and honest about outcomes.
            </p>
          </Reveal>
          <Reveal delay={420}>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <WhatsAppCTA label="Book a consultation" message="Assalam-o-Alaikum, I would like to book a Dream Nose rhinoplasty consultation with Prof Dr Saeed Ullah." />
              <ArrowLink to="/gallery" dark>
                Before &amp; after gallery
              </ArrowLink>
            </div>
          </Reveal>
        </div>

        <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex">
          <span className="text-[9px] font-bold tracking-[0.34em] text-forest-100/45 uppercase">Scroll</span>
          <ArrowDown className="animate-floaty h-4 w-4 text-gold-400" strokeWidth={1.5} />
        </div>
      </section>

      {/* ---------- Pillars ---------- */}
      <section className="bg-forest-950 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-px overflow-hidden rounded-[6px] border border-ivory/10 bg-ivory/10 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((p, i) => (
              <Reveal key={p.n} delay={i * 90} className="bg-forest-950">
                <div className="flex h-full flex-col gap-4 p-8 transition-colors duration-500 hover:bg-forest-900">
                  <span className="font-display text-3xl font-light text-gold-gradient italic">{p.n}</span>
                  <h3 className="font-display text-2xl font-light tracking-tight text-ivory">{p.t}</h3>
                  <p className="text-sm leading-relaxed text-forest-100/60">{p.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- What it addresses ---------- */}
      <section className="bg-ivory py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
            <div>
              <SectionHeading
                eyebrow="Concerns Addressed"
                title={
                  <>
                    What rhinoplasty <span className="text-gold-gradient italic">can address</span>
                  </>
                }
                lede="Every plan is individual. These are the concerns most commonly assessed in the Dream Nose practice."
              />
              <Reveal delay={220}>
                <div className="mt-8 flex items-start gap-4 rounded-[4px] border border-gold-600/30 bg-ivory-deep p-6">
                  <ShieldCheck className="mt-0.5 h-5 w-5 flex-none text-gold-700" strokeWidth={1.5} />
                  <p className="text-[13px] leading-relaxed text-forest-950/65">
                    No surgical outcome can be guaranteed. Suitability, risks and realistic expectations are discussed
                    in detail before any operation is scheduled.
                  </p>
                </div>
              </Reveal>
            </div>
            <div className="grid content-start gap-px overflow-hidden rounded-[6px] border border-forest-950/10 bg-forest-950/10 sm:grid-cols-2">
              {RHINOPLASTY_FOCUS.map((f, i) => (
                <Reveal key={f} delay={i * 70} className="bg-white">
                  <div className="group flex h-full items-center gap-4 p-6 transition-colors duration-500 hover:bg-forest-950">
                    <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full border border-gold-600/35 text-gold-700 transition-colors duration-500 group-hover:border-gold-400/60 group-hover:text-gold-300">
                      <Check className="h-4 w-4" strokeWidth={2} />
                    </span>
                    <p className="text-sm font-semibold text-forest-950 transition-colors duration-500 group-hover:text-ivory">{f}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Journey ---------- */}
      <section className="relative overflow-hidden bg-forest-950 py-24 sm:py-32">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(50% 70% at 12% 10%, rgba(198,166,100,0.12) 0%, transparent 55%), radial-gradient(45% 65% at 92% 90%, rgba(33,111,78,0.35) 0%, transparent 60%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            dark
            eyebrow="The Journey"
            title={
              <>
                From first message to <span className="text-gold-gradient italic">final refinement</span>
              </>
            }
          />
          <div className="mt-16 space-y-0">
            {JOURNEY.map((j, i) => (
              <Reveal key={j.n} delay={i * 80}>
                <div className="group grid gap-4 border-t border-ivory/10 py-9 transition-colors duration-500 last:border-b hover:bg-ivory/[0.02] sm:grid-cols-[90px_minmax(0,1fr)_minmax(0,2fr)] sm:items-baseline sm:gap-8 sm:px-4">
                  <span className="font-display text-4xl font-light text-gold-gradient italic sm:text-5xl">{j.n}</span>
                  <div>
                    <h3 className="font-display text-2xl font-light tracking-tight text-ivory sm:text-3xl">{j.t}</h3>
                    <p className="mt-2 text-[10px] font-bold tracking-[0.24em] text-gold-400/80 uppercase">{j.tag}</p>
                  </div>
                  <p className="max-w-xl text-sm leading-relaxed text-forest-100/65">{j.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="bg-ivory py-24 sm:py-32">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <SectionHeading
            align="center"
            eyebrow="Questions"
            title={
              <>
                Rhinoplasty, <span className="text-gold-gradient italic">answered honestly</span>
              </>
            }
          />
          <Reveal delay={200}>
            <div className="mt-12">
              <Accordion items={FAQS} />
            </div>
          </Reveal>
          <Reveal delay={260}>
            <div className="mt-12 flex flex-col items-center gap-5 text-center">
              <p className="max-w-lg text-sm leading-relaxed text-forest-950/60">
                Still unsure? A consultation is a conversation, not a commitment. Send a message and take it one step
                at a time.
              </p>
              <WhatsAppCTA label="Message Dream Nose" message="Assalam-o-Alaikum, I have a question about rhinoplasty (Dream Nose) with Prof Dr Saeed Ullah." />
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection title="Your consultation is the first step" lede="Discuss your nose — its shape, your breathing, your goals — in a private, unhurried consultation in Islamabad, Multan or Swabi." />
    </>
  );
}
