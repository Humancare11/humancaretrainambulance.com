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
    "https://www.humancaretrainambulance.com/india/kerala/train-ambulance-service-in-thiruvananthapuram",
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
  "Complete transfer coordination from Thiruvananthapuram to destinations across India",
  "Medical equipment and trained support based on individual patient requirements",
  "Rail-based transportation for suitable long-distance patient transfers",
  "Road ambulance connectivity for pickup and destination-side transfer",
];

const WHY_US = [
  {
    tone: "",
    icon: <IconShield />,
    title: "Trained Medical Professionals",
    text: "Medical professionals can accompany the patient according to the required level of care. They can assist with vital monitoring, prescribed medicines, oxygen support, and other necessary medical requirements throughout the journey.",
  },
  {
    tone: "kl-accent",
    icon: <IconBolt />,
    title: "24×7 Train Ambulance Coordination",
    text: "Our coordination team assists families with arranging a Train Ambulance Service in Thiruvananthapuram according to the patient's medical condition, destination, equipment requirements, and travel arrangements.",
  },
  {
    tone: "kl-gold",
    icon: <IconPin />,
    title: "Complete Bed-to-Bed Assistance",
    text: "The transfer can begin with road ambulance pickup from a hospital, home, or care facility in Thiruvananthapuram. After the railway journey, destination-side ambulance support can be arranged to complete the patient's transfer to the receiving hospital.",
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
    title: "Train Ambulance Cost Planning",
    text: "The Train Ambulance Cost in Thiruvananthapuram depends on factors such as destination, railway accommodation, patient's condition, medical team, equipment, and road ambulance requirements. These factors are assessed before preparing the transfer quotation.",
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
    title: "Family Communication & Assistance",
    text: "A long-distance medical journey can involve several transportation and coordination points. Our team assists with journey communication and helps families stay informed about the patient's transfer arrangements.",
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
    title: "Customized ICU Support",
    text: "An ICU Train Ambulance in Thiruvananthapuram can be planned according to the patient's clinical requirements. Oxygen, ventilator assistance, cardiac monitoring, infusion support, suction equipment, and other critical-care equipment can be arranged when required.",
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
    text: "Ventilator support can be arranged for patients who require respiratory assistance during transportation. The equipment and medical supervision are selected according to the patient's clinical requirements.",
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
    text: "The monitor allows the medical team to observe parameters such as ECG, SpO₂, blood pressure, and pulse during the Rail Ambulance journey from Thiruvananthapuram.",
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
    text: "Emergency cardiac equipment can be included when additional cardiac preparedness is required during a medically supported railway transfer.",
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
    text: "These devices can support controlled administration of prescribed medicines and IV fluids when required during a long-distance Train Ambulance transfer.",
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
    text: "Oxygen support can be arranged according to the patient's condition and expected journey duration, with supply planning for the complete transfer.",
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
    text: "Portable suction and airway-management equipment can assist patients who require secretion management or additional airway support during transportation.",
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
    text: "Emergency medicines and medical supplies can be carried according to the patient's condition and the clinical requirements established before travel.",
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
    text: "Patient-transfer equipment supports safe movement during ambulance pickup, railway boarding, deboarding, and transfers between road ambulance and railway transportation.",
  },
];

