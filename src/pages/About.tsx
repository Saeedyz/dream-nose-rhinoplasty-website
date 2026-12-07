import { Award, BadgeCheck, BookOpenText, GraduationCap, Microscope, Quote, Sparkles, Stethoscope } from "lucide-react";
import { SURGEON } from "../data/site";
import { Reveal } from "../components/Reveal";
import { ArrowLink, CTASection, PageHero, PortraitFrame, SectionHeading } from "../components/ui";

const QUALIFICATIONS = [
  {
    icon: <GraduationCap className="h-6 w-6" strokeWidth={1.4} />,
    abbr: "MBBS",
    title: "Bachelor of Medicine, Bachelor of Surgery",
    note: "The primary medical qualification — the foundation of clinical practice.",
    detail: "Khyber Medical College, Peshawar · 1992",
  },
  {
    icon: <BadgeCheck className="h-6 w-6" strokeWidth={1.4} />,
    abbr: "FCPS",
    title: "ENT & Head and Neck Surgery",
    note: "Fellowship of the College of Physicians & Surgeons Pakistan — the specialist qualification in otorhinolaryngology and head & neck surgery.",
    detail: "Specialist fellowship qualification",
  },
  {
    icon: <BookOpenText className="h-6 w-6" strokeWidth={1.4} />,
    abbr: "MHPE",
    title: "Master of Health Professions Education",
    note: "Advanced postgraduate qualification in medical education — curriculum, assessment and the training of future specialists.",
    detail: "Khyber Medical University · 2017",
  },
];

const FOCUS = [
  {
    icon: <Stethoscope className="h-5 w-5" strokeWidth={1.5} />,
    title: "Comprehensive ENT",
    text: "Diagnosis and treatment of ear, nose and throat conditions in adults and children.",
  },
  {
    icon: <Microscope className="h-5 w-5" strokeWidth={1.5} />,
    title: "Head & Neck Surgery",
    text: "Surgical management of thyroid, salivary gland and neck conditions, with structured cancer evaluation.",
  },
  {
    icon: <Sparkles className="h-5 w-5" strokeWidth={1.5} />,
    title: "Rhinoplasty",
    text: "Aesthetic and functional nasal surgery through the dedicated Dream Nose practice.",
  },
  {
    icon: <GraduationCap className="h-5 w-5" strokeWidth={1.5} />,
    title: "Medical Education",
    text: "Postgraduate teaching and training, grounded in a master's qualification in health professions education.",
  },
];

