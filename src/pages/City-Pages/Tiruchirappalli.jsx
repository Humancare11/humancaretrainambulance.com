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
    "https://www.humancaretrainambulance.com/india/tamil-nadu/train-ambulance-service-in-tiruchirappalli",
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
  "Pre-travel medical assessment and transfer planning",
  "Railway arrangements based on patient mobility and travel requirements",
  "Medical escort and equipment selected according to the patient's condition",
  "Road ambulance coordination from the pickup point to the railway station and destination hospital",
];

const WHY_US = [
  {
    tone: "",
    icon: <IconShield />,
    title: "Medical Review Before Departure",
    text: "Before arranging the journey, the patient's medical condition, current treatment, mobility, reports, pickup location and destination requirements can be reviewed. This information helps determine the type of support required during transportation.",
  },
  {
    tone: "kl-accent",
    icon: <IconBolt />,
    title: "Railway Arrangement Based on Patient Requirements",
    text: "Railway arrangements are planned according to the patient's mobility, stretcher requirements, expected journey duration, and available travel options. The patient's comfort and ability to remain safely positioned during the journey are considered.",
  },
  {
    tone: "kl-gold",
    icon: <IconPin />,
    title: "Medical Supervision During the Journey",
    text: "Depending on the patient's condition, a trained attendant, nurse or doctor can accompany the patient. The level of supervision can include routine observation, prescribed care, medication assistance and other required support.",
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
    title: "Ground Ambulance at Both Ends",
    text: "Road ambulance transportation can be coordinated from the patient's home or hospital in Tiruchirappalli to the railway station. At the destination, another ambulance can transfer the patient from the railway station to the receiving hospital or healthcare facility.",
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
    title: "Communication With Hospitals and Family",
    text: "The pickup facility, receiving hospital and family members may need to coordinate around the patient's transfer. Humancare can assist with communication and movement planning between the relevant parties.",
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
    title: "Individualised Medical Transfer Plan",
    text: "The medical escort, equipment, patient-handling arrangements and ambulance support are selected according to the patient's specific needs. Each Tiruchirappalli train ambulance transfer can therefore be planned separately rather than using one standard arrangement.",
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
    title: "Portable Ventilator Support",
    text: "Patients who require breathing assistance may need portable ventilator support during transportation. Such arrangements are subject to medical assessment and the suitability of the patient for railway travel.",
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
    title: "Patient Monitoring Equipment",
    text: "Monitoring equipment may be used to observe parameters such as pulse rate, blood pressure, oxygen saturation and other vital signs during the journey, depending on the patient's requirements.",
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
    title: "Portable Oxygen Arrangement",
    text: "Patients who require supplemental oxygen may travel with an appropriate portable oxygen arrangement. The required supply depends on the prescribed oxygen requirement and expected duration of travel.",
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
    title: "Infusion and Syringe Pump Facilities",
    text: "Patients receiving controlled medication or fluids may require infusion pumps or syringe pumps during transportation. These can be arranged when prescribed and medically necessary.",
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
    title: "Airway Care Equipment",
    text: "Patients with airway or secretion-management requirements may need suction equipment and other airway-care supplies as part of their medical transfer arrangement.",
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
    title: "Essential Medical Supplies",
    text: "The accompanying medical team can carry routine and emergency medical supplies relevant to the patient's treatment plan and anticipated needs during the journey.",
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
    title: "Stretcher and Patient Movement Equipment",
    text: "Patients with limited mobility may require stretcher support and transfer aids while moving between the hospital, road ambulance, railway platform and train compartment.",
  },
];

const TEAM = [
  {
    icon: <IconUser />,
    title: "Critical-Care Doctor",
    text: "A doctor with appropriate critical-care experience may accompany patients who require closer medical supervision, frequent assessment or advanced support during transportation.",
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
    title: "Registered Nurse",
    text: "A nurse can assist with vital monitoring, prescribed medication, patient positioning and routine nursing requirements throughout the journey.",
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
    title: "Medical Patient Attendant",
    text: "A trained attendant can provide assistance with patient comfort, movement, basic care and other non-critical requirements during the railway transfer.",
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
    title: "Ambulance Transfer Staff",
    text: "Ambulance personnel can assist with stretcher movement, boarding, disembarkation and patient transfers between the Tiruchirappalli pickup location, railway station and receiving facility.",
  },
];

