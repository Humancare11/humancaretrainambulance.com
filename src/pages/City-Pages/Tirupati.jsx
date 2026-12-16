import "./TrainAmbulanceVaranasi.css";
import FAQSection from "../../components/FAQSection";
import train1 from "../../assets/City/Delhi/medical-transport-team-with-patient-stretcher-at-delhi-railway-station.webp";
import train2 from "../../assets/City/Delhi/train-ambulance-cost-estimate.webp";
import HeroBanner from "../../assets/City/Delhi/train-ambulance-service-in-delhi.jpg";
import train4 from "../../assets/City/Delhi/icu-equipt-train-ambulance.webp";

/* =========================================================================
   CONTACT CONSTANTS
   ========================================================================= */
const CONTACT = {
  brand: "Humancare Train Ambulance",
  phoneDisplay: "+919833997373",
  phoneHref: "tel:+919833997373",
  waDisplay: "+919833997373",
  waHref: "https://wa.me/919833997373",
  email: "ops@humancareworldwide.com",
  domain: "https://www.humancaretrainambulance.com",
  pageUrl:
    "https://www.humancaretrainambulance.com/india/andhra-pradesh/train-ambulance-service-in-tirupati",
};

/* =========================================================================
   REUSABLE INLINE ICONS
   ========================================================================= */
const IconPhone = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const IconWhatsAppGlyph = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.5 14.4c-.3-.2-1.7-.9-2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-2-1.8-2.3-.2-.3 0-.5.1-.6.1-.1.3-.4.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5C9.4 8.6 9 7.6 8.8 7.2c-.2-.4-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.4-.2.3-1 1-1 2.3 0 1.4 1 2.7 1.1 2.9.1.2 2 3 4.8 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 1.9-1.3.2-.7.2-1.2.2-1.3-.1-.2-.3-.2-.6-.4z" />
  </svg>
);

const IconCheck = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

const IconShield = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 2 3 7v6c0 5 4 9 9 9s9-4 9-9V7l-9-5Z" />
    <path d="M9 12l2 2 4-4" />
  </svg>
);

const IconUser = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
  </svg>
);

const IconBill = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <path d="M8 2v4M16 2v4M3 10h18" />
  </svg>
);

const IconPin = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 21c-4.4-2.7-8-6.4-8-11a8 8 0 0 1 16 0c0 4.6-3.6 8.3-8 11Z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
);

const IconBolt = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M13 2 3 14h7l-1 8 10-12h-7l1-8Z" />
  </svg>
);

/* =========================================================================
   DATA
   ========================================================================= */
const ABOUT_POINTS = [
  "Continuous medical supervision during the journey",
  "ICU equipment selected according to patient needs",
  "Oxygen and emergency medical support",
  "Road ambulance coordination at both ends",
];

const WHY_US = [
  {
    tone: "",
    icon: <IconShield />,
    title: "Patient-Specific Transfer Planning",
    text: "The medical transportation plan is prepared around the patient's condition, journey distance, and required level of care.",
  },
  {
    tone: "kl-accent",
    icon: <IconBolt />,
    title: "ICU-Equipped Rail Journey",
    text: "Patients requiring closer observation can travel in an ICU train ambulance with suitable critical-care equipment.",
  },
  {
    tone: "kl-gold",
    icon: <IconPin />,
    title: "Qualified Medical Escort",
    text: "Doctors, nurses, and trained patient-transfer attendants can accompany the patient according to the medical requirements of the journey.",
  },
  {
    tone: "",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M3 12h4l3 8 4-16 3 8h4" />
      </svg>
    ),
    title: "Station-to-Hospital Coordination",
    text: "Road ambulance support can be coordinated from the patient's starting location to the railway station and onward to the receiving hospital.",
  },
  {
    tone: "kl-accent",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M8 2v4M16 2v4M3 10h18" />
      </svg>
    ),
    title: "Long-Distance Medical Transfers",
    text: "Rail ambulance services provide a transportation option for medically appropriate patients travelling between Tirupati and healthcare centres in other cities.",
  },
  {
    tone: "kl-gold",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
    title: "Dedicated Journey Coordination",
    text: "Our coordination team helps arrange the railway journey, medical professionals, equipment, road ambulance, and communication required for the transfer.",
  },
];

