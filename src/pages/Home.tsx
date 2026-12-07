import { ArrowDown, BadgeCheck, GraduationCap, MapPin, Sparkles, Stethoscope } from "lucide-react";
import { ENT_SERVICES, LOCATIONS, SURGEON } from "../data/site";

const ASSET_BASE = import.meta.env.BASE_URL;
import { Link } from "../lib/router";
import { Reveal } from "../components/Reveal";
import {
  ArrowLink,
  CTASection,
  Eyebrow,
  Icon,
  Marquee,
  PortraitFrame,
  SectionHeading,
  WhatsAppCTA,
} from "../components/ui";

export function Home() {
  return (
    <>
      {/* ---------------- HERO ---------------- */}
      <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-forest-950">
        <div className="absolute inset-0">
          <img
            src={`${ASSET_BASE}images/hero-theatre.jpg`}
            alt="ENT surgeon working in a modern operating theatre"
            className="img-treated h-full w-full object-cover opacity-70"
          />
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(100deg, rgba(4,23,15,0.97) 0%, rgba(4,23,15,0.88) 38%, rgba(4,23,15,0.45) 68%, rgba(4,23,15,0.55) 100%), linear-gradient(to top, rgba(4,23,15,1) 0%, transparent 34%)",
            }}
          />
        </div>

        {/* Gold frame line */}
        <div aria-hidden className="pointer-events-none absolute inset-x-5 top-24 bottom-6 hidden border border-gold-500/12 sm:inset-x-8 lg:block" />

        <div className="relative mx-auto w-full max-w-7xl px-5 pt-40 pb-24 sm:px-8 sm:pb-28">
          <Reveal>
            <Eyebrow dark>ENT · Head &amp; Neck Surgery · Rhinoplasty — Pakistan</Eyebrow>
          </Reveal>

          <Reveal delay={110}>
            <h1 className="mt-7 font-display text-[13.5vw] leading-[0.98] font-light tracking-tight text-ivory sm:text-7xl lg:text-[92px]">
              Prof Dr <span className="text-gold-gradient italic">Saeed Ullah</span>
            </h1>
          </Reveal>

          <Reveal delay={210}>
            <p className="mt-6 max-w-xl font-display text-xl font-light text-forest-100/90 italic sm:text-2xl">
              ENT, Head &amp; Neck Surgeon — Rhinoplasty Specialist
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              {SURGEON.qualifications.map((q) => (
                <span
                  key={q}
                  className="rounded-full border border-gold-500/35 bg-forest-950/40 px-4 py-1.5 text-[10.5px] font-bold tracking-[0.22em] text-gold-200 uppercase backdrop-blur-sm"
                >
                  {q}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={390}>
            <p className="mt-8 max-w-xl text-[15px] leading-relaxed text-forest-100/70 sm:text-base">
              A comprehensive ENT &amp; Head and Neck surgical practice — and home of{" "}
              <span className="text-gold-300 italic">Dream Nose</span>, a dedicated rhinoplasty brand. Consulting in
              Islamabad, Multan and Swabi.
            </p>
          </Reveal>

          <Reveal delay={480}>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <WhatsAppCTA />
              <ArrowLink to="/rhinoplasty" dark>
                Explore Dream Nose
              </ArrowLink>
            </div>
          </Reveal>

        </div>

        <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex">
          <span className="text-[9px] font-bold tracking-[0.34em] text-forest-100/45 uppercase">Scroll</span>
          <ArrowDown className="animate-floaty h-4 w-4 text-gold-400" strokeWidth={1.5} />
        </div>
      </section>

      {/* ---------------- MARQUEE ---------------- */}
      <Marquee
        items={[
          "Islamabad",
          "Multan",
          "Swabi",
          "FCPS ENT & Head and Neck Surgery",
          "Dream Nose — Rhinoplasty by Dr Saeed",
          "MBBS · FCPS · MHPE",
        ]}
      />

      {/* ---------------- PILLARS ---------------- */}
      <section className="bg-ivory py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Credentials & Focus"
            title={
              <>
                Surgical depth, <span className="text-gold-gradient italic">academic discipline</span>
              </>
            }
            lede="A practice built on specialist fellowship training, extensive operative experience and a commitment to postgraduate medical education."
          />
          <div className="mt-16 grid gap-px overflow-hidden rounded-[4px] border border-forest-950/10 bg-forest-950/10 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: <BadgeCheck className="h-6 w-6" strokeWidth={1.4} />,
                title: "FCPS — ENT & Head and Neck Surgery",
                text: "Fellowship of the College of Physicians & Surgeons Pakistan in otorhinolaryngology and head & neck surgery.",
              },
              {
                icon: <Stethoscope className="h-6 w-6" strokeWidth={1.4} />,
                title: "Extensive clinical experience",
                text: "Years of dedicated outpatient, emergency and operative practice across the full breadth of ENT and head & neck conditions.",
              },
              {
                icon: <GraduationCap className="h-6 w-6" strokeWidth={1.4} />,
                title: "Postgraduate teaching — MHPE",
                text: "A Master of Health Professions Education underpins an active role in teaching and training ENT residents.",
              },
              {
                icon: <Sparkles className="h-6 w-6" strokeWidth={1.4} />,
                title: "Rhinoplasty expertise",
                text: "A specialist focus on aesthetic and functional nasal surgery through the dedicated Dream Nose practice.",
              },
            ].map((p, i) => (
              <Reveal key={p.title} delay={i * 90} className="bg-ivory">
                <div className="group flex h-full flex-col gap-5 p-8 transition-colors duration-500 hover:bg-forest-950">
                  <span className="text-gold-600 transition-colors duration-500 group-hover:text-gold-400">{p.icon}</span>
                  <h3 className="font-display text-xl leading-snug font-light tracking-tight text-forest-950 transition-colors duration-500 group-hover:text-ivory">
                    {p.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-forest-950/60 transition-colors duration-500 group-hover:text-forest-100/65">
                    {p.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- ABOUT PREVIEW ---------------- */}
      <section className="relative overflow-hidden bg-ivory-deep py-24 sm:py-32">
        <div
          aria-hidden
          className="pointer-events-none absolute top-0 right-0 font-display text-[20vw] leading-none font-light text-forest-950/[0.035] italic select-none"
        >
          Prof
        </div>
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
            <Reveal>
              <div className="relative mx-auto max-w-sm lg:max-w-none">
                <div aria-hidden className="absolute -top-5 -left-5 h-full w-full rounded-[4px] border border-gold-600/35" />
                <PortraitFrame />
                <div className="absolute -bottom-6 left-1/2 w-max -translate-x-1/2 rounded-full border border-gold-600/30 bg-ivory px-6 py-2.5 shadow-[var(--shadow-card)]">
                  <p className="text-[10px] font-bold tracking-[0.26em] text-forest-900 uppercase">MBBS · FCPS · MHPE</p>
                </div>
              </div>
            </Reveal>
            <div>
              <SectionHeading
                eyebrow="About the Surgeon"
                title={
                  <>
                    Measured hands, <span className="text-gold-gradient italic">an educator's mind</span>
                  </>
                }
              />
              <Reveal delay={200}>
                <div className="mt-6 space-y-5 text-[15px] leading-relaxed text-forest-950/70 sm:text-base">
                  <p>
                    Prof Dr Saeed Ullah is an ENT, Head and Neck Surgeon and Rhinoplasty Specialist practising in
                    Pakistan, with clinics in Islamabad, Multan and Swabi. His qualifications — MBBS, FCPS in ENT &amp;
                    Head and Neck Surgery, and MHPE — reflect a career anchored equally in surgery, scholarship and
                    teaching.
                  </p>
                  <p>
                    Alongside a comprehensive ENT practice, he leads{" "}
                    <span className="font-semibold text-forest-900">Dream Nose — Rhinoplasty by Dr Saeed</span>, a
                    dedicated service for nasal refinement where facial aesthetics and clear breathing are planned
                    together.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={300}>
                <ul className="mt-8 space-y-3.5">
                  {[
                    "FCPS — ENT & Head and Neck Surgery",
                    "Postgraduate teacher & examiner (MHPE)",
                    "Comprehensive ear, nose, throat & neck surgery",
                    "Specialist rhinoplasty practice — Dream Nose",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3.5 text-sm font-medium text-forest-900">
                      <span className="diamond mt-1.5 bg-gold-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={380}>
                <div className="mt-10">
                  <ArrowLink to="/about">Full profile &amp; qualifications</ArrowLink>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- DUAL PRACTICE ---------------- */}
      <section className="relative bg-forest-950 py-24 sm:py-32">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(50% 60% at 90% 0%, rgba(198,166,100,0.10) 0%, transparent 60%), radial-gradient(45% 60% at 0% 100%, rgba(33,111,78,0.3) 0%, transparent 60%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            dark
            eyebrow="One Surgeon — Two Practices"
            title={
              <>
                Complete ENT care &amp; <span className="text-gold-gradient italic">the art of the nose</span>
              </>
            }
            lede="From complex head and neck surgery to refined rhinoplasty, both practices share one philosophy: careful assessment, honest counsel and meticulous technique."
          />
          <div className="mt-16 grid gap-6 lg:grid-cols-2">
            {/* ENT card */}
            <Reveal>
              <Link
                to="/ent-services"
                className="group relative block overflow-hidden rounded-[6px] border border-ivory/10"
              >
                <div className="relative aspect-[16/11] overflow-hidden">
                  <img
                    src={`${ASSET_BASE}images/ent-still.jpg`}
                    alt="Precision ENT surgical instruments"
                    className="img-treated h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/35 to-forest-950/10" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-8 sm:p-10">
                  <Eyebrow dark>The ENT Practice</Eyebrow>
                  <h3 className="mt-4 font-display text-3xl font-light tracking-tight text-ivory sm:text-4xl">
                    ENT &amp; Head and Neck Surgery
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-forest-100/70">
                    Medical and surgical care for ear, nose, throat and head &amp; neck — from hearing loss and sinus
                    disease to thyroid and neck surgery.
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2.5 text-[12px] font-bold tracking-[0.2em] text-gold-300 uppercase">
                    View ENT services
                    <span className="h-px w-8 bg-gold-400 transition-all duration-500 group-hover:w-14" />
                  </span>
                </div>
              </Link>
            </Reveal>
            {/* Dream Nose card */}
            <Reveal delay={120}>
              <Link
                to="/rhinoplasty"
                className="group relative block overflow-hidden rounded-[6px] border border-gold-500/30"
              >
                <div className="relative aspect-[16/11] overflow-hidden">
                  <img
                    src={`${ASSET_BASE}images/dream-nose.jpg`}
                    alt="Classical marble profile — Dream Nose rhinoplasty"
                    className="img-treated h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/30 to-forest-950/5" />
                  <span className="absolute top-5 right-5 rounded-full border border-gold-400/50 bg-forest-950/50 px-4 py-1.5 text-[9.5px] font-bold tracking-[0.26em] text-gold-200 uppercase backdrop-blur-sm">
                    Signature brand
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-8 sm:p-10">
                  <Eyebrow dark>{SURGEON.brandLine}</Eyebrow>
                  <h3 className="mt-4 font-display text-3xl font-light tracking-tight text-ivory italic sm:text-4xl">
                    {SURGEON.brand}
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-forest-100/70">
                    A dedicated rhinoplasty practice — aesthetic refinement and functional breathing surgery, planned
                    around facial harmony.
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2.5 text-[12px] font-bold tracking-[0.2em] text-gold-300 uppercase">
                    Discover Dream Nose
                    <span className="h-px w-8 bg-gold-400 transition-all duration-500 group-hover:w-14" />
                  </span>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------------- ENT SERVICES PREVIEW ---------------- */}
      <section className="bg-ivory py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="ENT Services"
              title={
                <>
                  The full breadth of <span className="text-gold-gradient italic">ear, nose &amp; throat</span>
                </>
              }
            />
            <Reveal delay={150}>
              <ArrowLink to="/ent-services" className="flex-none">
                All ENT services
              </ArrowLink>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ENT_SERVICES.map((s, i) => (
              <Reveal key={s.title} delay={i * 70}>
                <Link
                  to={s.title.includes("Rhinoplasty") ? "/rhinoplasty" : "/ent-services"}
                  className="group relative block h-full overflow-hidden rounded-[6px] border border-forest-950/10 bg-white p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-gold-600/40 hover:shadow-[var(--shadow-card)]"
                >
                  <div className="flex items-start justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold-600/35 text-gold-700 transition-all duration-500 group-hover:bg-forest-950 group-hover:text-gold-300">
                      <Icon name={s.icon} className="h-5 w-5" />
                    </span>
                    <span className="text-[10px] font-bold tracking-[0.24em] text-forest-950/35 uppercase">{s.tagline}</span>
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-light tracking-tight text-forest-950">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-forest-950/60">
                    {s.items.slice(0, 3).join(" · ")}
                    {" · "}…
                  </p>
                  <span aria-hidden className="absolute right-0 bottom-0 h-10 w-10 border-r border-b border-gold-600/0 transition-colors duration-500 group-hover:border-gold-600/50" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- DREAM NOSE FEATURE ---------------- */}
      <section className="relative overflow-hidden bg-forest-950 py-24 sm:py-32">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(55% 75% at 15% 20%, rgba(198,166,100,0.12) 0%, transparent 55%), radial-gradient(40% 60% at 95% 90%, rgba(33,111,78,0.35) 0%, transparent 60%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <div>
              <Reveal>
                <Eyebrow dark>{SURGEON.brandLine}</Eyebrow>
              </Reveal>
              <Reveal delay={100}>
                <h2 className="mt-6 font-display text-5xl leading-[1.02] font-light tracking-tight text-ivory sm:text-6xl">
                  <span className="text-gold-gradient italic">Dream Nose</span>
                  <span className="mt-3 block text-2xl font-light text-forest-100/80 not-italic sm:text-3xl">
                    Rhinoplasty, refined to a discipline
                  </span>
                </h2>
              </Reveal>
              <Reveal delay={200}>
                <p className="mt-7 max-w-lg text-[15px] leading-relaxed text-forest-100/70 sm:text-base">
                  The nose sits at the centre of the face — and at the centre of breathing. Dream Nose brings
                  fellowship-trained ENT judgement to aesthetic nasal surgery, so refinement never comes at the cost of
                  function.
                </p>
              </Reveal>
              <Reveal delay={300}>
                <ul className="mt-9 grid gap-4 sm:grid-cols-2">
                  {[
                    "Aesthetic refinement guided by facial proportion",
                    "Functional correction for clear breathing",
                    "Structured consultation & surgical planning",
                    "Dedicated postoperative follow-up",
                  ].map((b) => (
                    <li key={b} className="flex items-start gap-3 text-sm leading-relaxed text-forest-100/80">
                      <span className="diamond mt-1.5 bg-gold-400" />
                      {b}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={400}>
                <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                  <WhatsAppCTA label="Book a rhinoplasty consult" message="Assalam-o-Alaikum, I would like to book a Dream Nose rhinoplasty consultation with Prof Dr Saeed Ullah." />
                  <ArrowLink to="/gallery" dark>
                    Before &amp; after gallery
                  </ArrowLink>
                </div>
              </Reveal>
            </div>
            <Reveal delay={150}>
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div aria-hidden className="absolute -top-5 -right-5 h-full w-full rounded-[4px] border border-gold-500/30" />
                <div className="relative overflow-hidden rounded-[4px]">
                  <img src={`${ASSET_BASE}images/dream-nose.jpg`} alt="Classical marble profile sculpture" className="img-treated aspect-[4/5] w-full object-cover" />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-forest-950/70 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6">
                    <p className="font-display text-xl text-ivory italic">Dream Nose</p>
                    <p className="mt-1 text-[10px] font-bold tracking-[0.28em] text-gold-300 uppercase">{SURGEON.brandLine}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------------- CLINIC INTERLUDE ---------------- */}
      <section className="relative overflow-hidden">
        <div className="relative h-[62vh] min-h-[420px]">
          <img src={`${ASSET_BASE}images/clinic.jpg`} alt="Clinic consultation room" className="img-treated h-full w-full object-cover" />
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, rgba(4,23,15,1) 0%, rgba(4,23,15,0.35) 30%, rgba(4,23,15,0.35) 70%, rgba(250,248,241,0) 100%), linear-gradient(100deg, rgba(4,23,15,0.65) 0%, rgba(4,23,15,0.15) 60%)",
            }}
          />
          <div className="relative mx-auto flex h-full max-w-7xl items-end px-5 pb-16 sm:px-8">
            <Reveal>
              <div className="max-w-2xl">
                <Eyebrow dark>The Consultation Room</Eyebrow>
                <p className="mt-5 font-display text-3xl leading-snug font-light tracking-tight text-ivory italic sm:text-4xl">
                  "Every patient deserves time — to be heard, examined properly, and advised honestly."
                </p>
                <p className="mt-4 text-[11px] font-bold tracking-[0.28em] text-gold-300 uppercase">— {SURGEON.name}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------------- LOCATIONS STRIP ---------------- */}
      <section className="bg-ivory py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Consultations"
            title={
              <>
                Three cities, <span className="text-gold-gradient italic">one standard of care</span>
              </>
            }
            lede="Appointments are scheduled in advance for every clinic — please book before travelling. Full addresses and clinic timings are being added."
            align="center"
          />
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {LOCATIONS.map((l, i) => (
              <Reveal key={l.city} delay={i * 100}>
                <div className="group relative h-full overflow-hidden rounded-[6px] border border-forest-950/10 bg-white p-9 text-center transition-all duration-500 hover:-translate-y-1.5 hover:border-gold-600/40 hover:shadow-[var(--shadow-card)]">
                  <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-gold-600/35 text-gold-700">
                    <MapPin className="h-5 w-5" strokeWidth={1.5} />
                  </span>
                  <h3 className="mt-5 font-display text-3xl font-light tracking-tight text-forest-950">{l.city}</h3>
                  <p className="mt-3 text-[12px] font-semibold text-forest-900/70">{l.clinic}</p>
                  <p className="mt-1.5 text-[12px] text-forest-950/45 italic">{l.address}</p>
                  <div className="mx-auto mt-6 h-px w-10 bg-gold-500/60" />
                  <p className="mt-4 text-[11px] tracking-[0.18em] text-forest-950/45 uppercase">{l.timings}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={200}>
            <div className="mt-10 text-center">
              <ArrowLink to="/locations">Clinic details &amp; directions</ArrowLink>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