const PATIENTS = [
  "Patients recovering following major surgery",
  "Patients travelling to another city for specialised treatment",
  "Patients requiring extended hospital-based care",
  "Patients travelling for specialist assessment or second opinion",
  "Patients recovering following cardiac procedures",
  "Patients with stroke or neurological conditions",
  "Patients receiving cancer or oncology treatment",
  "Patients recovering from orthopaedic procedures or trauma",
  "Patients requiring kidney-care or dialysis-related transportation",
  "Elderly patients needing assistance during long-distance travel",
  "Patients with restricted mobility or prolonged bed rest",
  "Patients transferred after completing hospital treatment",
  "Patients travelling to rehabilitation centres",
  "Patients returning to their hometown after treatment",
  "Deceased patient transportation",
];

const ROUTES = [
  [
    "Tiruchirappalli to Chennai",
    "A train ambulance from Tiruchirappalli to Chennai may be arranged for patients travelling for specialised treatment, surgery, specialist consultation, rehabilitation or continued hospital care.",
  ],
  [
    "Tiruchirappalli to Coimbatore",
    "Patients travelling from Tiruchirappalli to Coimbatore may require medically supported railway transportation for specialist treatment, follow-up care, rehabilitation or hospital admission.",
  ],
  [
    "Tiruchirappalli to Madurai",
    "A supported transfer from Tiruchirappalli to Madurai can be considered for patients requiring medical consultation, planned treatment or continued healthcare support.",
  ],
  [
    "Tiruchirappalli to Bengaluru",
    "Patients travelling to Bengaluru may require medical assistance during the journey for specialised procedures, long-term treatment, rehabilitation or further evaluation.",
  ],
  [
    "Tiruchirappalli to Kochi",
    "A train ambulance from Tiruchirappalli to Kochi may support patients travelling for specialised medical services, planned treatment or continued hospital care.",
  ],
  [
    "Tiruchirappalli to Hyderabad",
    "Patients travelling to Hyderabad for advanced or specialised treatment can have medical escort and road ambulance support coordinated with the railway journey.",
  ],
  [
    "Tiruchirappalli to Pune",
    "A long-distance transfer from Tiruchirappalli to Pune may be arranged for patients requiring specialist treatment, rehabilitation or continued medical supervision.",
  ],
  [
    "Tiruchirappalli to Mumbai",
    "Patients travelling to Mumbai for advanced healthcare services may require supported railway transportation with appropriate medical assistance throughout the journey.",
  ],
  [
    "Tiruchirappalli to Delhi",
    "A medically supported journey from Tiruchirappalli to Delhi may be considered for patients travelling for specialist treatment, planned procedures or continued hospital care.",
  ],
  [
    "Tiruchirappalli to Ahmedabad",
    "Patients travelling to Ahmedabad for specialised treatment or follow-up care can have the railway journey coordinated with appropriate medical escort and road ambulance arrangements.",
  ],
];

const BOOKING = [
  [
    "Share the Patient's Medical and Travel Details",
    "Provide the patient's current condition, medical reports, Tiruchirappalli pickup location, current hospital details, destination and preferred travel date.",
  ],
  [
    "Discuss the Required Medical Support",
    "The patient's mobility, oxygen requirement, monitoring needs, medications and required medical escort can be discussed so that the appropriate level of support can be planned.",
  ],
  [
    "Organise Railway and Ground Transportation",
    "The railway journey can be coordinated together with patient handling and road ambulance transportation between the Tiruchirappalli pickup point, railway station and destination hospital.",
  ],
  [
    "Confirm the Transfer Plan",
    "Once the medical support, travel arrangements and transportation requirements are confirmed, the transfer can be coordinated with the relevant hospitals, family members and transportation teams.",
  ],
];