const EQUIPMENT = [
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M4 12h4l2-7 4 14 2-7h4" />
      </svg>
    ),
    title: "Portable Ventilator",
    text: "A transport ventilator can provide respiratory support for patients who require assisted ventilation while travelling.",
  },
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M3 12h3l2 5 4-10 2 5h7" />
      </svg>
    ),
    title: "Multi-Parameter Patient Monitor",
    text: "The medical team can monitor vital parameters such as heart rate, blood pressure, and oxygen saturation throughout the transfer.",
  },
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M13 2 3 14h7l-1 8 10-12h-7l1-8Z" />
      </svg>
    ),
    title: "Defibrillator",
    text: "A defibrillator can be included when clinically required as part of the patient's emergency cardiac support arrangement.",
  },
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M12 2v20M5 9h14M5 15h14" />
      </svg>
    ),
    title: "Infusion & Syringe Pumps",
    text: "These pumps support controlled administration of prescribed medications and fluids during transportation.",
  },
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 3" />
      </svg>
    ),
    title: "Oxygen Supply & Backup",
    text: "Oxygen support can be arranged according to the patient's clinical requirements and anticipated journey duration.",
  },
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M6 4v16M6 4h9l-2 4 2 4H6" />
      </svg>
    ),
    title: "Suction Unit & Airway Kit",
    text: "Suction and airway equipment can assist the medical team with airway management and respiratory care when required.",
  },
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <rect x="4" y="6" width="16" height="12" rx="2" />
        <path d="M4 10h16" />
      </svg>
    ),
    title: "Emergency Medication Kit",
    text: "Required emergency medicines and medical supplies can be carried based on the patient's transfer plan.",
  },
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <rect x="3" y="10" width="18" height="6" rx="1" />
        <path d="M7 10V7a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v3" />
      </svg>
    ),
    title: "Stretcher & Spine Board",
    text: "Suitable patient-transfer equipment can be arranged to assist with safe movement, positioning, and handling.",
  },
];

const TEAM = [
  {
    icon: <IconUser />,
    title: "Critical-Care Doctor",
    text: "A doctor can accompany patients requiring closer clinical supervision or advanced medical support during transportation.",
  },
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
        <path d="M9 8h6" />
      </svg>
    ),
    title: "Critical-Care Nurse",
    text: "The nurse provides bedside monitoring, medication administration, patient care, and assistance with medical equipment.",
  },
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <circle cx="12" cy="7" r="4" />
        <path d="M6 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" />
      </svg>
    ),
    title: "Patient Transfer Attendants",
    text: "Trained attendants assist with patient movement, positioning, transfers, and other practical transportation requirements.",
  },
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M5 21V8l7-5 7 5v13" />
        <path d="M9 21v-6h6v6" />
      </svg>
    ),
    title: "24×7 Journey Coordination Team",
    text: "The coordination team manages communication between the family, medical team, railway arrangements, road ambulance, and destination facility.",
  },
];

const PATIENTS = [
  "Cardiac & post-heart procedure patients",
  "Ventilator-dependent patients",
  "Post-operative & surgical transfers",
  "Stroke & neurological patients",
  "Cancer & oncology patients",
  "Fracture, trauma & orthopaedic cases",
  "Kidney disease & dialysis patients",
  "Elderly, weak & bedridden patients",
  "Hospital-to-home discharge transfers",
  "High-risk pregnancy referrals",
  "Organ transplant & follow-up patients",
  "Palliative & end-of-life transfers",
];

const ROUTES = [
  [
    "Tirupati to Chennai",
    "A practical medical transfer option for patients travelling to Chennai for specialized treatment, surgery, consultations, or follow-up care.",
  ],
  [
    "Tirupati to Bengaluru",
    "Patients referred to hospitals in Bengaluru can travel with a planned medical setup and professional supervision when rail transportation is appropriate.",
  ],
  [
    "Tirupati to Hyderabad",
    "An ICU train ambulance can be arranged for medically suitable patients travelling toward Hyderabad for advanced medical treatment.",
  ],
  [
    "Tirupati to Vijayawada",
    "Rail ambulance support can be coordinated for patients requiring treatment, specialist consultation, or continued care in Vijayawada.",
  ],
  [
    "Tirupati to Visakhapatnam",
    "Patients travelling toward Visakhapatnam can be supported with medical supervision and appropriate onboard equipment.",
  ],
  [
    "Tirupati to Nellore",
    "A coordinated rail ambulance journey can assist patients travelling to Nellore for medical treatment or follow-up care.",
  ],
  [
    "Tirupati to Pune",
    "For patients referred to Pune, a longer-distance rail ambulance journey can be planned with suitable medical support.",
  ],
  [
    "Tirupati to Mumbai",
    "Patients who are medically suitable for extended rail travel can be transported toward Mumbai with an appropriate ICU setup and medical escort.",
  ],
  [
    "Tirupati to Delhi",
    "A long-distance train ambulance arrangement can be organized for patients requiring specialized healthcare in Delhi.",
  ],
  [
    "Tirupati to Kolkata",
    "Patients travelling toward Kolkata for advanced treatment can be supported through a coordinated rail ambulance arrangement.",
  ],
];