export function About() {
  return (
    <>
      <PageHero
        eyebrow="About the Surgeon"
        title={
          <>
            Prof Dr <span className="text-gold-gradient italic">Saeed Ullah</span>
          </>
        }
        lede="Over 30 years of experience in ENT and Head & Neck Surgery, with specialist expertise in rhinoplasty. MBBS, FCPS (ENT & Head and Neck Surgery), MHPE. Consulting in Islamabad, Multan and Swabi."
      />

      {/* ---------- Biography ---------- */}
      <section className="bg-ivory py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
            <Reveal>
              <div className="relative mx-auto max-w-sm lg:sticky lg:top-32 lg:max-w-none">
                <div aria-hidden className="absolute -top-5 -left-5 h-full w-full rounded-[4px] border border-gold-600/35" />
                <PortraitFrame />
                <div className="absolute -bottom-6 left-1/2 w-max -translate-x-1/2 rounded-full border border-gold-600/30 bg-ivory px-6 py-2.5 shadow-[var(--shadow-card)]">
                  <p className="text-[10px] font-bold tracking-[0.26em] text-forest-900 uppercase">Professor of ENT</p>
                </div>
              </div>
            </Reveal>
            <div>
              <SectionHeading
                eyebrow="Biography"
                title={
                  <>
                    A career in <span className="text-gold-gradient italic">ear, nose, throat</span> &amp; head and neck surgery
                  </>
                }
              />
              <Reveal delay={180}>
                <div className="mt-7 space-y-5 text-[15px] leading-relaxed text-forest-950/70 sm:text-base">
                  <p>
                    Prof Dr Saeed Ullah has over 30 years of experience in ENT and Head & Neck Surgery, with specialist expertise in rhinoplasty. Practising in Pakistan, his work combines comprehensive medical and surgical ENT care for adults and children with advanced head and neck surgery and a dedicated rhinoplasty service.
                  </p>
                  <p>
                    He graduated from Khyber Medical College, Peshawar, in 1992 and completed FCPS in ENT &amp; Head and Neck Surgery through the College of Physicians &amp; Surgeons Pakistan in 2004. He later completed a Master of Health Professions Education (MHPE) at Khyber Medical University in 2017, reflecting his commitment to structured teaching, training and assessment of postgraduate ENT trainees.
                  </p>
                  <p>
                    Through <span className="font-semibold text-forest-900">Dream Nose — Rhinoplasty by Dr Saeed</span>,
                    he offers dedicated rhinoplasty care in which aesthetic refinement and nasal breathing function are
                    planned together — never traded against one another.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={260}>
                <div className="mt-8 rounded-[4px] border border-dashed border-gold-600/45 bg-gold-100/40 p-6">
                  <p className="text-[12px] leading-relaxed text-forest-900/60 italic">
                    A detailed career timeline, academic appointments and institutional affiliations will be published
                    here once verified.
                  </p>
                </div>
              </Reveal>

              {/* Focus areas */}
              <div className="mt-12 grid gap-px overflow-hidden rounded-[4px] border border-forest-950/10 bg-forest-950/10 sm:grid-cols-2">
                {FOCUS.map((f, i) => (
                  <Reveal key={f.title} delay={i * 80} className="bg-ivory">
                    <div className="flex h-full flex-col gap-3 p-7">
                      <span className="text-gold-600">{f.icon}</span>
                      <h3 className="font-display text-lg font-light tracking-tight text-forest-950">{f.title}</h3>
                      <p className="text-[13px] leading-relaxed text-forest-950/60">{f.text}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Qualifications ---------- */}
      <section className="bg-ivory-deep py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Qualifications"
            title={
              <>
                Credentials, <span className="text-gold-gradient italic">verified and clear</span>
              </>
            }
            lede="Only confirmed qualifications are listed. Additional training, fellowships and certifications will be added following verification."
          />
          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            {QUALIFICATIONS.map((q, i) => (
              <Reveal key={q.abbr} delay={i * 100}>
                <div className="group relative h-full overflow-hidden rounded-[6px] border border-forest-950/10 bg-white p-9 transition-all duration-500 hover:-translate-y-1.5 hover:border-gold-600/40 hover:shadow-[var(--shadow-card)]">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-4xl font-light tracking-tight text-gold-gradient italic">{q.abbr}</span>
                    <span className="text-gold-600">{q.icon}</span>
                  </div>
                  <h3 className="mt-6 font-display text-xl font-light tracking-tight text-forest-950">{q.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-forest-950/60">{q.note}</p>
                  <p className="mt-5 border-t border-forest-950/10 pt-4 text-[11px] tracking-[0.12em] text-forest-950/45 uppercase italic">
                    {q.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={150}>
            <div className="mt-8 rounded-[4px] border border-dashed border-gold-600/45 bg-white/60 p-6 text-center">
              <p className="text-[12px] leading-relaxed text-forest-900/55 italic">
                Professional memberships, society affiliations and hospital appointments — to be added after
                verification.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Teaching ---------- */}
      <section className="relative overflow-hidden bg-forest-950 py-24 sm:py-32">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(50% 70% at 85% 15%, rgba(198,166,100,0.12) 0%, transparent 60%), radial-gradient(45% 60% at 5% 90%, rgba(33,111,78,0.35) 0%, transparent 60%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-start gap-14 lg:grid-cols-2 lg:gap-20">
            <div>
              <SectionHeading
                dark
                eyebrow="Teaching & Academics"
                title={
                  <>
                    Training the next generation of <span className="text-gold-gradient italic">ENT surgeons</span>
                  </>
                }
                lede="As an MHPE-qualified professor, Dr Saeed is actively involved in postgraduate teaching — combining operative mentorship with formal training in medical education."
              />
              <Reveal delay={250}>
                <ul className="mt-9 space-y-4">
                  {[
                    "Postgraduate ENT teaching & clinical supervision",
                    "Structured training grounded in MHPE methodology",
                    "Surgical skills mentorship for residents",
                    "[Academic posts & teaching institutions — to be added]",
                  ].map((t) => (
                    <li key={t} className="flex items-start gap-3.5 text-sm leading-relaxed text-forest-100/80">
                      <span className="diamond mt-1.5 bg-gold-400" />
                      {t}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
            <Reveal delay={150}>
              <figure className="relative rounded-[6px] border border-gold-500/25 bg-forest-900/60 p-10 sm:p-12">
                <Quote className="h-8 w-8 text-gold-500" strokeWidth={1.2} />
                <blockquote className="mt-6 font-display text-2xl leading-snug font-light tracking-tight text-ivory italic sm:text-[28px]">
                  Good surgery is quiet — measured planning, respect for anatomy, and honest counsel before any
                  operation.
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border border-gold-500/50">
                    <span className="font-display text-lg text-gold-300 italic">S</span>
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ivory">{SURGEON.name}</p>
                    <p className="text-[10px] font-bold tracking-[0.26em] text-gold-400 uppercase">Practice philosophy</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          </div>
          <Reveal delay={200}>
            <div className="mt-16 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 border-t border-ivory/10 pt-10">
              <span className="inline-flex items-center gap-3 text-[11px] font-bold tracking-[0.26em] text-forest-100/50 uppercase">
                <Award className="h-4 w-4 text-gold-400" strokeWidth={1.5} /> MBBS
              </span>
              <span className="inline-flex items-center gap-3 text-[11px] font-bold tracking-[0.26em] text-forest-100/50 uppercase">
                <BadgeCheck className="h-4 w-4 text-gold-400" strokeWidth={1.5} /> FCPS — ENT &amp; HNS
              </span>
              <span className="inline-flex items-center gap-3 text-[11px] font-bold tracking-[0.26em] text-forest-100/50 uppercase">
                <GraduationCap className="h-4 w-4 text-gold-400" strokeWidth={1.5} /> MHPE
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Next step ---------- */}
      <section className="bg-ivory py-24 sm:py-28">
        <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
          <SectionHeading
            align="center"
            eyebrow="Continue"
            title={
              <>
                Explore the <span className="text-gold-gradient italic">practice</span>
              </>
            }
            lede="Learn about the full range of ENT and head & neck services — or step into Dream Nose, the dedicated rhinoplasty brand."
          />
          <Reveal delay={220}>
            <div className="mt-10 flex flex-col items-center justify-center gap-5 sm:flex-row">
              <ArrowLink to="/ent-services">ENT services</ArrowLink>
              <span className="hidden h-px w-8 bg-forest-950/20 sm:block" />
              <ArrowLink to="/rhinoplasty">Dream Nose rhinoplasty</ArrowLink>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
