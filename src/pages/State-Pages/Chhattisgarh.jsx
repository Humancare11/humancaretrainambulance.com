import { useEffect, useRef } from "react";
import "./StateTrainAmbulancePage.css";
import { getCityPageRoute, getStateCityPages } from "../../locationPageRoutes";
import FAQSection from "../../components/FAQSection";
import heroImage from "../../assets/State-Page/state-train-ambulance-image.webp";
import doctorTeamImg from "../../assets/State-Page/medical-team-doctor.jpg";
import nurseTeamImg from "../../assets/State-Page/medical-team-nurse.jpg";
import paramedicTeamImg from "../../assets/State-Page/medical-team-paramedic.jpg";
import emtTeamImg from "../../assets/State-Page/medical-team-emt.jpg";

const teamImages = [doctorTeamImg, nurseTeamImg, paramedicTeamImg, emtTeamImg];

/* ============================================================
   DATA-DRIVEN STATE CONFIG
   
   ============================================================ */
const pageData = {
  "state": "Chhattisgarh",
  "slug": "train-ambulance-service-in-chhattisgarh",
  "metaTitle": "Train Ambulance Service in Chhattisgarh | Humancare",
  "metaDescription": "Book a train ambulance service in Chhattisgarh with 24/7 medical support, ICU equipment, trained medical teams and coordinated patient transfers across India.",
  "heroText": "Arrange a medically supported journey for patients who need safe long-distance transportation across Chhattisgarh and beyond. Humancare offers 24/7 train ambulance services with ICU-level medical support, essential life-support equipment, and trained healthcare professionals to help patients travel comfortably and safely by rail. From critical care transfers to non-emergency medical transportation, our team coordinates the journey from hospital pickup to final destination.",
  "introParagraphs": [
    "Patients often need to travel between cities for advanced treatment, specialist consultations, rehabilitation, or continued hospital care. When a patient cannot safely travel by a regular train, a train ambulance service in Chhattisgarh provides a medically supported alternative for long-distance transportation.",
    "Humancare coordinates ICU train ambulance transfers for patients who need medical supervision throughout their journey. Depending on the patient's condition, the transfer can include trained doctors, nurses, paramedics, monitoring equipment, oxygen support, and other essential medical facilities. Our team coordinates the medical transfer so families can focus on the patient's care rather than managing the logistics of a long-distance journey."
  ],
  "introHighlights": [
    "Suitable for long-distance patient transfers across India",
    "Continuous medical supervision throughout the journey",
    "ICU-level equipment and essential life-support facilities",
    "Suitable for critical and non-critical patient transportation",
    "Medical team support based on the patient's condition",
    "Coordinated transfer from hospital or home to the destination hospital"
  ],
  "whyIntro": "For patients who need to travel long distances for specialized treatment or continued medical care, a train ambulance can provide a practical alternative to road transportation. Humancare coordinates medically supported rail transfers across Chhattisgarh and to destinations throughout India.",
  "whyChoose": [
    {
      "icon": "rupee",
      "title": "1. Designed for Long-Distance Transfers",
      "body": "Train ambulance transportation is suitable for patients who may need to travel between cities or across states for medical treatment while requiring appropriate care during the journey."
    },
    {
      "icon": "monitor",
      "title": "2. Continuous Medical Supervision",
      "body": "Trained medical professionals can accompany the patient throughout the journey, providing monitoring and medical assistance according to the patient's condition and transfer requirements."
    },
    {
      "icon": "cross",
      "title": "3. ICU-Level Medical Support",
      "body": "Our ICU train ambulance arrangements can include essential equipment such as oxygen support, patient monitors, infusion pumps and other critical-care facilities based on the patient's medical needs."
    },
    {
      "icon": "bed",
      "title": "4. Comfortable Rail Journey",
      "body": "Rail transportation can offer a more practical option for certain patients requiring long-distance travel, particularly when a road ambulance journey may be prolonged or physically demanding."
    },
    {
      "icon": "rail",
      "title": "5. End-to-End Transfer Coordination",
      "body": "Humancare helps coordinate the medical transfer, including ambulance connectivity, railway arrangements, medical team deployment and coordination with the receiving hospital."
    },
    {
      "icon": "route",
      "title": "6. Door-to-Door Medical Transfer",
      "body": "The journey can be coordinated from the patient's current location to the destination hospital, connecting ground ambulance services with the rail ambulance service for a smoother transfer."
    }
  ],
  "servicesIntro": "Every patient transfer is planned according to the patient's medical condition, travel distance, and level of care required.",
  "services": [
    {
      "tag": "ICU",
      "title": "1. ICU Train Ambulance",
      "body": "For patients requiring intensive medical support and continuous monitoring during long-distance rail transportation."
    },
    {
      "tag": "CRITICAL",
      "title": "2. Critical Patient Transfer",
      "body": "Medically supervised rail transfers for patients whose condition requires careful monitoring and appropriate support throughout the journey."
    },
    {
      "tag": "NON-EMERGENCY",
      "title": "3. Non-Emergency Patient Transfer",
      "body": "A coordinated train ambulance service for stable patients who need medical assistance while travelling to another city or state."
    },
    {
      "tag": "VENTILATOR",
      "title": "4. Ventilator Patient Transfer",
      "body": "Specialized transportation arrangements for ventilator-dependent patients, with suitable medical equipment and trained healthcare professionals."
    },
    {
      "tag": "OXYGEN",
      "title": "5. Oxygen-Supported Transfer",
      "body": "Rail transportation with oxygen support for patients who require supplemental oxygen during their journey."
    },
    {
      "tag": "CARDIAC",
      "title": "6. Cardiac Patient Transfer",
      "body": "Medically supervised transfers for patients with cardiac conditions who require monitoring and appropriate support while travelling."
    },
    {
      "tag": "POST-SURGERY",
      "title": "7. Post-Surgery Patient Transfer",
      "body": "Safe and coordinated transportation for patients travelling after surgery when long-distance travel requires medical assistance."
    },
    {
      "tag": "BEDRIDDEN",
      "title": "8. Bedridden Patient Transfer",
      "body": "Comfort-focused rail ambulance transportation for patients with limited mobility who need assistance throughout the journey."
    },
    {
      "tag": "PEDIATRIC",
      "title": "9. Pediatric Patient Transfer",
      "body": "Specialized medical transportation arrangements for children who require supervision and appropriate support during rail travel."
    },
    {
      "tag": "INTER-STATE",
      "title": "10. Inter-State Patient Transfer",
      "body": "Train ambulance services across Chhattisgarh and beyond for patients travelling between states for specialized treatment or continued care."
    },
    {
      "tag": "HOSPITAL",
      "title": "11. Hospital-to-Hospital Transfer",
      "body": "Coordinated medical transportation between hospitals, including ground ambulance connectivity at the origin and destination."
    },
    {
      "tag": "RETURN",
      "title": "12. Regularized / Return Transfer",
      "body": "Planned medical transportation for patients who need to return to their home city after completing treatment or reaching a stable stage of recovery."
    }
  ],
  "teamIntro": "The medical team is selected according to the patient’s condition and required level of care, providing appropriate clinical support throughout the train journey.",
  "team": [
    {
      "role": "1. MD / Emergency Medical Doctor",
      "body": "Provides medical supervision during the transfer, monitors the patient’s condition, and responds to changes that may require immediate attention."
    },
    {
      "role": "2. Critical Care Nurse",
      "body": "Provides continuous bedside care, monitors vital signs, administers prescribed medications, and supports patients requiring critical-care assistance."
    },
    {
      "role": "3. Paramedic",
      "body": "Assists with patient monitoring, medical equipment, oxygen support, and other essential care throughout the rail ambulance journey."
    },
    {
      "role": "4. Emergency Medical Technician",
      "body": "Supports the medical team with patient handling, emergency response, equipment management, and safe coordination during the transfer."
    }
  ],
  "processIntro": "From the initial medical assessment to final hospital handover, every train ambulance booking in Chhattisgarh is coordinated around the patient's condition, travel requirements, and level of medical support needed.",
  "process": [
    {
      "code": "01.",
      "title": "Patient Assessment",
      "body": "Our medical team reviews the patient's condition, mobility, treatment needs, and required level of support for the journey."
    },
    {
      "code": "02.",
      "title": "Route Planning",
      "body": "The team evaluates the railway route, travel distance, boarding point, destination, and required ground ambulance connections."
    },
    {
      "code": "03.",
      "title": "Medical Setup",
      "body": "Based on the patient's condition, the required ICU equipment, oxygen support, monitoring devices, and medical team are arranged."
    },
    {
      "code": "04.",
      "title": "Ground Pickup",
      "body": "A ground ambulance transports the patient safely from the hospital or residence to the designated railway station."
    },
    {
      "code": "05.",
      "title": "Train Transfer",
      "body": "The patient begins the rail journey with the assigned medical team providing appropriate supervision and support throughout the trip."
    },
    {
      "code": "06.",
      "title": "Destination Transfer",
      "body": "After reaching the destination station, a ground ambulance transfers the patient to the receiving hospital or specified location."
    },
    {
      "code": "07.",
      "title": "Safe Handover",
      "body": "The patient is formally handed over to the receiving medical team or family member along with relevant medical information and transfer details."
    }
  ],
  "citiesIntro": "Humancare coordinates train ambulance transfers from major cities across Chhattisgarh, connecting patients with railway stations and onward medical transportation for destinations across India.",
  "cities": [
    {
      "number": "1. ",
      "city": "Raipur"
    },
    {
      "number": "2. ",
      "city": "Bhilai"
    },
    {
      "number": "3. ",
      "city": "Bilaspur"
    },
    {
      "number": "4. ",
      "city": "Durg"
    },
    {
      "number": "5. ",
      "city": "Korba"
    },
    {
      "number": "6. ",
      "city": "Rajnandgaon"
    },
    {
      "number": "7. ",
      "city": "Jagdalpur"
    },
    {
      "number": "8. ",
      "city": "Raigarh"
    },
    {
      "number": "9. ",
      "city": "Ambikapur"
    },
    {
      "number": "10. ",
      "city": "Dhamtari"
    },
    {
      "number": "11. ",
      "city": "Mahasamund"
    },
    {
      "number": "12. ",
      "city": "Kanker"
    }
  ],
  "routesIntro": "Chhattisgarh is well connected to major healthcare destinations across India, making rail transportation a practical option for selected long-distance patient transfers. Humancare coordinates train ambulance routes from Chhattisgarh with medical support, railway travel arrangements, and ground ambulance connectivity at both ends.",
  "routes": [
    [
      "Raipur",
      "Delhi",
      "01."
    ],
    [
      "Raipur",
      "Mumbai",
      "02."
    ],
    [
      "Raipur",
      "Kolkata",
      "03."
    ],
    [
      "Raipur",
      "Hyderabad",
      "04."
    ],
    [
      "Raipur",
      "Bengaluru",
      "05."
    ],
    [
      "Raipur",
      "Chennai",
      "06."
    ],
    [
      "Raipur",
      "Pune",
      "07."
    ],
    [
      "Raipur",
      "Lucknow",
      "08."
    ],
    [
      "Raipur",
      "Ahmedabad",
      "09."
    ]
  ],
  "costIntro": "There is no fixed train ambulance cost in Chhattisgarh, as every patient transfer is planned and quoted according to the patient's medical condition, journey distance, required facilities, and travel arrangements.",
  "costFactors": [
    "Distance & Route",
    "Patient’s Medical Condition",
    "Medical Equipment Required",
    "ICU-Level Requirements",
    "Medical Staff Required",
    "Coach / Berth Requirements",
    "Ground Ambulance Costs",
    "Journey Duration"
  ],
  "suitableIntro": "A train ambulance can be considered for patients who need medical support during a long-distance journey and are medically stable enough for rail transportation. Common patient categories include:",
  "suitable": [
    "Stable Critical Patients",
    "Semi-Critical Patients",
    "Bedridden Patients",
    "Elderly Patients",
    "Post-Surgery Patients",
    "Patients Requiring Oxygen Support",
    "Selected Ventilator-Dependent Patients",
    "Patients Returning Home After Treatment"
  ],
  "suitabilityDisclaimer": "Suitability for a train ambulance service in Chhattisgarh depends on the patient's current medical condition and transportation requirements. Our medical team reviews each case before confirming the appropriate transfer arrangements.",
  "safetyIntro": "Every train ambulance transfer in Chhattisgarh is planned with patient safety as a priority. Medical supervision, equipment checks, and coordinated transfers help ensure appropriate support from pickup through final handover.",
  "safety": [
    {
      "title": "1. Continuous Monitoring",
      "body": "The patient's vital signs and overall condition are monitored throughout the journey by the assigned medical team."
    },
    {
      "title": "2. Medical Supervision",
      "body": "Trained healthcare professionals accompany the patient and provide medical assistance according to the patient's condition and transfer requirements."
    },
    {
      "title": "3. Emergency Preparedness",
      "body": "The medical team carries the necessary emergency equipment and supplies to respond appropriately if the patient's condition changes during transit."
    },
    {
      "title": "4. Oxygen Support",
      "body": "Oxygen availability is arranged and monitored for patients who require supplemental oxygen during the rail journey."
    },
    {
      "title": "5. Equipment Readiness",
      "body": "Medical equipment required for the transfer is checked and prepared before departure to support a smooth and coordinated journey."
    },
    {
      "title": "6. Coordinated Handover",
      "body": "The receiving hospital or designated family member is coordinated with in advance so the patient can be transferred smoothly after reaching the destination."
    }
  ],
  "ctaText": "Get reliable medical coordination for long-distance patient transfers across Chhattisgarh and to destinations across India. Our team arranges the right train ambulance service, medical support, equipment, and ground ambulance connectivity based on the patient's needs.",
  "faqs": [
    {
      "q": "1. What is a train ambulance service in Chhattisgarh?",
      "a": "A train ambulance is a medically supported rail transportation service for patients who need assistance during long-distance travel. Depending on the patient's condition, medical supervision, monitoring equipment, oxygen support, and other required facilities can be arranged."
    },
    {
      "q": "2. Who can use a train ambulance in Chhattisgarh?",
      "a": "Train ambulance services may be suitable for stable critical patients, semi-critical patients, bedridden individuals, elderly patients, post-surgery patients, and patients requiring medical supervision or oxygen support. Suitability depends on the patient's medical condition."
    },
    {
      "q": "3. How much does a train ambulance cost in Chhattisgarh?",
      "a": "There is no fixed train ambulance cost in Chhattisgarh. The price depends on factors such as the travel distance, route, patient's condition, medical equipment, medical staff, railway arrangements, and ground ambulance requirements."
    },
    {
      "q": "4. Can a ventilator-dependent patient travel by train ambulance?",
      "a": "Selected ventilator-dependent patients may be transported by train when rail travel is medically appropriate and the required ventilator, monitoring equipment, medical team, and other support can be arranged."
    },
    {
      "q": "5. Does a train ambulance include a medical team?",
      "a": "Yes, medical support can be arranged according to the patient's condition. Depending on the level of care required, the team may include a doctor, critical care nurse, paramedic, or emergency medical technician."
    },
    {
      "q": "6. Can I book a train ambulance from Raipur, Bhilai, Bilaspur or Durg?",
      "a": "Yes. Train ambulance arrangements can be coordinated from major cities across Chhattisgarh, including Raipur, Bhilai, Bilaspur, Durg, Korba, Rajnandgaon, and other locations, subject to route and railway arrangements."
    },
    {
      "q": "7. Can a train ambulance transfer a patient to another state?",
      "a": "Yes. Inter-state train ambulance services can be coordinated for patients travelling from Chhattisgarh to destinations across India. Ground ambulance services can also be arranged for transportation between the patient's location, railway station, and destination hospital."
    },
    {
      "q": "8. How can I book a train ambulance in Chhattisgarh?",
      "a": "To book a train ambulance service, provide the patient's medical condition, current location, destination, preferred travel date, and relevant medical requirements. The transfer can then be assessed and the necessary medical and transportation arrangements planned."
    },
    {
      "q": "9. Is a train ambulance suitable for every patient?",
      "a": "No. Train transportation may not be appropriate for every medical condition, particularly when a patient requires an exceptionally time-sensitive transfer or a level of care that cannot be safely maintained during rail travel. A medical assessment should be completed before confirming the transfer."
    }
  ]
}; /* ============================================================
   ICONS
   ============================================================ */