const BOOKING = [
  [
    "Call or WhatsApp",
    "Share the patient's current location, medical condition, destination, and required level of medical support.",
  ],
  [
    "Get Transfer Plan & Quote",
    "Our team reviews the patient's requirements and prepares a suitable transfer plan along with the estimated train ambulance cost.",
  ],
  [
    "Confirm & Prepare",
    "After confirmation, the medical team, equipment, railway arrangements, and road ambulance connections are coordinated.",
  ],
  [
    "Bedside-to-Bedside Transfer",
    "The patient is collected from the starting location, transferred through the planned railway journey, and connected with the receiving hospital or destination.",
  ],
];

const FACTORS = [
  [
    "01",
    "Distance & Destination City",
    "The distance between Tirupati and the destination affects journey planning, railway logistics, and overall transportation requirements.",
  ],
  [
    "02",
    "Railway Accommodation & Patient Setup",
    "The railway accommodation and medical arrangement required for the patient can influence the total rail ambulance service cost.",
  ],
  [
    "03",
    "Medical Team & Level of Care",
    "The number and type of medical professionals required depend on the patient's condition and the level of monitoring or critical care needed.",
  ],
  [
    "04",
    "ICU Equipment & Medical Supplies",
    "Ventilators, patient monitors, oxygen, infusion pumps, suction equipment, and other medical supplies can contribute to the overall train ambulance cost.",
  ],
  [
    "05",
    "Road Ambulance & Transfer Distance",
    "The road ambulance distance from the patient's location to the railway station and from the destination station to the hospital can affect the final charges.",
  ],
];

const COMPARE_ROWS = [
  [
    "Long-distance journey",
    [null, "Appropriate for many medically suitable long-distance transfers"],
    [null, "Preferred when rapid transportation is medically necessary"],
  ],
  [
    "Overall expense",
    ["kl-yes", "Generally a more economical option"],
    ["kl-yes", "Usually considerably more expensive"],
  ],
  [
    "Medical assistance",
    ["kl-yes", "Doctor, nurse and ICU equipment can be arranged"],
    [
      "kl-yes",
      "Specialized medical team and critical-care equipment can be arranged",
    ],
  ],
  [
    "Patient suitability",
    [
      null,
      "Suitable for patients who can safely travel by rail with medical supervision",
    ],
    [null, "Suitable for patients requiring faster transportation"],
  ],
  [
    "Ground transfer",
    ["kl-yes", "Road ambulance can be coordinated at both ends"],
    [null, "Ground ambulance is generally needed at both ends"],
  ],
];

const AREAS = [
  "Tirupati City",
  "Tirupati Railway Station",
  "Tiruchanur",
  "Renigunta",
  "Renigunta Junction",
  "Alipiri",
  "Kapila Theertham",
  "Tirumala",
  "Mangalam",
  "Akkarampalle",
  "Korlagunta",
  "Maruthi Nagar",
  "Srinivasa Nagar",
  "Ramanuja Circle",
  "Padmavathi Puram",
  "Balaji Colony",
  "SV University Area",
  "Air Bypass Road",
  "KT Road",
  "Leela Mahal Circle",
  "Lakshmipuram",
  "Bhavani Nagar",
  "Chandragiri",
  "Chandragiri Road",
  "Yerpedu",
];

