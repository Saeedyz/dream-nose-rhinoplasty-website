import { Clock, MapPin, MessageCircle, Navigation, TriangleAlert } from "lucide-react";
import { CONTACT, LOCATIONS } from "../data/site";
import { Reveal } from "../components/Reveal";
import { CTASection, PageHero, SectionHeading } from "../components/ui";

function MapArt({ city }: { city: string }) {
  return (
    <div className="relative h-44 overflow-hidden bg-forest-950">
      {/* stylised map grid */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "linear-gradient(rgba(198,166,100,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(198,166,100,0.25) 1px, transparent 1px)",
          backgroundSize: "34px 34px",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 90% at 50% 110%, rgba(33,111,78,0.55) 0%, transparent 60%), radial-gradient(40% 60% at 85% 0%, rgba(198,166,100,0.18) 0%, transparent 55%)",
        }}
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="relative flex h-12 w-12 items-center justify-center">
          <span className="absolute inset-0 animate-ping rounded-full bg-gold-500/25" />
          <span className="relative flex h-12 w-12 items-center justify-center rounded-full border border-gold-400/70 bg-forest-950">
            <MapPin className="h-5 w-5 text-gold-300" strokeWidth={1.5} />
          </span>
        </span>
        <p className="mt-3 text-[10px] font-bold tracking-[0.3em] text-forest-100/60 uppercase">Contact for directions</p>
      </div>
      <span className="absolute top-4 left-5 font-display text-lg text-ivory/85 italic">{city}</span>
    </div>
  );
}

export function Locations() {
  return (
    <>
      <PageHero
        eyebrow="Locations"
        title={
          <>
            Clinics in <span className="text-gold-gradient italic">Islamabad, Multan &amp; Swabi</span>
          </>
        }
        lede="Consultations are held across three cities. Clinic venues and schedules vary. Please contact the team on WhatsApp to confirm the current address and appointment availability before travelling."
      />

      <section className="bg-ivory py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            {LOCATIONS.map((l, i) => (
              <Reveal key={l.city} delay={i * 110}>
                <article className="group flex h-full flex-col overflow-hidden rounded-[6px] border border-forest-950/10 bg-white transition-all duration-500 hover:-translate-y-1.5 hover:border-gold-600/40 hover:shadow-[var(--shadow-card)]">
                  <MapArt city={l.city} />
                  <div className="flex flex-1 flex-col p-8">
                    <p className="text-[10px] font-bold tracking-[0.28em] text-gold-700 uppercase">Clinic {`0${i + 1}`}</p>
                    <h2 className="mt-2 font-display text-3xl font-light tracking-tight text-forest-950">{l.city}</h2>
                    <div className="mt-6 space-y-4 text-sm">
                      <p className="flex items-start gap-3 text-forest-950/70">
                        <MapPin className="mt-0.5 h-4 w-4 flex-none text-gold-600" strokeWidth={1.5} />
                        <span>
                          <span className="block font-semibold text-forest-950">{l.clinic}</span>
                          <span className="mt-0.5 block text-forest-950/50 italic">{l.address}</span>
                        </span>
                      </p>
                      <p className="flex items-start gap-3 text-forest-950/70">
                        <Clock className="mt-0.5 h-4 w-4 flex-none text-gold-600" strokeWidth={1.5} />
                        <span className="text-forest-950/50 italic">{l.timings}</span>
                      </p>
                    </div>
                    <div className="mt-8 flex flex-col gap-3 border-t border-forest-950/10 pt-6">
                      <a
                        href={CONTACT.whatsappLink(`Assalam-o-Alaikum, I would like to book an appointment with Prof Dr Saeed Ullah in ${l.city}.`)}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-2.5 rounded-full bg-forest-950 px-6 py-3 text-[11px] font-bold tracking-[0.18em] text-gold-300 uppercase transition-colors duration-300 hover:bg-forest-800"
                      >
                        <MessageCircle className="h-4 w-4" strokeWidth={1.8} />
                        Book in {l.city}
                      </a>
                      <span
                        title="Google Maps link to be added with the verified address"
                        className="inline-flex cursor-default items-center justify-center gap-2.5 rounded-full border border-forest-950/15 px-6 py-3 text-[11px] font-bold tracking-[0.18em] text-forest-950/40 uppercase"
                      >
                        <Navigation className="h-4 w-4" strokeWidth={1.8} />
                        Directions shared after booking
                      </span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200}>
            <div className="mt-14 flex items-start gap-5 rounded-[6px] border border-gold-600/30 bg-ivory-deep p-8 sm:items-center sm:p-10">
              <span className="flex h-12 w-12 flex-none items-center justify-center rounded-full border border-gold-600/40 text-gold-700">
                <TriangleAlert className="h-5 w-5" strokeWidth={1.5} />
              </span>
              <div>
                <h3 className="font-display text-xl font-light tracking-tight text-forest-950">Travelling from another city?</h3>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-forest-950/60">
                  Please always confirm your appointment on WhatsApp before travelling — clinic schedules vary between
                  cities, and the team will make sure your visit is timed to make the most of your journey.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Coverage ---------- */}
      <section className="bg-ivory pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            align="center"
            eyebrow="One Practice, Three Cities"
            title={
              <>
                The same standard, <span className="text-gold-gradient italic">wherever you visit</span>
              </>
            }
            lede="Whether you are seen in Islamabad, Multan or Swabi, your records, plan and follow-up remain part of one continuous practice."
          />
        </div>
      </section>

      <CTASection />
    </>
  );
}
