import { Check, Info } from "lucide-react";
import { ENT_SERVICES } from "../data/site";
import { Link } from "../lib/router";
import { Reveal } from "../components/Reveal";
import { ArrowLink, CTASection, Icon, PageHero, SectionHeading, WhatsAppCTA } from "../components/ui";

export function EntServices() {
  return (
    <>
      <PageHero
        eyebrow="ENT Services"
        title={
          <>
            Complete <span className="text-gold-gradient italic">ear, nose &amp; throat</span> care
          </>
        }
        lede="From everyday concerns to complex head and neck surgery — a comprehensive consultant-led practice for adults and children, across Islamabad, Multan and Swabi."
      />

      {/* ---------- Intro strip ---------- */}
      <section className="bg-ivory pt-20 sm:pt-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
            <SectionHeading
              eyebrow="Scope of Practice"
              title={
                <>
                  One consultation, <span className="text-gold-gradient italic">the whole picture</span>
                </>
              }
              lede="ENT conditions often overlap — a blocked nose affects sleep; an ear problem affects balance. Every assessment begins with a detailed history and careful examination, with endoscopic evaluation where indicated."
            />
            <Reveal delay={200}>
              <div className="rounded-[6px] border border-gold-600/30 bg-ivory-deep p-8">
                <p className="flex items-center gap-3 text-[11px] font-bold tracking-[0.26em] text-gold-700 uppercase">
                  <Info className="h-4 w-4" strokeWidth={1.5} /> Please note
                </p>
                <p className="mt-4 text-sm leading-relaxed text-forest-950/65">
                  The scope below reflects a general ENT &amp; Head and Neck surgical practice. Suitability for any
                  investigation or procedure is confirmed only after in-person consultation and examination.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- Service categories ---------- */}
      <section className="bg-ivory py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {ENT_SERVICES.map((s, i) => (
              <Reveal key={s.title} delay={(i % 2) * 100}>
                <article className="group relative h-full overflow-hidden rounded-[6px] border border-forest-950/10 bg-white p-8 transition-all duration-500 hover:border-gold-600/40 hover:shadow-[var(--shadow-card)] sm:p-10">
                  <div aria-hidden className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-gold-500/0 via-gold-500/60 to-gold-500/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold-600/35 text-gold-700 transition-colors duration-500 group-hover:bg-forest-950 group-hover:text-gold-300">
                        <Icon name={s.icon} className="h-6 w-6" />
                      </span>
                      <div>
                        <p className="text-[10px] font-bold tracking-[0.28em] text-gold-700 uppercase">{s.tagline}</p>
                        <h2 className="mt-1 font-display text-2xl font-light tracking-tight text-forest-950 sm:text-3xl">
                          {s.title}
                        </h2>
                      </div>
                    </div>
                    <span className="font-display text-4xl font-light text-forest-950/10 italic">0{i + 1}</span>
                  </div>
                  <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                    {s.items.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-forest-950/70">
                        <Check className="mt-0.5 h-4 w-4 flex-none text-gold-600" strokeWidth={2} />
                        {item}
                      </li>
                    ))}
                  </ul>
                  {s.title.includes("Rhinoplasty") && (
                    <div className="mt-8 border-t border-forest-950/10 pt-6">
                      <ArrowLink to="/rhinoplasty">Visit Dream Nose</ArrowLink>
                    </div>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- How assessment works ---------- */}
      <section className="relative overflow-hidden bg-forest-950 py-24 sm:py-32">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(55% 75% at 88% 10%, rgba(198,166,100,0.12) 0%, transparent 58%), radial-gradient(45% 65% at 5% 95%, rgba(33,111,78,0.35) 0%, transparent 60%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            dark
            eyebrow="The Consultation"
            title={
              <>
                What an ENT assessment <span className="text-gold-gradient italic">looks like</span>
              </>
            }
            lede="A calm, structured process — the same for a child's sore throat as for complex head and neck disease."
          />
          <div className="mt-16 grid gap-px overflow-hidden rounded-[6px] border border-ivory/10 bg-ivory/10 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { n: "01", t: "History", d: "Your symptoms, their course, previous treatments and reports — heard properly, without hurry." },
              { n: "02", t: "Examination", d: "Focused ENT examination, with endoscopic assessment of the nose, throat or ear where indicated." },
              { n: "03", t: "Diagnosis & options", d: "Findings explained in plain language, with medical and surgical options laid out honestly." },
              { n: "04", t: "Plan & follow-up", d: "A written plan — medicines, procedure or review — with clear follow-up and direct WhatsApp contact." },
            ].map((s, i) => (
              <Reveal key={s.n} delay={i * 90} className="bg-forest-950">
                <div className="flex h-full flex-col gap-4 p-8">
                  <span className="font-display text-4xl font-light text-gold-gradient italic">{s.n}</span>
                  <h3 className="font-display text-xl font-light tracking-tight text-ivory">{s.t}</h3>
                  <p className="text-sm leading-relaxed text-forest-100/60">{s.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={200}>
            <div className="mt-12 flex flex-col items-center justify-between gap-6 rounded-[6px] border border-gold-500/25 bg-forest-900/50 p-8 sm:flex-row sm:p-10">
              <p className="max-w-xl text-center text-[15px] leading-relaxed text-forest-100/75 sm:text-left">
                Unsure which service fits your concern? Send a short message — you will be guided to the right
                appointment.
              </p>
              <WhatsAppCTA label="Ask on WhatsApp" message="Assalam-o-Alaikum, I have an ENT concern and would like guidance on booking an appointment with Prof Dr Saeed Ullah." />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Cross link ---------- */}
      <section className="bg-ivory py-24 sm:py-28">
        <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
          <SectionHeading
            align="center"
            eyebrow="Dream Nose"
            title={
              <>
                Considering <span className="text-gold-gradient italic">rhinoplasty?</span>
              </>
            }
            lede="Nasal shape and breathing are inseparable. Explore the dedicated rhinoplasty practice for aesthetic and functional nasal surgery."
          />
          <Reveal delay={220}>
            <div className="mt-10">
              <Link
                to="/rhinoplasty"
                className="inline-flex items-center justify-center rounded-full border border-forest-950/20 px-8 py-4 text-[12px] font-bold tracking-[0.2em] text-forest-950 uppercase transition-all duration-300 hover:border-gold-600 hover:text-gold-700"
              >
                Enter Dream Nose
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