const TEAM = [
  {
    icon: <IconUser />,
    title: "Critical-Care Doctor",
    text: "A doctor can accompany patients who require a higher level of medical supervision during transit. The doctor can monitor the patient's condition and provide appropriate medical attention according to the patient's requirements.",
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
    title: "Trained Critical-Care Nurse",
    text: "A trained nurse can provide bedside care, monitor vital signs, administer prescribed medications, assist with IV support, and provide continuous assistance throughout the ICU Train Ambulance from Thiruvananthapuram.",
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
    text: "Transfer attendants assist with stretcher handling, patient movement, railway boarding and deboarding, and coordination between road ambulance services and railway transportation.",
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
    text: "Our coordination team manages railway arrangements, ambulance connections, medical-team coordination, and family communication to keep the Train Ambulance transfer from Thiruvananthapuram organized from pickup to destination.",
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
    "Thiruvananthapuram to Chennai Train Ambulance",
    "A medically supported rail transfer for patients travelling to Chennai for specialized treatment, surgery, oncology care, cardiac services, neurological treatment, or continued hospital care.",
  ],
  [
    "Thiruvananthapuram to Vellore Train Ambulance",
    "A coordinated medical transfer for patients travelling to Vellore for specialized treatment and follow-up care, with medical support arranged according to the patient's condition.",
  ],
  [
    "Thiruvananthapuram to Bengaluru Train Ambulance",
    "A planned Rail Ambulance from Thiruvananthapuram for patients travelling to Bengaluru for specialist consultations, advanced treatment, surgery, rehabilitation, or continued medical care.",
  ],
  [
    "Thiruvananthapuram to Hyderabad Train Ambulance",
    "A long-distance medical railway transfer for patients travelling to Hyderabad for specialized treatment, surgery, oncology care, cardiac services, or continued medical management.",
  ],
  [
    "Thiruvananthapuram to Kochi Train Ambulance",
    "A medically supported railway transfer for patients travelling to Kochi for specialist treatment, surgery, consultations, rehabilitation, or continued hospital care.",
  ],
  [
    "Thiruvananthapuram to Mumbai Train Ambulance",
    "A medically supervised long-distance transfer for patients travelling to Mumbai for advanced treatment, oncology services, cardiac care, surgery, rehabilitation, or specialist consultations.",
  ],
  [
    "Thiruvananthapuram to Pune Train Ambulance",
    "A coordinated railway transfer for patients travelling to Pune for specialist care, rehabilitation, surgery, consultations, or post-operative treatment.",
  ],
  [
    "Thiruvananthapuram to Delhi Train Ambulance",
    "A long-distance Train Ambulance from Thiruvananthapuram for patients travelling to Delhi for advanced healthcare, specialist consultations, surgery, oncology treatment, or complex medical management.",
  ],
  [
    "Thiruvananthapuram to Ahmedabad Train Ambulance",
    "A medically supported rail transfer for patients travelling to Ahmedabad for specialized treatment, surgery, consultations, cardiac care, or continued hospital management.",
  ],
  [
    "Thiruvananthapuram to Kolkata Train Ambulance",
    "A long-distance ICU Train Ambulance route from Thiruvananthapuram for patients requiring medically supervised travel to Kolkata for specialized treatment, oncology care, surgery, or continued medical support.",
  ],
];

const BOOKING = [
  [
    "1. Call or WhatsApp Us",
    "Share the patient's medical condition, current hospital or home location in Thiruvananthapuram, destination city, and important transfer details with our coordination team.",
  ],
  [
    "2. Get Your Transfer Plan & Quote",
    "Our team reviews the patient's medical needs, destination, railway requirements, equipment, and medical staff before preparing the transfer plan and Train Ambulance Cost.",
  ],
  [
    "3. Confirm & Prepare",
    "After confirmation, our team coordinates medical documents, railway arrangements, ambulance pickup, medical escort, equipment, and journey scheduling.",
  ],
  [
    "4. Bedside-to-Bedside Transfer",
    "The patient is picked up from the hospital or home in Thiruvananthapuram, transferred to the railway station by road ambulance, assisted during boarding, medically supported throughout the Rail Ambulance journey, and transferred by destination-side ambulance to the receiving hospital.",
  ],
];

