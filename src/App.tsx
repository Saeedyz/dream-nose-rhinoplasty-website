import { MessageCircle } from "lucide-react";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { CONTACT } from "./data/site";
import { useHashRoute } from "./lib/router";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { EntServices } from "./pages/EntServices";
import { Rhinoplasty } from "./pages/Rhinoplasty";
import { Gallery } from "./pages/Gallery";
import { PatientInfo } from "./pages/PatientInfo";
import { Locations } from "./pages/Locations";
import { Contact } from "./pages/Contact";

function WhatsAppFloat() {
  return (
    <a
      href={CONTACT.whatsappLink()}
      target="_blank"
      rel="noreferrer"
      aria-label={`Book an appointment on WhatsApp — ${CONTACT.whatsappDisplay}`}
      className="group fixed right-5 bottom-5 z-30 flex items-center gap-3 sm:right-7 sm:bottom-7"
    >
      <span className="pointer-events-none hidden translate-x-2 rounded-full border border-gold-500/30 bg-forest-950/95 px-5 py-2.5 text-[11px] font-bold tracking-[0.18em] text-gold-300 uppercase opacity-0 shadow-[var(--shadow-luxe)] backdrop-blur transition-all duration-400 group-hover:translate-x-0 group-hover:opacity-100 sm:block">
        Book on WhatsApp
      </span>
      <span className="animate-wa-pulse flex h-14 w-14 items-center justify-center rounded-full border border-gold-400/60 bg-forest-950 text-gold-300 shadow-[var(--shadow-luxe)] transition-all duration-300 group-hover:bg-forest-800">
        <MessageCircle className="h-6 w-6" strokeWidth={1.7} />
      </span>
    </a>
  );
}

export default function App() {
  const path = useHashRoute();

  let page = <Home />;
  switch (path) {
    case "/about":
      page = <About />;
      break;
    case "/ent-services":
      page = <EntServices />;
      break;
    case "/rhinoplasty":
      page = <Rhinoplasty />;
      break;
    case "/gallery":
      page = <Gallery />;
      break;
    case "/patient-information":
      page = <PatientInfo />;
      break;
    case "/locations":
      page = <Locations />;
      break;
    case "/contact":
      page = <Contact />;
      break;
    default:
      page = <Home />;
  }

  return (
    <div className="min-h-screen bg-ivory">
      <div className="grain-overlay" aria-hidden />
      <Navbar />
      <main key={path}>{page}</main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