const FACTORS = [
  [
    "01",
    "Distance Between Tiruchirappalli and the Destination",
    "The distance to the receiving city can influence the overall train ambulance cost. Longer journeys may require extended medical supervision and additional travel planning.",
  ],
  [
    "02",
    "Railway and Patient-Space Requirements",
    "The railway arrangement, patient-space requirements, stretcher needs and available travel facilities can influence the final train ambulance price.",
  ],
  [
    "03",
    "Required Medical Escort",
    "The level of medical supervision can affect the charges. A patient may require an attendant, nurse, doctor or higher-level medical supervision depending on the clinical condition.",
  ],
  [
    "04",
    "Medical Equipment and Support",
    "Oxygen facilities, patient monitoring, ventilator support, infusion pumps and other medical equipment may add to the overall transportation cost depending on what the patient requires.",
  ],
  [
    "05",
    "Pickup and Destination Ambulance",
    "Road ambulance transportation from the patient's Tiruchirappalli location to the railway station and from the destination railway station to the receiving facility can form part of the final train ambulance charges.",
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
  "Tiruchirappalli City", "Cantonment", "Srirangam", "Thillai Nagar",
  "Woraiyur", "Tennur", "K.K. Nagar", "Puthur", "Thillai Nagar",
  "Ariyamangalam", "Golden Rock", "Crawford", "Edamalaipatti Pudur",
  "Airport Area", "Somarasampettai", "Manikandam", "Thuvakudi",
  "Manapparai", "Lalgudi", "Samayapuram", "Musiri", "Thuraiyur",
  "Manachanallur",
];

const FAQS = [
  [
    "1.     WHEN IS TRAIN AMBULANCE TRAVEL FROM KOLHAPUR SUITABLE FOR A PATIENT??",
    "A train ambulance service in Tiruchirappalli provides medically supported railway transportation for patients who cannot travel independently and need assistance during a long-distance journey. Medical personnel, equipment and road ambulance transportation can be arranged according to the patient's needs.",
  ],
  [
    "2. How can I arrange a train ambulance from Tiruchirappalli?",
    "You can provide the patient's medical condition, pickup location, destination, travel date and required medical assistance. The transportation team can then assess the requirements and coordinate the railway and ambulance arrangements.",
  ],
  [
    "3. What is the train ambulance price from Tiruchirappalli?",
    "The train ambulance price depends on the destination, railway arrangement, medical escort, equipment and road ambulance requirements. A quotation can be prepared after reviewing the patient's specific transfer requirements.",
  ],
  [
    "4. What factors affect train ambulance charges?",
    "Train ambulance charges may depend on journey distance, patient-space requirements, railway arrangements, medical staff, equipment and road ambulance transportation at the pickup and destination locations.",
  ],
  [
    "5. Can a patient travel from Tiruchirappalli to Chennai by train ambulance?",
    "A patient may travel from Tiruchirappalli to Chennai by train ambulance when the patient's condition is suitable for railway transportation. The medical escort and ambulance arrangements can be planned according to the patient's requirements.",
  ],
  [
    "6. Can a doctor or nurse accompany a patient from Tiruchirappalli?",
    "Yes. Depending on the patient's medical condition and level of supervision required, a doctor, nurse or trained medical attendant can accompany the patient during the railway journey.",
  ],
  [
    "7. What equipment can be arranged in a Tiruchirappalli train ambulance?",
    "Depending on medical requirements, equipment may include portable oxygen, vital-sign monitoring devices, ventilator support, infusion pumps, airway-care supplies and patient transfer equipment.",
  ],
  [
    "8. Can a patient be picked up from a hospital in Tiruchirappalli?",
    "Yes. Road ambulance transportation can be coordinated from a hospital or residence in Tiruchirappalli to the relevant railway station. Destination-side ambulance transportation can also be arranged when required.",
  ],
  [
    "9. How quickly can a train ambulance be arranged from Tiruchirappalli?",
    "The time required depends on railway availability, destination, travel requirements, medical support and ambulance coordination. The patient's details and preferred travel date should be shared as early as possible for planning.",
  ],
  [
    "10. Is a train ambulance appropriate for critically ill patients?",
    "Railway transportation is not suitable for every critically ill patient. Medical suitability should be assessed based on the patient's condition, required level of monitoring and treating doctor's recommendation before the transfer is planned.",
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
  alternateName: "Humancare Train Ambulance Service Tiruchirappalli",
  description:
    "Arrange train ambulance service in Tiruchirappalli with medical escorts, oxygen support, patient monitoring and road ambulance coordination for long-distance medical transfers across India.",
  url: CONTACT.pageUrl,
  image: `${CONTACT.domain}/images/og-train-ambulance-siliguri.jpg`,
  logo: `${CONTACT.domain}/images/logo.png`,
  telephone: CONTACT.phoneDisplay,
  email: CONTACT.email,
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Tiruchirappalli Railway Station Area",
    addressLocality: "Tiruchirappalli",
    addressRegion: "Tamil Nadu",
    postalCode: "620001",
    addressCountry: "IN",
  },
  geo: { "@type": "GeoCoordinates", latitude: 10.7905, longitude: 78.7047 },
  areaServed: [
    { "@type": "City", name: "Tiruchirappalli" },
    { "@type": "AdministrativeArea", name: "Tamil Nadu" },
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
  name: "Train Ambulance Service in Tiruchirappalli",
  description:
    "Arrange train ambulance service in Tiruchirappalli with medical escorts, oxygen support, patient monitoring and road ambulance coordination for long-distance medical transfers across India.",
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
      name: "Tiruchirappalli",
      item: CONTACT.pageUrl,
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Train Ambulance Service in Tiruchirappalli",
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
      <title>Train Ambulance Service in Tiruchirappalli | ICU Rail Ambulance 24x7</title>
      <meta
        name="description"
        content="Arrange train ambulance service in Tiruchirappalli with medical escorts, oxygen support, patient monitoring and road ambulance coordination for long-distance medical transfers across India."
      />
      <meta
        name="keywords"
        content="train ambulance service in Tiruchirappalli, train ambulance in Tiruchirappalli, rail ambulance Tiruchirappalli, patient transfer Tiruchirappalli, ICU train ambulance Tiruchirappalli"
      />
      <meta
        name="robots"
        content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
      />
      <meta name="googlebot" content="index, follow" />
      <link rel="canonical" href={CONTACT.pageUrl} />
      <meta name="author" content={CONTACT.brand} />
      <meta name="language" content="en-IN" />
      <meta name="geo.region" content="IN-TN" />
      <meta name="geo.placename" content="Tiruchirappalli" />
      <meta name="geo.position" content="10.7905;78.7047" />
      <meta name="ICBM" content="10.7905, 78.7047" />
      <meta name="theme-color" content="#163B6D" />
      <link rel="icon" type="image/webp" href={FAVICON} />
      <link rel="apple-touch-icon" href={FAVICON} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={CONTACT.brand} />
      <meta
        property="og:title"
        content="Train Ambulance Service in Tiruchirappalli | ICU Rail Ambulance 24x7"
      />
      <meta
        property="og:description"
        content="Arrange train ambulance service in Tiruchirappalli with medical escorts, oxygen support, patient monitoring and road ambulance coordination for long-distance medical transfers across India."
      />
      <meta property="og:url" content={CONTACT.pageUrl} />
      <meta property="og:image" content={ogImg} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta
        property="og:image:alt"
        content="Train Ambulance Service in Tiruchirappalli - Humancare Train Ambulance"
      />
      <meta property="og:locale" content="en_IN" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta
        name="twitter:title"
        content="Train Ambulance Service in Tiruchirappalli | ICU Rail Ambulance 24x7"
      />
      <meta
        name="twitter:description"
        content="Arrange train ambulance service in Tiruchirappalli with medical escorts, oxygen support, patient monitoring and road ambulance coordination for long-distance medical transfers across India."
      />
      <meta name="twitter:image" content={ogImg} />
      <meta
        name="twitter:image:alt"
        content="Train Ambulance Service in Tiruchirappalli - Humancare Train Ambulance"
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
function Tiruchirappalli() {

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
                    <a href={CONTACT.pageUrl}>Tiruchirappalli</a>
                  </li>
                  <li aria-current="page">
                    Train Ambulance Service in Tiruchirappalli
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
                    Train Ambulance Service in Tiruchirappalli: Organised Medical
                    Travel for Long-Distance Patient Transfers
                  </h1>
                  <p className="kl-hero-sub">
                    In a long-distance patient transfer from Tiruchirappalli, the
                    transfer can be extremely difficult or even impossible if
                    the patient cannot travel unaided and requires medical
                    support, monitoring and care during the journey. Humancare
                    Train Ambulance makes it easy for families to organise a
                    suitable medically supported rail transfer with the use of
                    dedicated medical staff, patient monitoring, oxygen
                    support, road ambulance co-ordination etc. The transfer
                    itinerary can be planned from the patient's hospital or
                    residence in Tiruchirappalli to the receiving hospital.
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
                      alt="Train Ambulance in Tiruchirappalli — Critical Care Support for Long-Distance Patient Transfers"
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
                    WHEN IS TRAIN AMBULANCE TRAVEL FROM KOLHAPUR SUITABLE FOR A PATIENT?
                  </span>
                  <h2>
                    When Is Train Ambulance Travel from Tiruchirappalli Suitable for a
                    Patient?
                  </h2>
                  <p>
                    Patients using train ambulance from Tiruchirappalli may include
                    well patients requiring help with mobility, observation or
                    basic treatment, who are fit for travelling by train for
                    long distance treatment. The decision will be made by the
                    treating doctor who will assess the patient's condition.
                  </p>
                  <p>
                    Humancare brings together the key elements of a medically
                    supported transfer from Tiruchirappalli: patient handling, train
                    journey, medical support and ambulance transfer on both
                    sides. This can help families who need to send a patient
                    from Tiruchirappalli to a different city for specialised treatment,
                    further investigations, admission, rehabilitation or return
                    journey in supervision.
                  </p>
                  <p>
                    The type of support arranged depends on the patient's
                    condition, journey duration, destination, and level of
                    medical supervision required.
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
                      alt="Medical team assisting patient for rail transfer in Tiruchirappalli"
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
                <span className="kl-eyebrow">HOW HUMANCARE COORDINATES PATIENT TRANSFERS FROM KOLHAPUR</span>
                <h2>How Humancare Coordinates Patient Transfers from Tiruchirappalli</h2>
                <p>
                  A medically supported railway journey requires several
                  arrangements to work together. Patient movement, railway
                  travel, medical assistance and road transportation need to
                  be planned according to the patient's individual
                  requirements. Humancare helps coordinate these parts of the
                  transfer from Tiruchirappalli.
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
                <span className="kl-eyebrow">MEDICAL SUPPORT EQUIPMENT</span>
                <h2>
                  Medical Support Equipment Used During Train Transfers from
                  Tiruchirappalli
                </h2>
                <p>
                  The equipment required during a train ambulance journey
                  depends on the patient's medical condition and the level of
                  support needed during transportation. Humancare can
                  coordinate the required equipment and medical personnel
                  according to the patient's transfer plan.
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
                <span className="kl-eyebrow">MEDICAL ESCORT OPTIONS</span>
                <h2>
                  Medical Escort Options for Tiruchirappalli Train Ambulance Services
                </h2>
                <p>
                  The medical escort is selected according to the patient's
                  condition, journey duration and the level of supervision
                  recommended for the transfer.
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
                  <span className="kl-eyebrow">PATIENTS WHO MAY REQUIRE SUPPORTED RAILWAY TRANSPORTATION</span>
                  <h2>
                    Patients Who May Require Supported Railway Transportation
                  </h2>
                  <p>
                    A train ambulance from Tiruchirappalli may be considered for
                    patients who are suitable for a prolonged railway journey
                    but require assistance during transportation. Common
                    situations may include:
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
                    The suitability of railway transportation depends on the
                    patient's medical stability, mobility, required support
                    and treating doctor's assessment. Patients requiring highly
                    urgent or intensive transportation may need another mode of
                    medical transfer.
                  </p>
                </div>
                <div>
                  <div className="kl-img-slot">
                    <img
                      src={train4}
                      alt="ICU equipped train ambulance setup for transfers from Tiruchirappalli"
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
                <h2>Train Ambulance Routes from Tiruchirappalli to Major Indian Cities</h2>
                <p>
                  Humancare can help coordinate long-distance patient transfers
                  from Tiruchirappalli to healthcare destinations across India,
                  depending on railway arrangements, patient requirements and
                  receiving-facility coordination.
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
                  How to Arrange a Train Ambulance Booking from Tiruchirappalli
                </h2>
                <p>
                  Providing complete patient and travel information in advance
                  allows the transportation requirements to be assessed and
                  coordinated more effectively.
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
                  <span className="kl-eyebrow">TRAIN AMBULANCE COST</span>
                  <h2>What Influences Train Ambulance Cost from Tiruchirappalli?</h2>
                  <p>
                    The train ambulance cost from Tiruchirappalli varies according to
                    the destination, patient's condition, journey duration and
                    level of medical assistance required. Since every patient
                    transfer has different requirements, the train ambulance
                    price cannot be determined from distance alone.
                  </p>
                  <p>
                    Train ambulance charges may include railway arrangements,
                    patient handling, medical staff, equipment and road
                    ambulance transportation. The complete requirement is
                    reviewed before preparing the quotation.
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
                      alt="Cost calculation factors for train ambulance in Tiruchirappalli"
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
                <h2>Train Ambulance Compared With Air Ambulance</h2>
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
                <h2>Areas Covered Around Tiruchirappalli</h2>
                <p>
                  Our road ambulance arrangements can support patient pickup
                  and drop-off across Tiruchirappalli and nearby locations, depending
                  on availability and the requirements of the transfer.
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
            title={"Frequently Asked Questions About Train Ambulance in Tiruchirappalli"}
            description="Answers about train ambulance support in Tiruchirappalli, including medical care, booking, routes, and patient transfers."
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
              <h2>Need a Train Ambulance from Tiruchirappalli?</h2>
              <p
                className="kl-mt-8"
                style={{ maxWidth: "64ch", marginInline: "auto" }}
              >
                Tell us the patient's condition, pickup hospital or residence in
                Tiruchirappalli, and destination. Our medical transfer coordinators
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

export default Tiruchirappalli;