const FACTORS = [
  [
    "01",
    "Distance & Destination City",
    "The journey distance can influence the overall Train Ambulance Charges from Thiruvananthapuram. Longer routes may require additional travel time and medical and transportation resources.",
  ],
  [
    "02",
    "Railway Accommodation & Patient Setup",
    "The accommodation required for the patient can affect the transfer quotation. Stretcher arrangements, available space, privacy, and the medical setup required during the journey are considered when planning the Rail Ambulance from Thiruvananthapuram.",
  ],
  [
    "03",
    "Medical Team & Level of Care",
    "The patient's condition determines the medical assistance required during transit. Depending on the case, the transfer may require a trained attendant, nurse, critical-care nurse, or doctor for medical supervision.",
  ],
  [
    "04",
    "ICU Equipment & Medical Supplies",
    "The equipment required for an ICU Train Ambulance from Thiruvananthapuram can influence the final cost. Ventilator support, oxygen, cardiac monitoring, infusion pumps, suction equipment, emergency supplies, and other patient-specific requirements are considered.",
  ],
  [
    "05",
    "Road Ambulance & Transfer Distance",
    "Road ambulance services may be required between the patient's hospital or home and the railway station, followed by another transfer at the destination. Ambulance type, distance, and medical requirements can therefore contribute to the final Train Ambulance Charges from Thiruvananthapuram.",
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
  "Thiruvananthapuram City",
  "Thampanoor",
  "Pattom",
  "Kowdiar",
  "Vazhuthacaud",
  "Kesavadasapuram",
  "Ulloor",
  "Medical College",
  "Kumarapuram",
  "Peroorkada",
  "Sreekariyam",
  "Kazhakkoottam",
  "Technopark",
  "Pettah",
  "Poojappura",
  "Jagathy",
  "Palayam",
  "Statue",
  "Karamana",
  "Nemom",
  "Neyyattinkara",
  "Attingal",
  "Nedumangad",
  "Kovalam",
  "Vizhinjam",
];

const FAQS = [
  [
    "1. What is a Train Ambulance Service in Thiruvananthapuram?",
    "A Train Ambulance Service in Thiruvananthapuram is a medically supported railway transfer for patients travelling from Thiruvananthapuram to another city for treatment or continued medical care. Depending on the patient's condition, it can include a stretcher, oxygen, monitoring equipment, medical attendants, and road ambulance support.",
  ],
  [
    "2. Who can use an ICU Train Ambulance from Thiruvananthapuram?",
    "Patients who require medical observation or critical-care support during a long-distance railway journey may be considered for an ICU Train Ambulance from Thiruvananthapuram. The level of support depends on the patient's condition and treating doctor's recommendation.",
  ],
  [
    "3. How much does a Train Ambulance from Thiruvananthapuram cost?",
    "The Train Ambulance Cost in Thiruvananthapuram depends on the destination, journey distance, railway accommodation, patient's condition, medical team, equipment, and road ambulance requirements. A customized quotation can be prepared after reviewing the patient's transfer needs.",
  ],
  [
    "4. Which cities can I travel to by Rail Ambulance from Thiruvananthapuram?",
    "A Rail Ambulance from Thiruvananthapuram can be planned to several cities depending on railway connectivity and availability. Possible destinations include Chennai, Vellore, Bengaluru, Kochi, Hyderabad, Mumbai, Pune, Delhi, Ahmedabad, Kolkata, and other cities across India.",
  ],
  [
    "5. Does Train Ambulance Service in Thiruvananthapuram include road ambulance pickup?",
    "Yes. Road ambulance support can be coordinated to transfer the patient from a home, hospital, or care facility in Thiruvananthapuram to the railway station. Destination-side ambulance support can also be arranged to complete the transfer to the receiving hospital.",
  ],
  [
    "6. Can a doctor or nurse accompany the patient?",
    "Yes. Medical escorts can be arranged according to the patient's condition and required level of care. Depending on the case, the accompanying team may include a trained nurse, critical-care doctor, or medical attendant.",
  ],
  [
    "7. What equipment is available in an ICU Train Ambulance?",
    "The medical equipment depends on the patient's requirements and may include a ventilator, oxygen supply, multi-parameter monitor, infusion or syringe pumps, suction equipment, emergency medicines, and patient-transfer equipment.",
  ],
  [
    "8. How can I book a Train Ambulance Service in Thiruvananthapuram?",
    "To arrange a Train Ambulance Service in Thiruvananthapuram, provide the patient's medical condition, current hospital or home location, destination city, and transfer requirements by phone or WhatsApp. Our team can assess the requirements, coordinate railway and ambulance arrangements, and provide the Train Ambulance Price before confirmation.",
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
  alternateName: "Humancare Train Ambulance Service Thiruvananthapuram",
  description:
    "Book Train Ambulance Service in Thiruvananthapuram with ICU support, medical escorts, oxygen, ventilator, and bed-to-bed patient transfers across India.",
  url: CONTACT.pageUrl,
  image: `${CONTACT.domain}/images/og-train-ambulance-siliguri.jpg`,
  logo: `${CONTACT.domain}/images/logo.png`,
  telephone: CONTACT.phoneDisplay,
  email: CONTACT.email,
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Thiruvananthapuram Railway Station Area",
    addressLocality: "Thiruvananthapuram",
    addressRegion: "Kerala",
    postalCode: "695001",
    addressCountry: "IN",
  },
  geo: { "@type": "GeoCoordinates", latitude: 8.5241, longitude: 76.9366 },
  areaServed: [
    { "@type": "City", name: "Thiruvananthapuram" },
    { "@type": "AdministrativeArea", name: "Kerala" },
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
  name: "Train Ambulance Service in Thiruvananthapuram",
  description:
    "Train Ambulance in Thiruvananthapuram — Critical Care Support for Long-Distance Patient Transfers.",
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
      name: "Thiruvananthapuram",
      item: CONTACT.pageUrl,
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Train Ambulance Service in Thiruvananthapuram",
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
      <title>Train Ambulance Service in Thiruvananthapuram | ICU Rail Ambulance</title>
      <meta
        name="description"
        content="Book Train Ambulance Service in Thiruvananthapuram with ICU support, medical escorts, oxygen, ventilator, and bed-to-bed patient transfers across India."
      />
      <meta
        name="keywords"
        content="train ambulance service in Thiruvananthapuram, train ambulance in Thiruvananthapuram, rail ambulance Thiruvananthapuram, patient transfer Thiruvananthapuram, ICU train ambulance Thiruvananthapuram"
      />
      <meta
        name="robots"
        content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
      />
      <meta name="googlebot" content="index, follow" />
      <link rel="canonical" href={CONTACT.pageUrl} />
      <meta name="author" content={CONTACT.brand} />
      <meta name="language" content="en-IN" />
      <meta name="geo.region" content="IN-KL" />
      <meta name="geo.placename" content="Thiruvananthapuram" />
      <meta name="geo.position" content="8.5241;76.9366" />
      <meta name="ICBM" content="8.5241, 76.9366" />
      <meta name="theme-color" content="#163B6D" />
      <link rel="icon" type="image/webp" href={FAVICON} />
      <link rel="apple-touch-icon" href={FAVICON} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={CONTACT.brand} />
      <meta
        property="og:title"
        content="Train Ambulance Service in Thiruvananthapuram | ICU Rail Ambulance"
      />
      <meta
        property="og:description"
        content="Book Train Ambulance Service in Thiruvananthapuram with ICU support, medical escorts, oxygen, ventilator, and bed-to-bed patient transfers across India."
      />
      <meta property="og:url" content={CONTACT.pageUrl} />
      <meta property="og:image" content={ogImg} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta
        property="og:image:alt"
        content="Train Ambulance Service in Thiruvananthapuram - Humancare Train Ambulance"
      />
      <meta property="og:locale" content="en_IN" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta
        name="twitter:title"
        content="Train Ambulance Service in Thiruvananthapuram | ICU Rail Ambulance"
      />
      <meta
        name="twitter:description"
        content="Book Train Ambulance Service in Thiruvananthapuram with ICU support, medical escorts, oxygen, ventilator, and bed-to-bed patient transfers across India."
      />
      <meta name="twitter:image" content={ogImg} />
      <meta
        name="twitter:image:alt"
        content="Train Ambulance Service in Thiruvananthapuram - Humancare Train Ambulance"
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
function Thiruvananthapuram() {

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
                    <a href={CONTACT.pageUrl}>Thiruvananthapuram</a>
                  </li>
                  <li aria-current="page">
                    Train Ambulance Service in Thiruvananthapuram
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
                    Train Ambulance Service in Thiruvananthapuram — ICU-Equipped Rail
                    Transfers for Critical Patients
                  </h1>
                  <p className="kl-hero-sub">
                    When a patient in Thiruvananthapuram needs to travel to another city
                    for advanced treatment, specialist consultation, surgery,
                    rehabilitation, or continued medical care, long-distance
                    transportation needs to be planned around the patient’s
                    medical condition. Humancare provides Train Ambulance Service
                    in Thiruvananthapuram with medical arrangements including
                    oxygen support, ventilator assistance, cardiac monitoring,
                    and trained medical attendants. From hospital or home pickup
                    to railway boarding and destination-side ambulance support,
                    we coordinate the journey as a complete bed-to-bed patient
                    transfer.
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
                      alt="Train Ambulance in Thiruvananthapuram — Critical Care Support for Long-Distance Patient Transfers"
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
                    WHAT IS A TRAIN AMBULANCE SERVICE IN Thiruvananthapuram
                  </span>
                  <h2>
                    What Makes a Train Ambulance Service in Thiruvananthapuram a
                    Practical Choice for Patient Transfer?
                  </h2>
                  <p>
                    Thiruvananthapuram is a major healthcare center in Kerala,
                    with patients from the capital city and surrounding districts
                    travelling for specialized treatment, surgery, rehabilitation,
                    and long-term medical care. When a patient needs to travel a
                    considerable distance while continuing to receive medical
                    assistance, ordinary railway travel may not provide the
                    required level of support. A Train Ambulance Service in
                    Thiruvananthapuram provides a planned option for patients who
                    are medically suitable for rail transportation.
                  </p>
                  <p>
                    A Rail Ambulance Service in Thiruvananthapuram can be organized
                    according to the patient’s individual medical requirements.
                    Depending on the case, the setup may include a stretcher,
                    oxygen supply, cardiac monitoring, ventilator support,
                    infusion equipment, suction equipment, and emergency medical
                    supplies. Trained medical personnel can accompany the
                    patient throughout the railway journey.
                  </p>
                  <p>
                    For patients requiring closer observation or critical-care
                    support, an ICU Train Ambulance in Thiruvananthapuram can be
                    planned with suitable equipment and medical supervision. Depending on the
                    patient’s condition, the setup may include ventilator
                    assistance, oxygen, continuous vital monitoring, nursing
                    care, infusion support, and other necessary equipment.
                  </p>
                  <p>
                    A Train Ambulance from Thiruvananthapuram can also connect road and
                    railway transportation into one coordinated transfer. Road
                    ambulance pickup can be arranged from the patient’s home or
                    hospital, followed by railway transportation and destination-side
                    ambulance support to complete the journey to the receiving
                    hospital.
                  </p>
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
                      alt="Medical team assisting patient for rail transfer in Thiruvananthapuram"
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
                <h2>
                  Coordinated Medical Support for Thiruvananthapuram Patient Transfers
                </h2>
                <p>
                  A long-distance medical transfer involves multiple stages, from
                  initial pickup and railway boarding to onboard medical support
                  and final hospital transfer. Our team coordinates these
                  requirements to organize a structured Train Ambulance Service in
                  Thiruvananthapuram around the patient’s condition and destination.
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
                  ICU Train Ambulance Equipment for Thiruvananthapuram Patient Transfers
                </h2>
                <p>
                  The onboard medical setup needs to match the patient’s condition
                  and level of support required during transit. Our ICU Train
                  Ambulance Service in Thiruvananthapuram can include essential
                  critical-care equipment selected according to the individual
                  transfer requirements.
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
                  Medical Professionals Supporting Your Thiruvananthapuram Train
                  Transfer
                </h2>
                <p>
                  Every Train Ambulance Service in Thiruvananthapuram is planned according
                  to the patient’s medical condition, journey distance, and
                  required level of support. The appropriate medical team can
                  accompany the patient while our coordination staff manages the
                  railway and ambulance arrangements.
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
                    Thiruvananthapuram
                  </h2>
                  <p>
                    A Train Ambulance Service in Thiruvananthapuram can be planned for
                    patients with different medical conditions and mobility
                    requirements. The patient's condition is reviewed before
                    travel so suitable medical equipment, personnel, and
                    transportation support can be arranged.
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
                    If a patient's condition is not listed above, our medical
                    coordination team can review the case and discuss the
                    appropriate transportation arrangement. Depending on the
                    patient's requirements, this may include an ICU Train
                    Ambulance from Thiruvananthapuram, medical escort, oxygen support,
                    or another suitable patient-transfer option.
                  </p>
                </div>
                <div>
                  <div className="kl-img-slot">
                    <img
                      src={train4}
                      alt="ICU equipped train ambulance setup for transfers from Thiruvananthapuram"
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
                <h2>Train Ambulance Routes From Thiruvananthapuram</h2>
                <p>
                  Humancare can coordinate Train Ambulance routes from
                  Thiruvananthapuram according to the patient's destination, medical
                  condition, railway connectivity, and journey requirements.
                  Commonly relevant destination routes include:
                </p>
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
                  Book a Train Ambulance from Thiruvananthapuram in 4 Simple Steps
                </h2>
                <p>
                  We simplify the Train Ambulance Service in Thiruvananthapuram booking
                  process by coordinating medical, railway, and road ambulance
                  requirements around the patient's journey.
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
                  <h2>What Affects Train Ambulance Pricing from Thiruvananthapuram?</h2>
                  <p>
                    The Train Ambulance Cost in Thiruvananthapuram varies because every
                    patient transfer has different medical and travel
                    requirements. The final Train Ambulance Price can depend on
                    the destination, railway accommodation, patient's condition,
                    medical team, equipment, and road ambulance arrangements.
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
                      alt="Cost calculation factors for train ambulance in Thiruvananthapuram"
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
                <h2>Service Areas Around Thiruvananthapuram</h2>
                <p>
                  Our road ambulance coordination can support patient pickup and
                  drop-off around Thiruvananthapuram before and after a Train Ambulance
                  Service in Thiruvananthapuram, helping connect the patient's home or
                  hospital with the railway station and receiving hospital at
                  the destination.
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
            title={"Frequently Asked Questions About Train Ambulance in Thiruvananthapuram"}
            description="Answers about train ambulance support in Thiruvananthapuram, including medical care, booking, routes, and patient transfers."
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
              <h2>Need a Train Ambulance from Thiruvananthapuram?</h2>
              <p
                className="kl-mt-8"
                style={{ maxWidth: "64ch", marginInline: "auto" }}
              >
                Tell us the patient's condition, pickup hospital or residence in
                Thiruvananthapuram, and destination. Our medical transfer coordinators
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

export default Thiruvananthapuram;