const FAQS = [
  [
    "1. What is a Train Ambulance Service in Tirupati?",
    "A train ambulance service in Tirupati provides medically supported railway transportation for patients who require medical supervision, oxygen, monitoring, or other assistance during an intercity journey.",
  ],
  [
    "2. Who can use an ICU Train Ambulance from Tirupati?",
    "Patients who are medically suitable for rail travel but require continuous monitoring, oxygen support, critical-care equipment, or a medical escort may be considered for an ICU train ambulance.",
  ],
  [
    "3. How much does a Train Ambulance from Tirupati cost?",
    "The train ambulance cost depends on the destination, journey distance, railway accommodation, medical team, equipment, and road ambulance requirements. The final quote can be prepared after assessing the patient's transportation needs.",
  ],
  [
    "4. Which cities can I travel to by Rail Ambulance from Tirupati?",
    "Rail ambulance services can be coordinated toward cities such as Chennai, Bengaluru, Hyderabad, Vijayawada, Visakhapatnam, Nellore, Pune, Mumbai, Delhi, and Kolkata, subject to route arrangements and medical suitability.",
  ],
  [
    "5. Does Train Ambulance Service in Tirupati include road ambulance pickup?",
    "Yes. Road ambulance pickup can be coordinated from the patient's home or hospital to the railway station. A destination ambulance can also be arranged for the transfer from the arrival station to the receiving hospital.",
  ],
  [
    "6. Can a doctor or nurse accompany the patient?",
    "Yes. Depending on the patient's medical condition, a doctor, critical-care nurse, or trained medical escort can accompany the patient during the railway journey.",
  ],
  [
    "7. What equipment is available in an ICU Train Ambulance?",
    "Depending on the patient's requirements, the setup may include a ventilator, multi-parameter monitor, defibrillator, oxygen supply, infusion and syringe pumps, suction equipment, airway supplies, emergency medicines, and patient-transfer equipment.",
  ],
  [
    "8. How can I book a Train Ambulance Service in Tirupati?",
    "Contact the coordination team by phone or WhatsApp and provide the patient's current location, medical condition, destination, and required medical support. The team can then prepare the transfer plan and discuss the train ambulance charges.",
  ],
];

/* =========================================================================
   STRUCTURED DATA (JSON-LD)
   ========================================================================= */
const SCHEMA_BUSINESS = {
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  "@id": `${CONTACT.domain}/#business`,
  name: CONTACT.brand,
  alternateName: "Humancare Train Ambulance Service Tirupati",
  description:
    "Book Train Ambulance Service in Tirupati with ICU support, medical escorts, oxygen, ventilator, and bed-to-bed patient transfers across India.",
  url: CONTACT.pageUrl,
  image: `${CONTACT.domain}/images/og-train-ambulance-siliguri.jpg`,
  logo: `${CONTACT.domain}/images/logo.png`,
  telephone: CONTACT.phoneDisplay,
  email: CONTACT.email,
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Tirupati Railway Station Area",
    addressLocality: "Tirupati",
    addressRegion: "Andhra Pradesh",
    postalCode: "517501",
    addressCountry: "IN",
  },
  geo: { "@type": "GeoCoordinates", latitude: 13.6288, longitude: 79.4192 },
  areaServed: [
    { "@type": "City", name: "Tirupati" },
    { "@type": "AdministrativeArea", name: "Andhra Pradesh" },
    { "@type": "Country", name: "India" },
  ],
  medicalSpecialty: "Emergency Medical Transport",
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "00:00",
    closes: "23:59",
  },
};

const SCHEMA_ORG = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${CONTACT.domain}/#organization`,
  name: CONTACT.brand,
  url: CONTACT.domain,
  logo: `${CONTACT.domain}/images/logo.png`,
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: CONTACT.phoneDisplay,
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["en", "hi", "bn"],
    },
  ],
};

const SCHEMA_SERVICE = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Train Ambulance Service",
  provider: { "@id": `${CONTACT.domain}/#business` },
  areaServed: { "@type": "Country", name: "India" },
  name: "Train Ambulance Service in Tirupati",
  description:
    "Train Ambulance in Tirupati — Critical Care Support for Long-Distance Patient Transfers.",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Train Ambulance Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "ICU Train Ambulance (Ventilator Support)",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Non-ICU Train Ambulance (Stable Patients)",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Bedside-to-Bedside Patient Transfer",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Deceased / Mortal Remains Transport",
        },
      },
    ],
  },
};

const SCHEMA_BREADCRUMB = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: `${CONTACT.domain}/`,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Tirupati",
      item: CONTACT.pageUrl,
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Train Ambulance Service in Tirupati",
      item: CONTACT.pageUrl,
    },
  ],
};

const SCHEMA_FAQ = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map(([q, a]) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

const SCHEMA_MEDPAGE = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  url: CONTACT.pageUrl,
  lastReviewed: "2026-08-01",
  reviewedBy: {
    "@type": "Physician",
    name: "Medical Advisory Lead",
    medicalSpecialty: "https://schema.org/Emergency",
    description: "Medical Advisory Lead, Humancare Train Ambulance",
  },
  about: { "@id": `${CONTACT.domain}/#business` },
};

