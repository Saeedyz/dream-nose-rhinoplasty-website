/* ------------------------------------------------------------------ */
/*  Central site data — edit here to update the whole website.        */
/*  Items marked [TO BE ADDED] are placeholders awaiting verified      */
/*  information. No qualifications, affiliations, testimonials or      */
/*  clinical outcomes have been invented.                              */
/* ------------------------------------------------------------------ */

export const SURGEON = {
  name: "Prof Dr Saeed Ullah",
  shortName: "Dr Saeed",
  role: "ENT, Head & Neck Surgeon · Rhinoplasty Specialist",
  qualifications: ["MBBS", "FCPS (ENT & Head and Neck Surgery)", "MHPE"],
  brand: "Dream Nose",
  brandLine: "Rhinoplasty by Dr Saeed",
};

export const WEBSITE_URL = "https://saeedyz.github.io/dream-nose-rhinoplasty-website/";

export const CONTACT = {
  whatsappDisplay: "0333 686 6608",
  whatsappIntl: "923336866608",
  email: null as string | null, // [TO BE ADDED] — verified practice email
  whatsappLink: (message?: string) =>
    `https://wa.me/923336866608?text=${encodeURIComponent(
      message ??
        "Assalam-o-Alaikum, I would like to book an appointment with Prof Dr Saeed Ullah.",
    )}`,
};

export type Location = {
  city: string;
  clinic: string;
  address: string;
  timings: string;
  mapsUrl: string | null;
};

export const LOCATIONS: Location[] = [
  {
    city: "Islamabad",
    clinic: "Clinic details confirmed when booking",
    address: "Please contact us on WhatsApp for the current clinic address.",
    timings: "By appointment — confirm availability on WhatsApp.",
    mapsUrl: null,
  },
  {
    city: "Multan",
    clinic: "Clinic details confirmed when booking",
    address: "Please contact us on WhatsApp for the current clinic address.",
    timings: "By appointment — confirm availability on WhatsApp.",
    mapsUrl: null,
  },
  {
    city: "Swabi",
    clinic: "Clinic details confirmed when booking",
    address: "Please contact us on WhatsApp for the current clinic address.",
    timings: "By appointment — confirm availability on WhatsApp.",
    mapsUrl: null,
  },
];

export const SOCIALS: { label: string; href: string | null; note: string }[] = [
  { label: "Facebook", href: null, note: "Profile link to be added" },
  { label: "Instagram", href: null, note: "Profile link to be added" },
  { label: "YouTube", href: null, note: "Channel link to be added" },
  { label: "TikTok", href: null, note: "Profile link to be added" },
  { label: "LinkedIn", href: null, note: "Profile link to be added" },
];

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About the Surgeon" },
  { to: "/ent-services", label: "ENT Services" },
  { to: "/rhinoplasty", label: "Rhinoplasty" },
  { to: "/gallery", label: "Before & After" },
  { to: "/patient-information", label: "Patient Information" },
  { to: "/locations", label: "Locations" },
  { to: "/contact", label: "Contact" },
];

export type ServiceCategory = {
  icon: string;
  title: string;
  tagline: string;
  items: string[];
};

export const ENT_SERVICES: ServiceCategory[] = [
  {
    icon: "Ear",
    title: "Ear & Hearing",
    tagline: "Otology",
    items: [
      "Ear infections & discharge",
      "Hearing loss assessment",
      "Tinnitus (ringing in the ears)",
      "Vertigo & balance disorders",
      "Ear wax & foreign body removal",
      "Perforated eardrum care",
      "Middle ear surgery",
    ],
  },
  {
    icon: "Wind",
    title: "Nose & Sinuses",
    tagline: "Rhinology",
    items: [
      "Nasal blockage & deviated septum",
      "Sinusitis & nasal polyps",
      "Allergic rhinitis",
      "Nosebleeds (epistaxis)",
      "Loss or disturbance of smell",
      "Septoplasty & sinus surgery",
      "Nasal fracture assessment",
    ],
  },
  {
    icon: "Speech",
    title: "Throat & Voice",
    tagline: "Laryngology",
    items: [
      "Tonsils & adenoids",
      "Voice change & hoarseness",
      "Swallowing difficulty",
      "Chronic sore throat",
      "Snoring & sleep apnoea assessment",
      "Microlaryngeal procedures",
    ],
  },
  {
    icon: "Activity",
    title: "Head & Neck Surgery",
    tagline: "Surgical oncology & beyond",
    items: [
      "Thyroid & parathyroid swellings",
      "Salivary gland disease",
      "Neck lumps & lymph node assessment",
      "Head & neck cancer evaluation",
      "Airway assessment",
      "Benign head & neck tumours",
    ],
  },
  {
    icon: "Baby",
    title: "Paediatric ENT",
    tagline: "Children's care",
    items: [
      "Recurrent tonsillitis",
      "Glue ear & hearing concerns",
      "Adenoid enlargement",
      "Paediatric snoring",
      "Speech & airway concerns",
    ],
  },
  {
    icon: "Sparkles",
    title: "Rhinoplasty & Nasal Surgery",
    tagline: "Dream Nose",
    items: [
      "Cosmetic rhinoplasty",
      "Septorhinoplasty (form + function)",
      "Nasal valve repair",
      "Post-trauma nasal correction",
      "Revision consultation",
    ],
  },
];

export const RHINOPLASTY_FOCUS = [
  "Dorsal hump & profile refinement",
  "Nasal tip definition",
  "Deviated or crooked nose",
  "Breathing obstruction",
  "Post-trauma nasal deformity",
  "Revision assessment",
];

export const DISCLAIMER =
  "The information on this website is for general guidance only and is not a substitute for an in-person medical consultation, diagnosis or treatment plan.";
