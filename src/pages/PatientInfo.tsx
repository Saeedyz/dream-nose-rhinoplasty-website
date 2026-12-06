import { CalendarCheck, ClipboardList, CreditCard, FileText, Languages, MessageCircle, Stethoscope } from "lucide-react";
import { CONTACT } from "../data/site";
import { Reveal } from "../components/Reveal";
import { Accordion, CTASection, PageHero, SectionHeading, WhatsAppCTA } from "../components/ui";

const STEPS = [
  {
    n: "01",
    icon: <MessageCircle className="h-5 w-5" strokeWidth={1.5} />,
    t: "Send a WhatsApp message",
    d: `Message ${CONTACT.whatsappDisplay} with your name, preferred city (Islamabad, Multan or Swabi) and a short note about your concern.`,
  },
  {
    n: "02",
    icon: <FileText className="h-5 w-5" strokeWidth={1.5} />,
    t: "Share reports if available",
    d: "Previous prescriptions, lab results or scans can be shared in advance — they help make the consultation more productive.",
  },
  {
    n: "03",
    icon: <CalendarCheck className="h-5 w-5" strokeWidth={1.5} />,
    t: "Receive your appointment",
    d: "You will be offered the next available clinic slot with the date, time and location confirmed in writing.",
  },
  {
    n: "04",
    icon: <Stethoscope className="h-5 w-5" strokeWidth={1.5} />,
    t: "Consultation & plan",
    d: "A detailed history, examination and clear discussion of findings — leaving with a plan you understand.",
  },
];

const CHECKLIST = [
  "CNIC or valid identification",
  "Previous prescriptions & medical reports",
  "Imaging (CT, X-ray, MRI) if any",
  "A list of current medicines",
  "Previous surgery or anaesthesia notes",
  "Hearing test (audiogram) if available",
];

const FAQS = [
  {
    q: "Do I need an appointment, or can I walk in?",
    a: "Appointments are strongly recommended — clinics in all three cities run on scheduled bookings so that every patient gets unhurried time. Please book on WhatsApp before visiting.",
  },
  {
    q: "Which city should I choose?",
    a: "Choose whichever of Islamabad, Multan or Swabi is most convenient. If you are travelling from another city, mention it when booking so your visit can be planned efficiently.",
  },
  {
    q: "Can I send my reports before the visit?",
    a: "Yes — reports, scans and previous prescriptions can be shared on the same WhatsApp number ahead of your appointment.",
  },
  {
    q: "How do follow-up visits work?",
    a: "Follow-up timing is advised at the end of each consultation. Postoperative reviews are scheduled as part of your surgical care plan.",
  },
  {
    q: "What if I need to reschedule?",
    a: "Simply message the clinic on WhatsApp as early as possible and your appointment will be moved to the next suitable slot.",
  },
];

export function PatientInfo() {
  return (
    <>
      <PageHero
        eyebrow="Patient Information"
        title={
          <>
            Prepared, <span className="text-gold-gradient italic">informed</span>, at ease
          </>
        }
        lede="Everything you need before visiting — how to book, what to bring, and what to expect from your consultation."
      />

      {/* ---------- Booking steps ---------- */}
      <section className="bg-ivory py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Booking"
            title={
              <>
                Four steps to <span className="text-gold-gradient italic">your appointment</span>
              </>
            }
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 90}>
                <div className="group relative h-full rounded-[6px] border border-forest-950/10 bg-white p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-gold-600/40 hover:shadow-[var(--shadow-card)]">
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold-600/35 text-gold-700 transition-colors duration-500 group-hover:bg-forest-950 group-hover:text-gold-300">
                      {s.icon}
                    </span>
                    <span className="font-display text-3xl font-light text-forest-950/15 italic">{s.n}</span>
                  </div>
                  <h3 className="mt-6 font-display text-xl font-light tracking-tight text-forest-950">{s.t}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-forest-950/60">{s.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={200}>
            <div className="mt-10 text-center">
              <WhatsAppCTA />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Checklist + visit ---------- */}
      <section className="bg-ivory-deep py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-[6px] border border-forest-950/10 bg-white p-9 sm:p-11">
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold-600/35 text-gold-700">
                    <ClipboardList className="h-5 w-5" strokeWidth={1.5} />
                  </span>
                  <h2 className="font-display text-3xl font-light tracking-tight text-forest-950">What to bring</h2>
                </div>
                <ul className="mt-8 space-y-4">
                  {CHECKLIST.map((c) => (
                    <li key={c} className="flex items-start gap-3.5 border-b border-forest-950/8 pb-4 text-sm font-medium text-forest-950/75 last:border-0 last:pb-0">
                      <span className="diamond mt-1.5 bg-gold-600" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="flex h-full flex-col gap-6">
                <div className="flex-1 rounded-[6px] border border-forest-950/10 bg-white p-9 sm:p-11">
                  <h2 className="font-display text-3xl font-light tracking-tight text-forest-950">Your first visit</h2>
                  <p className="mt-4 text-sm leading-relaxed text-forest-950/65">
                    Expect an unhurried consultation: a full history, a focused ENT examination, and endoscopic
                    assessment where indicated. Findings are explained in plain language, and you leave with a written
                    plan — medical, surgical or observational — and a clear follow-up path.
                  </p>
                </div>
                <div className="flex-1 rounded-[6px] border border-forest-950/10 bg-white p-9 sm:p-11">
                  <h2 className="font-display text-3xl font-light tracking-tight text-forest-950">If surgery is advised</h2>
                  <p className="mt-4 text-sm leading-relaxed text-forest-950/65">
                    You will receive written pre-operative instructions — including fasting guidance and medicine
                    adjustments where relevant — plus postoperative care directions and scheduled review visits. A
                    trusted attendant should accompany you on the day of surgery.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- Practical details ---------- */}
      <section className="bg-ivory py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: <CreditCard className="h-5 w-5" strokeWidth={1.5} />,
                t: "Fees & payment",
                d: "Consultation and procedure fee details — to be added. Please confirm current fees on WhatsApp when booking.",
              },
              {
                icon: <FileText className="h-5 w-5" strokeWidth={1.5} />,
                t: "Insurance & panels",
                d: "Insurance panel and corporate billing information — to be confirmed. Enquire when booking if this applies to you.",
              },
              {
                icon: <Languages className="h-5 w-5" strokeWidth={1.5} />,
                t: "Languages",
                d: "Consultation languages — to be confirmed. Please mention your preference when booking your appointment.",
              },
            ].map((c, i) => (
              <Reveal key={c.t} delay={i * 90}>
                <div className="h-full rounded-[6px] border border-dashed border-gold-600/40 bg-gold-100/30 p-8">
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

      {/* ---------- FAQ ---------- */}
      <section className="relative overflow-hidden bg-forest-950 py-24 sm:py-32">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(50% 70% at 88% 12%, rgba(198,166,100,0.12) 0%, transparent 58%), radial-gradient(45% 65% at 6% 92%, rgba(33,111,78,0.35) 0%, transparent 60%)",
          }}
        />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8">
          <SectionHeading
            dark
            align="center"
            eyebrow="Common Questions"
            title={
              <>
                Practical things, <span className="text-gold-gradient italic">answered</span>
              </>
            }
          />
          <Reveal delay={200}>
            <div className="mt-12">
              <Accordion items={FAQS} dark />
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