const FAVICON = "/logo.webp";

/* =========================================================================
   SEO HEAD
   ========================================================================= */
function SeoHead() {
  const ogImg = `${CONTACT.domain}/images/og-train-ambulance-siliguri.jpg`;
  return (
    <>
      <title>Train Ambulance Service in Tirupati | ICU Rail Ambulance</title>
      <meta
        name="description"
        content="Book Train Ambulance Service in Tirupati with ICU support, medical escorts, oxygen, ventilator, and bed-to-bed patient transfers across India."
      />
      <meta
        name="keywords"
        content="train ambulance service in Tirupati, train ambulance in Tirupati, rail ambulance Tirupati, patient transfer Tirupati, ICU train ambulance Tirupati"
      />
      <meta
        name="robots"
        content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
      />
      <meta name="googlebot" content="index, follow" />
      <link rel="canonical" href={CONTACT.pageUrl} />
      <meta name="author" content={CONTACT.brand} />
      <meta name="language" content="en-IN" />
      <meta name="geo.region" content="IN-AP" />
      <meta name="geo.placename" content="Tirupati" />
      <meta name="geo.position" content="13.6288;79.4192" />
      <meta name="ICBM" content="13.6288, 79.4192" />
      <meta name="theme-color" content="#163B6D" />
      <link rel="icon" type="image/webp" href={FAVICON} />
      <link rel="apple-touch-icon" href={FAVICON} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={CONTACT.brand} />
      <meta
        property="og:title"
        content="Train Ambulance Service in Tirupati | ICU Rail Ambulance"
      />
      <meta
        property="og:description"
        content="Book Train Ambulance Service in Tirupati with ICU support, medical escorts, oxygen, ventilator, and bed-to-bed patient transfers across India."
      />
      <meta property="og:url" content={CONTACT.pageUrl} />
      <meta property="og:image" content={ogImg} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta
        property="og:image:alt"
        content="Train Ambulance Service in Tirupati - Humancare Train Ambulance"
      />
      <meta property="og:locale" content="en_IN" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta
        name="twitter:title"
        content="Train Ambulance Service in Tirupati | ICU Rail Ambulance"
      />
      <meta
        name="twitter:description"
        content="Book Train Ambulance Service in Tirupati with ICU support, medical escorts, oxygen, ventilator, and bed-to-bed patient transfers across India."
      />
      <meta name="twitter:image" content={ogImg} />
      <meta
        name="twitter:image:alt"
        content="Train Ambulance Service in Tirupati - Humancare Train Ambulance"
      />

      {/* Fonts */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link
        href="https://fonts.googleapis.com/css2?family=Sora:wght@500;600;700;800&family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@500;600&display=swap"
        rel="stylesheet"
      />

      {/* JSON-LD structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA_BUSINESS) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA_ORG) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA_SERVICE) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA_BREADCRUMB) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA_FAQ) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA_MEDPAGE) }}
      />
    </>
  );
}

/* =========================================================================
   PAGE COMPONENT
   ========================================================================= */
function Tirupati() {

  return (
    <>
      <SeoHead />

      <div className="kl-pad-bottom-sticky">
        <main id="top">
          {/* ============ HERO ============ */}
          <section className="kl-hero">
            <div className="kl-container">
              <nav aria-label="Breadcrumb" className="kl-visually-hidden">
                <ol>
                  <li>
                    <a href="/">Home</a>
                  </li>
                  <li>
                    <a href={CONTACT.pageUrl}>Tirupati</a>
                  </li>
                  <li aria-current="page">
                    Train Ambulance Service in Tirupati
                  </li>
                </ol>
              </nav>
              <div className="kl-hero-grid">
                <div>
                  <div className="kl-hero-badges">
                    {[
                      "24x7 Available",
                      "Doctor & Nurse On Board",
                      "Pan-India Coverage",
                    ].map((b) => (
                      <span className="kl-hero-badge" key={b}>
                        <svg viewBox="0 0 24 24" fill="currentColor">
                          <circle cx="12" cy="12" r="10" />
                        </svg>{" "}
                        {b}
                      </span>
                    ))}
                  </div>
                  <h1>
                    Train Ambulance Service in Tirupati — ICU-Equipped Rail Transfers for Critical Patients
                  </h1>
                  <p className="kl-hero-sub">
                    When a patient in Tirupati needs to travel to another city
                    for specialized treatment, a medically supported railway
                    journey can provide a practical solution for long-distance
                    transportation. Our train ambulance service in Tirupati is
                    designed for patients who require medical supervision,
                    oxygen support, vital monitoring, or critical-care
                    assistance during transit. With an ICU train ambulance
                    setup, trained medical professionals, essential medical
                    equipment, and coordinated road ambulance support, we help
                    families arrange organized patient transfers from Tirupati
                    to major healthcare destinations across India.
                  </p>
                  <div className="kl-hero-cta-row">
                    <a
                      href={CONTACT.phoneHref}
                      className="kl-btn kl-btn-accent"
                    >
                      <IconPhone /> Call the 24x7 Helpline
                    </a>
                    <a
                      href={CONTACT.waHref}
                      className="kl-btn kl-btn-outline"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <IconWhatsAppGlyph /> Chat on WhatsApp
                    </a>
                  </div>
                </div>
                <div className="kl-hero-visual">
                  <div className="kl-img-slot">
                    <img
                      src={HeroBanner}
                      alt="Train Ambulance in Tirupati — Critical Care Support for Long-Distance Patient Transfers"
                      loading="eager"
                      width="640"
                      height="480"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="kl-hero-rail" aria-hidden="true"></div>
          </section>

          {/* ============ ABOUT ============ */}
          <section className="kl-section" id="about">
            <div className="kl-container">
              <div className="kl-split">
                <div>
                  <span className="kl-eyebrow">
                    WHAT IS A TRAIN AMBULANCE SERVICE IN TIRUPATI
                  </span>
                  <h2>
                    What Makes a Train Ambulance Service in Tirupati a
                    Practical Choice for Patient Transfer?
                  </h2>
                  <p>
                    Tirupati is an important city in Andhra Pradesh and a major
                    travel destination with strong rail connectivity. For
                    patients who are medically suitable for rail transportation
                    but cannot comfortably travel through conventional
                    passenger arrangements, a rail ambulance can provide a more
                    structured alternative.
                  </p>
                  <p>
                    The medical setup can be customized according to the
                    patient's condition. Depending on clinical requirements,
                    the journey may include oxygen support, ventilator
                    assistance, patient monitoring, infusion pumps, suction
                    equipment, and emergency medical supplies.
                  </p>
                  <p>
                    Families arranging transfers from Tirupati to Chennai,
                    Bengaluru, Hyderabad, Vijayawada, Visakhapatnam, Mumbai,
                    Delhi, or other cities can coordinate medical support and
                    ground transportation as part of the overall journey.
                  </p>
                  <p>A typical train ambulance arrangement can include:</p>
                  <div className="kl-feature-list kl-mt-16">
                    {ABOUT_POINTS.map((pt) => (
                      <div className="kl-feature-item" key={pt}>
                        <IconCheck />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="kl-img-slot">
                    <img
                      src={train1}
                      alt="Medical team assisting patient for rail transfer in Tirupati"
                      loading="lazy"
                      width="600"
                      height="400"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ============ WHY US / DEPENDABLE CARE ============ */}
          <section className="kl-section kl-bg-soft" id="why-us">
            <div className="kl-container">
              <div className="kl-section-head">
                <span className="kl-eyebrow">WHY FAMILIES CHOOSE US</span>
                <h2>Coordinated Medical Support for Tirupati Patient Transfers</h2>
                <p>
                  A long-distance medical journey involves several moving
                  parts, from preparing the patient's medical setup to
                  coordinating railway and road transportation. Our Tirupati
                  train ambulance service is structured around these
                  requirements. The transfer plan can be adapted according to
                  the patient's medical condition, destination, equipment
                  needs, and level of supervision required.
                </p>
              </div>
              <div className="kl-grid-3">
                {WHY_US.map((w) => (
                  <div className={`kl-card ${w.tone}`} key={w.title}>
                    <div className="kl-card-icon">{w.icon}</div>
                    <div className="kl-card-title">{w.title}</div>
                    <p className="kl-card-text">{w.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ============ MEDICAL EQUIPMENT ============ */}
          <section className="kl-section" id="equipment">
            <div className="kl-container">
              <div className="kl-section-head">
                <span className="kl-eyebrow">INSIDE THE COACH</span>
                <h2>
                  ICU Train Ambulance Equipment for Tirupati Patient Transfers
                </h2>
                <p>
                  The onboard medical setup is planned around the patient's
                  clinical needs. Equipment can be arranged to support
                  respiratory care, vital monitoring, medication
                  administration, and emergency response throughout the journey.
                </p>
              </div>
              <div className="kl-equip-grid">
                {EQUIPMENT.map((eq) => (
                  <div className="kl-equip-card" key={eq.title}>
                    <div className="kl-equip-icon">{eq.icon}</div>
                    <div className="kl-equip-body">
                      <div className="kl-equip-title">{eq.title}</div>
                      <p className="kl-equip-text">{eq.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ============ CARE TEAM ============ */}
          <section className="kl-section kl-bg-soft" id="team">
            <div className="kl-container">
              <div className="kl-section-head">
                <span className="kl-eyebrow">WHO TRAVELS WITH THE PATIENT</span>
                <h2>
                  Medical Professionals Supporting Your Tirupati Train
                  Transfer
                </h2>
                <p>
                  The medical team is selected according to the patient's
                  condition and the level of clinical supervision required
                  during the railway journey.
                </p>
              </div>
              <div className="kl-grid-4">
                {TEAM.map((m) => (
                  <div className="kl-card" key={m.title}>
                    <div className="kl-card-icon">{m.icon}</div>
                    <div className="kl-card-title">{m.title}</div>
                    <p className="kl-card-text">{m.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ============ PATIENTS WE TRANSFER ============ */}
          <section className="kl-section" id="cases">
            <div className="kl-container">
              <div className="kl-split">
                <div>
                  <span className="kl-eyebrow">WHO WE TRANSFER</span>
                  <h2>
                    Patients Commonly Supported by Train Ambulance from
                    Tirupati
                  </h2>
                  <p>
                    Our train ambulance service in Tirupati can be arranged for
                    patients who are medically suitable for rail travel and
                    require professional support during an intercity transfer.
                  </p>
                  <div
                    className="kl-feature-list kl-mt-16"
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "repeat(auto-fit, minmax(240px, 1fr))",
                      gap: "0.75rem",
                    }}
                  >
                    {PATIENTS.map((c) => (
                      <div className="kl-feature-item" key={c}>
                        <IconCheck />
                        <span>{c}</span>
                      </div>
                    ))}
                  </div>
                  <p className="kl-mt-16" style={{ fontStyle: "italic" }}>
                    Every transfer is planned according to the patient's
                    condition, destination, required equipment, journey
                    duration, and medical supervision needs. The treating
                    doctor should determine whether the patient is medically
                    fit for rail transportation.
                  </p>
                </div>
                <div>
                  <div className="kl-img-slot">
                    <img
                      src={train4}
                      alt="ICU equipped train ambulance setup for transfers from Tirupati"
                      loading="lazy"
                      width="600"
                      height="400"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ============ ROUTES ============ */}
          <section className="kl-section kl-bg-soft" id="routes">
            <div className="kl-container">
              <div className="kl-section-head">
                <span className="kl-eyebrow">WHERE WE TRAVEL</span>
                <h2>Train Ambulance Routes From Tirupati</h2>
              </div>
              <div className="kl-grid-2">
                {ROUTES.map(([name, desc]) => (
                  <div className="kl-card" key={name}>
                    <div className="kl-card-title">{name}</div>
                    <p className="kl-card-text">{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ============ BOOKING PROCESS ============ */}
          <section className="kl-section" id="booking">
            <div className="kl-container">
              <div className="kl-section-head">
                <span className="kl-eyebrow">HOW IT WORKS</span>
                <h2>
                  How It Works
                </h2>
                <p>
                  Share the patient's current location, medical condition,
                  destination, and required level of medical support.
                </p>
              </div>
              <div className="kl-grid-4">
                {BOOKING.map(([title, desc], idx) => (
                  <div className="kl-card" key={title}>
                    <div className="kl-step-num">0{idx + 1}</div>
                    <div className="kl-card-title">{title}</div>
                    <p className="kl-card-text">{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ============ COST / PRICE FACTORS ============ */}
          <section className="kl-section kl-bg-soft" id="cost">
            <div className="kl-container">
              <div className="kl-split">
                <div>
                  <span className="kl-eyebrow">UNDERSTANDING COST</span>
                  <h2>What Affects Train Ambulance Pricing from Tirupati?</h2>
                  <p>
                    The train ambulance price from Tirupati depends on the
                    complete transfer arrangement. Several factors, including
                    destination, medical support, railway accommodation,
                    equipment, and road ambulance requirements, can influence
                    the final train ambulance charges.
                  </p>
                  <div className="kl-mt-16">
                    {FACTORS.map(([num, title, text]) => (
                      <div
                        className="kl-card kl-mb-12"
                        key={num}
                        style={{ padding: "1rem" }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "0.75rem",
                            marginBottom: "0.25rem",
                          }}
                        >
                          <span
                            style={{
                              fontWeight: "700",
                              color: "var(--kl-primary)",
                            }}
                          >
                            {num} —
                          </span>
                          <strong style={{ fontSize: "1rem" }}>{title}</strong>
                        </div>
                        <p
                          className="kl-card-text"
                          style={{ fontSize: "0.9rem", margin: 0 }}
                        >
                          {text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="kl-img-slot">
                    <img
                      src={train2}
                      alt="Cost calculation factors for train ambulance in Tirupati"
                      loading="lazy"
                      width="600"
                      height="400"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ============ COMPARISON TABLE ============ */}
          <section className="kl-section" id="compare">
            <div className="kl-container">
              <div className="kl-section-head">
                <span className="kl-eyebrow">TRANSPORTATION COMPARISON</span>
                <h2>Train Ambulance vs Air Ambulance — A Quick Comparison</h2>
                <p>
                  Key factors to help families evaluate whether rail or air
                  ambulance is the most suitable choice for their loved one.
                </p>
              </div>
              <div className="kl-table-wrap">
                <table className="kl-compare-table">
                  <thead>
                    <tr>
                      <th>Factor</th>
                      <th>Train Ambulance</th>
                      <th>Air Ambulance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {COMPARE_ROWS.map(([factor, train, air]) => (
                      <tr key={factor}>
                        <td>{factor}</td>
                        <td className={train[0] || ""}>{train[1]}</td>
                        <td className={air[0] || ""}>{air[1]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* ============ LOCAL COVERAGE ============ */}
          <section className="kl-section kl-bg-soft" id="coverage">
            <div className="kl-container">
              <div className="kl-section-head">
                <span className="kl-eyebrow">LOCAL COVERAGE</span>
                <h2>Service Areas Around Tirupati</h2>
                <p>
                  Our patient transfer coordination can cover Tirupati and
                  surrounding areas, depending on the patient's pickup location
                  and medical transportation requirements.
                </p>
              </div>
              <div className="kl-areas-cloud">
                {AREAS.map((area) => (
                  <span className="kl-area-tag" key={area}>
                    <IconPin /> {area}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* ============ FAQS ============ */}
          <FAQSection
            eyebrow="Common questions"
            title={"Frequently Asked Questions About Train Ambulance in Tirupati"}
            description="Answers about train ambulance support in Tirupati, including medical care, booking, routes, and patient transfers."
            className="location-faq"
            id="faq"
            idAlias="faqs"
            faqs={FAQS.map(([question, answer]) => ({
              question: question.replace(/^\d+\.\s*/, ""),
              answer,
            }))}
          />

          {/* ============ FINAL CTA ============ */}
          <section className="kl-final-cta">
            <div className="kl-container">
              <h2>Need a Train Ambulance from Tirupati?</h2>
              <p
                className="kl-mt-8"
                style={{ maxWidth: "64ch", marginInline: "auto" }}
              >
                Tell us the patient's condition, pickup hospital or residence in
                Tirupati, and destination. Our medical transfer coordinators
                are available 24x7 to assist you.
              </p>
              <div
                className="kl-hero-cta-row"
                style={{ justifyContent: "center" }}
              >
                <a href={CONTACT.phoneHref} className="kl-btn kl-btn-accent">
                  <IconPhone /> Call Humancare 24x7
                </a>
                <a
                  href={CONTACT.waHref}
                  className="kl-btn kl-btn-outline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <IconWhatsAppGlyph /> Chat on WhatsApp
                </a>
              </div>
            </div>
          </section>
        </main>

        {/* ============ STICKY MOBILE CTA ============ */}
        <div className="kl-sticky-cta">
          <a href={CONTACT.phoneHref}>
            <IconPhone /> Call Now
          </a>
          <a
            href={CONTACT.waHref}
            className="kl-wa"
            target="_blank"
            rel="noopener noreferrer"
          >
            <IconWhatsAppGlyph /> WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}

/* =========================================================================
   EXPORT
   ========================================================================= */

export default Tirupati;
