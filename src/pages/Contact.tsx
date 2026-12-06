import { useState, type FormEvent } from "react";
import { AtSign, MapPin, MessageCircle, Phone, Send, Siren } from "lucide-react";
import { CONTACT, LOCATIONS } from "../data/site";
import { Reveal } from "../components/Reveal";
import { PageHero, SectionHeading, WhatsAppCTA } from "../components/ui";
import { QRCodeCard } from "../components/QRCodeCard";
import { EditableSocials } from "../components/EditableSocials";

const CITIES = ["Islamabad", "Multan", "Swabi"];
const CONCERNS = ["ENT consultation", "Dream Nose — rhinoplasty", "Head & neck concern", "Follow-up visit", "Other"];

export function Contact() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState(CITIES[0]);
  const [concern, setConcern] = useState(CONCERNS[0]);
  const [message, setMessage] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const text = [
      "Assalam-o-Alaikum, I would like to request an appointment with Prof Dr Saeed Ullah.",
      "",
      `Name: ${name || "—"}`,
      `Phone: ${phone || "—"}`,
      `Preferred city: ${city}`,
      `Concern: ${concern}`,
      message ? `Message: ${message}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    window.open(CONTACT.whatsappLink(text), "_blank", "noreferrer");
  };

  const inputCls =
    "w-full rounded-[4px] border border-forest-950/15 bg-white px-5 py-3.5 text-sm text-forest-950 placeholder:text-forest-950/35 transition-colors focus:border-gold-600 focus:outline-none";

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            A conversation <span className="text-gold-gradient italic">starts here</span>
          </>
        }
        lede="The fastest way to book is WhatsApp — or use the form below and it will be composed as a WhatsApp message for you."
      />

      <section className="bg-ivory py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
            {/* -------- Form -------- */}
            <Reveal>
              <form onSubmit={submit} className="rounded-[6px] border border-forest-950/10 bg-white p-8 shadow-[var(--shadow-card)] sm:p-11">
                <SectionHeading
                  eyebrow="Request an Appointment"
                  title={
                    <>
                      Send your <span className="text-gold-gradient italic">details</span>
                    </>
                  }
                />
                <div className="mt-10 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-2 block text-[11px] font-bold tracking-[0.22em] text-forest-950/60 uppercase">
                      Full name
                    </label>
                    <input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className={inputCls} />
                  </div>
                  <div>
                    <label htmlFor="phone" className="mb-2 block text-[11px] font-bold tracking-[0.22em] text-forest-950/60 uppercase">
                      Phone
                    </label>
                    <input id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="03XX XXXXXXX" className={inputCls} />
                  </div>
                  <div>
                    <label htmlFor="city" className="mb-2 block text-[11px] font-bold tracking-[0.22em] text-forest-950/60 uppercase">
                      Preferred city
                    </label>
                    <select id="city" value={city} onChange={(e) => setCity(e.target.value)} className={inputCls}>
                      {CITIES.map((c) => (
                        <option key={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="concern" className="mb-2 block text-[11px] font-bold tracking-[0.22em] text-forest-950/60 uppercase">
                      Type of visit
                    </label>
                    <select id="concern" value={concern} onChange={(e) => setConcern(e.target.value)} className={inputCls}>
                      {CONCERNS.map((c) => (
                        <option key={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="message" className="mb-2 block text-[11px] font-bold tracking-[0.22em] text-forest-950/60 uppercase">
                      Brief message <span className="font-medium normal-case text-forest-950/40">(optional)</span>
                    </label>
                    <textarea
                      id="message"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      rows={4}
                      placeholder="A short note about your concern…"
                      className={`${inputCls} resize-none`}
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-full bg-gold-500 px-8 py-4 text-[12px] font-bold tracking-[0.2em] text-forest-950 uppercase transition-all duration-300 hover:bg-gold-400 hover:shadow-[0_18px_40px_-14px_rgba(198,166,100,0.6)] sm:w-auto"
                >
                  <Send className="h-4 w-4" strokeWidth={2} />
                  Send via WhatsApp
                </button>
                <p className="mt-4 text-[12px] leading-relaxed text-forest-950/45">
                  This opens WhatsApp with your message pre-composed — nothing is sent automatically, and no data is
                  stored on this website.
                </p>
              </form>
            </Reveal>

            {/* -------- Contact cards -------- */}
            <div className="flex flex-col gap-6">
              <Reveal delay={120}>
                <div className="rounded-[6px] border border-forest-950/10 bg-forest-950 p-9">
                  <p className="text-[10px] font-bold tracking-[0.28em] text-gold-400 uppercase">WhatsApp — preferred</p>
                  <a href={CONTACT.whatsappLink()} target="_blank" rel="noreferrer" className="mt-3 block font-display text-4xl font-light tracking-tight text-ivory transition-colors hover:text-gold-300">
                    {CONTACT.whatsappDisplay}
                  </a>
                  <p className="mt-3 text-sm leading-relaxed text-forest-100/60">
                    Messages are answered during clinic hours. Tap to chat directly, or call the same number.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={CONTACT.whatsappLink()}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2.5 rounded-full bg-gold-500 px-6 py-3 text-[11px] font-bold tracking-[0.18em] text-forest-950 uppercase transition-colors hover:bg-gold-400"
                    >
                      <MessageCircle className="h-4 w-4" strokeWidth={2} /> Chat
                    </a>
                    <a
                      href={`tel:+${CONTACT.whatsappIntl}`}
                      className="inline-flex items-center gap-2.5 rounded-full border border-ivory/25 px-6 py-3 text-[11px] font-bold tracking-[0.18em] text-ivory uppercase transition-colors hover:border-gold-400 hover:text-gold-300"
                    >
                      <Phone className="h-4 w-4" strokeWidth={1.8} /> Call
                    </a>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={200}>
                <div className="rounded-[6px] border border-forest-950/10 bg-white p-9">
                  <p className="text-[10px] font-bold tracking-[0.28em] text-gold-700 uppercase">Clinics</p>
                  <ul className="mt-5 space-y-4">
                    {LOCATIONS.map((l) => (
                      <li key={l.city} className="flex items-start gap-3 text-sm">
                        <MapPin className="mt-0.5 h-4 w-4 flex-none text-gold-600" strokeWidth={1.5} />
                        <span>
                          <span className="font-semibold text-forest-950">{l.city}</span>
                          <span className="block text-forest-950/45 italic">{l.address}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 flex items-start gap-2.5 border-t border-forest-950/10 pt-5 text-[12px] text-forest-950/50 italic">
                    <AtSign className="mt-0.5 h-3.5 w-3.5 flex-none" strokeWidth={1.5} />
                    Practice email — to be added
                  </p>
                </div>
              </Reveal>

              <Reveal delay={280}>
                <div className="rounded-[6px] border border-dashed border-gold-600/40 bg-gold-100/30 p-9">
                  <p className="text-[10px] font-bold tracking-[0.28em] text-gold-700 uppercase">Social media</p>
                  <EditableSocials variant="light" showHint className="mt-5" />
                </div>
              </Reveal>

              <Reveal delay={340}>
                <div className="flex items-start gap-4 rounded-[6px] border border-forest-950/10 bg-white p-7">
                  <Siren className="mt-0.5 h-5 w-5 flex-none text-gold-700" strokeWidth={1.5} />
                  <p className="text-[13px] leading-relaxed text-forest-950/60">
                    <span className="font-semibold text-forest-950">In an emergency</span> — severe bleeding, breathing
                    difficulty or trauma — please go to your nearest emergency department first.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- QR code ---------- */}
      <section className="bg-ivory pb-20 sm:pb-28">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <Reveal>
            <QRCodeCard />
          </Reveal>
        </div>
      </section>

      {/* ---------- Final strip ---------- */}
      <section className="relative overflow-hidden bg-forest-950 py-20 sm:py-24">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(55% 80% at 50% 120%, rgba(198,166,100,0.14) 0%, transparent 60%)",
          }}
        />
        <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
          <Reveal>
            <h2 className="font-display text-4xl leading-tight font-light tracking-tight text-ivory sm:text-5xl">
              Prefer not to fill a form? <span className="text-gold-gradient italic">Just say salam.</span>
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <div className="mt-8">
              <WhatsAppCTA label={`WhatsApp ${CONTACT.whatsappDisplay}`} />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