const PhoneIcon = ({ size = 15, sw = 1.7 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .3 2 .6 2.9a2 2 0 0 1-.5 2.1L7.9 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.5 2.9.6a2 2 0 0 1 1.8 2.1Z"
      stroke="currentColor"
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const CheckIcon = ({ size = 16, sw = 2.2 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M20 6 9 17l-5-5"
      stroke="currentColor"
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const TrainIcon = ({ size = 22, sw = 1.6 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M4 16.5V7a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v9.5M4 16.5a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2M9 12h6"
      stroke="currentColor"
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const WhatsAppIcon = ({ size = 18, sw = 1.7 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M21 11.5a8.4 8.4 0 0 1-8.9 8.4 8.6 8.6 0 0 1-4-1L3 20l1.1-5A8.4 8.4 0 1 1 21 11.5Z"
      stroke="currentColor"
      strokeWidth={sw}
      strokeLinejoin="round"
    />
  </svg>
);

const ArrowIcon = ({ size = 18, className }) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
  >
    <path
      d="M5 12h14M13 6l6 6-6 6"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const icons = {
  rupee: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path
        d="M6 4h12M6 9h12M6 4c4 0 8 1.2 8 5s-4 5-8 5l8 6"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  monitor: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M3 6h18v11H3z" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M6 12h3l1.5-3 2 6L14 11l1.5 1.5H18"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  cross: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path
        d="M10 4h4v6h6v4h-6v6h-4v-6H4v-4h6z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  ),
  bed: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path
        d="M4 18v-6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v6M4 18h16M7 18v2M17 18v2M4 12h16"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  ),
  rail: <TrainIcon />,
  route: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <circle cx="6" cy="6" r="2.4" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="18" cy="18" r="2.4" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M8 7.5 16 16.5M15 6h3v3"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  shield: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 3 5 6v6c0 4.5 3 7.7 7 9 4-1.3 7-4.5 7-9V6l-7-3Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="m9 12 2 2 4-4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
};

/* derives a short railway-style abbreviation (decorative, not an official station code) */
function code(name) {
  const words = name.replace(/[()]/g, "").split(/\s+/);
  if (words.length === 1) return name.slice(0, 4).toUpperCase();
  return words
    .map((w) => w[0])
    .join("")
    .slice(0, 4)
    .toUpperCase();
}

const PHONE_TEL = "tel:+919833997373";
const PHONE_LABEL = "+919833997373";
const WHATSAPP_URL =
  "https://api.whatsapp.com/send/?phone=919833997373&text&type=phone_number&app_absent=0";

/* ============================================================
   SHARED UI HELPERS
   ============================================================ */
/* ============================================================
   PAGE
   ============================================================ */
export default function Chhattisgarh({ data = pageData }) {
  const rootRef = useRef(null);
  const factors = data.costFactors;

  // scroll-reveal
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    root.querySelectorAll(".reveal").forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, [data]);

  // SEO title / description
  useEffect(() => {
    document.title = data.metaTitle;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = data.metaDescription;
  }, [data]);

  return (
    <div ref={rootRef}>
      <main id="top">
        {/* Hero */}
        <section className="hero">
          <div className="container hero-grid">
            <div className="reveal in-view">
              <span className="eyebrow eyebrow--onboard">
                24/7 Medical Transport
              </span>
              <h1>
                Train Ambulance Service in{" "}
                <span className="state-name">{data.state}</span>
              </h1>
              <p className="hero-lead">{data.heroText}</p>
              <div className="hero-ctas">
                <a href={PHONE_TEL} className="btn btn-primary">
                  <TrainIcon size={16} sw={1.8} />
                  Request Train Ambulance
                </a>
                <a href={PHONE_TEL} className="btn btn-outline">
                  Call Now: {PHONE_LABEL}
                </a>
              </div>
              <ul className="hero-trust">
                <li>
                  <CheckIcon />
                  24/7 medical coordination
                </li>
                <li>
                  <CheckIcon />
                  ICU-level equipment
                </li>
                <li>
                  <CheckIcon />
                  Bed-to-bed coordination
                </li>
              </ul>
            </div>

            <div className="hero-visual reveal in-view">
              <div className="rail-scene">
                <img
                  className="state-hero-image"
                  src={heroImage}
                  alt="Train ambulance services and medical transportation across India"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </section>
        {/* Trust statistics */}
        <div className="trust-bar">
          <div className="container">
            <ul>
              <li>
                <div className="stat">24/7</div>
                <div className="label">Emergency coordination</div>
              </li>
              <li>
                <div className="stat">ICU</div>
                <div className="label">Medical setup available</div>
              </li>
              <li>
                <div className="stat">MD/RN</div>
                <div className="label">Doctors &amp; nurses onboard</div>
              </li>
              <li>
                <div className="stat">Pan-India</div>
                <div className="label">Rail network coverage</div>
              </li>
              <li>
                <div className="stat">Bed–Bed</div>
                <div className="label">Transfer support</div>
              </li>
            </ul>
          </div>
        </div>
        {/* State introduction */}
        <section id="intro">
          <div className="container">
            <div className="intro">
              <div className="reveal">
                <span className="eyebrow">About the service</span>
                <h2 className="mt-16">
                  Train Ambulance Services in {data.state}
                </h2>
                <p className="intro-description">{data.introParagraphs[0]}</p>
                <p>{data.introParagraphs[1]}</p>
              </div>
              <div className="intro-card reveal">
                <h3>Why Choose a Train Ambulance in {data.state}?</h3>
                <ul className="intro-list">
                  {data.introHighlights.map((item) => (
                    <li key={item}>
                      <CheckIcon size={15} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
        {/* Why choose train ambulance */}
        <section className="section--tinted">
          <div className="container">
            <div className="section-head center reveal">
              <span className="eyebrow">Why train ambulance</span>
              <h2 className="mt-16">
                Why Choose Train Ambulance Services in {data.state}?
              </h2>
              <p>{data.whyIntro}</p>
            </div>
            <div className="grid-3">
              {data.whyChoose.map((item) => (
                <div className="feature-card reveal" key={item.title}>
                  <div className="ic">{icons[item.icon]}</div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* Services */}
        <section id="services">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">What we coordinate</span>
              <h2 className="mt-16">
                Our Train Ambulance Services in {data.state}
              </h2>
              <p>{data.servicesIntro}</p>
            </div>
            <div className="grid-3">
              {data.services.map((s) => (
                <div className="service-card reveal" key={s.title}>
                  <span className="tag">{s.tag}</span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* Medical team */}
        <section>
          <div className="container">
            <div className="section-head center reveal">
              <span className="eyebrow">Onboard team</span>
              <h2 className="mt-16">Experienced Medical Team Onboard</h2>
              <p>{data.teamIntro}</p>
            </div>
            <div className="team-grid">
              {data.team.map((t, i) => (
                <div className="team-card reveal" key={t.role}>
                  <div className="avatar">
                    <img
                      src={teamImages[i % teamImages.length]}
                      alt={t.role}
                      loading="lazy"
                    />
                  </div>
                  <div className="body">
                    <h3>{t.role.replace(/^\d+\.\s*/, "").split(" / ")[0]}</h3>
                    <div className="role">{t.role}</div>
                    <p>{t.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* Booking process */}
        <section className="section--tinted">
          <div className="container">
            <div className="section-head center reveal">
              <span className="eyebrow">The process</span>
              <h2 className="mt-16">How Train Ambulance Booking Works</h2>
              <p>{data.processIntro}</p>
            </div>
            <div className="rail-line">
              <div className="rail-steps">
                {data.process.map((p) => (
                  <div className="rail-step reveal" key={p.code}>
                    <div className="node">{p.code}</div>
                    <h3>{p.title}</h3>
                    <p>{p.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        {/* City coverage */}
        <section className="section--tinted" id="cities">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">Coverage across the state</span>
              <h2 className="mt-16">
                Train Ambulance Service Across {data.state}
              </h2>
              <p>{data.citiesIntro}</p>
            </div>
            <div className="city-list">
              {getStateCityPages(data.state).map((city) => (
                <a
                  href={getCityPageRoute(city)}
                  className="city-card reveal"
                  key={city}
                >
                  <div>
                    <div className="name">Train Ambulance in {city}</div>
                    <div className="sub">{data.state}</div>
                  </div>
                  <span className="code">{code(city)}</span>
                </a>
              ))}
            </div>
          </div>
        </section>
        {/* Popular routes */}
        <section>
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">High-demand corridors</span>
              <h2 className="mt-16">
                Popular Train Ambulance Routes From {data.state}
              </h2>
              <p>{data.routesIntro}</p>
            </div>
            <div className="route-list">
              {data.routes.map(([from, to, number]) => (
                <div className="route-card reveal" key={from + to}>
                  <span className="code">{number}</span>
                  <span className="pt">{from}</span>
                  <ArrowIcon className="arrow" />
                  <span className="pt">{to}</span>
                  <span className="code">{code(to)}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* Cost factors */}
        <section className="section--tinted" id="cost">
          <div className="container cost-wrap">
            <div className="reveal">
              <span className="eyebrow">Pricing</span>
              <h2 className="mt-16">Train Ambulance Cost in {data.state}</h2>
              <p className="cost-description">{data.costIntro}</p>
              <div className="cost-factors">
                {factors.map((f) => (
                  <div className="cost-factor" key={f}>
                    <CheckIcon />
                    {f}
                  </div>
                ))}
              </div>
            </div>
            <div className="cost-card reveal">
              <span className="eyebrow">Get a personalised estimate</span>
              <h3 className="cost-card-title">
                Tell us the route and condition — we'll call back with a clear
                cost breakdown.
              </h3>
              <div className="price-note">
                No fixed listed price · quote confirmed after medical assessment
              </div>
              <a href={PHONE_TEL} className="btn btn-primary cost-card-cta">
                Check Train Ambulance Cost
              </a>
            </div>
          </div>
        </section>
        {/* Transport comparison */}
        <section>
          <div className="container">
            <div className="section-head center reveal">
              <span className="eyebrow">Choosing the right mode</span>
              <h2 className="mt-16">
                Train Ambulance vs Air Ambulance vs Road Ambulance
              </h2>
              <p>
                The right mode of transport depends on the patient's medical
                condition and urgency — not on which option sounds most
                advanced.
              </p>
            </div>
            <div className="compare-scroll reveal">
              <table className="compare">
                <thead>
                  <tr>
                    <th>Factor</th>
                    <th>Train Ambulance</th>
                    <th>Air Ambulance</th>
                    <th>Road Ambulance</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Long-distance travel</td>
                    <td className="hl">Excellent</td>
                    <td className="hl">Excellent</td>
                    <td>Limited</td>
                  </tr>
                  <tr>
                    <td>Cost</td>
                    <td className="hl">More affordable</td>
                    <td>High</td>
                    <td>Variable</td>
                  </tr>
                  <tr>
                    <td>Medical supervision</td>
                    <td>Available</td>
                    <td>Available</td>
                    <td>Available</td>
                  </tr>
                  <tr>
                    <td>ICU setup</td>
                    <td>Available</td>
                    <td>Available</td>
                    <td>Available</td>
                  </tr>
                  <tr>
                    <td>Travel duration</td>
                    <td>Longer</td>
                    <td className="hl">Fastest</td>
                    <td>Depends on road</td>
                  </tr>
                  <tr>
                    <td>Best suited for</td>
                    <td>Stable / semi-critical, long distance</td>
                    <td>Time-critical cases</td>
                    <td>Short / medium distance</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
        {/* Patient suitability */}
        <section className="section--tinted">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">Suitability</span>
              <h2 className="mt-16">Who Can Use a Train Ambulance?</h2>
              <p>{data.suitableIntro}</p>
            </div>
            <div className="suit-grid">
              {data.suitable.map((s) => (
                <div className="suit-item reveal" key={s}>
                  <CheckIcon />
                  {<span>{s}</span>}
                </div>
              ))}
            </div>
            <div className="disclaimer reveal">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 9v4m0 4h.01M10.3 3.9 2 18a2 2 0 0 0 1.7 3h16.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>{data.suitabilityDisclaimer}</span>
            </div>
          </div>
        </section>
        {/* Patient safety */}
        <section>
          <div className="container">
            <div className="section-head center reveal">
              <span className="eyebrow">Safety first</span>
              <h2 className="mt-16">Patient Safety Comes First</h2>
              <p>{data.safetyIntro}</p>
            </div>
            <div className="safety-grid">
              {data.safety.map((s) => (
                <div className="feature-card reveal" key={s.title}>
                  <div className="ic">{icons.shield}</div>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* Emergency contact */}
        <section>
          <div className="container">
            <div className="emergency-cta reveal">
              <div className="inner">
                <div>
                  <h2>Need a Train Ambulance in {data.state}?</h2>
                  <p>{data.ctaText}</p>
                </div>
                <div className="ctas">
                  <a href={PHONE_TEL} className="btn btn-primary">
                    <PhoneIcon size={16} />
                    Call Now
                  </a>
                  <a href={WHATSAPP_URL} className="btn btn-outline-brand">
                    WhatsApp Us
                  </a>
                  <a href={PHONE_TEL} className="btn btn-outline-brand">
                    Request Train Ambulance
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Frequently asked questions */}
        <FAQSection
          eyebrow="Need a quick answer?"
          title={`Frequently Asked Questions About Train Ambulance Services in ${data.state}`}
          description={`Practical answers about medical transfers, onboard care, routes, and services in ${data.state}.`}
          className="location-faq"
          id="faq"
          faqs={data.faqs.map((faq) => ({
            question: faq.q.replace(/^\d+\.\s*/, ""),
            answer: faq.a,
          }))}
        />
      </main>
      {/* Mobile call-to-action */}
      <div className="mobile-cta-bar">
        <a href={PHONE_TEL}>
          <PhoneIcon size={18} sw={1.9} />
          Call Now
        </a>
        <a href={WHATSAPP_URL}>
          <WhatsAppIcon />
          WhatsApp
        </a>
        <a href={PHONE_TEL} className="primary">
          <TrainIcon size={18} sw={1.8} />
          Request Ambulance
        </a>
      </div>
    </div>
  );
}
