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
  "state": "Chandigarh",
  "slug": "train-ambulance-service-in-chandigarh",
  "metaTitle": "Train Ambulance Service in Chandigarh | Humancare",
  "metaDescription": "Book a train ambulance service in Chandigarh with 24/7 medical support, ICU equipment, trained medical teams and coordinated patient transfers across India.",
  "heroText": "Arrange a medically supported journey for patients who need safe long-distance transportation from Chandigarh to cities across India. Humancare offers 24/7 train ambulance services with ICU-level medical support, essential life-support equipment, and trained healthcare professionals to help patients travel safely by rail. From hospital-to-hospital transfers to patients returning home after treatment, our team coordinates the journey from pickup to final destination.",
  "introParagraphs": [
    "Chandigarh serves as an important healthcare destination for the surrounding region, and patients may need to travel to other cities for specialized treatment, advanced procedures, rehabilitation, or continued medical care. When regular train travel is not appropriate for a patient's condition, a train ambulance service in Chandigarh provides a medically supported transportation option.",
    "Humancare coordinates medically supervised rail transfers according to each patient's requirements. Depending on the case, the arrangement can include doctors, critical care nurses, paramedics, patient monitoring equipment, oxygen support, and other essential medical facilities. Ground ambulance connectivity can also be coordinated between the patient's location, railway station, and destination hospital."
  ],
  "introHighlights": [
    "Medical transportation for long-distance journeys from Chandigarh",
    "Clinical supervision based on the patient's care requirements",
    "ICU equipment and life-support facilities when required",
    "Ground ambulance connectivity at both ends of the journey",
    "Support for patients travelling outside Chandigarh for treatment",
    "Coordinated hospital-to-hospital patient transfers"
  ],
  "whyIntro": "Patients travelling from Chandigarh may need medical transportation to major healthcare centers in Delhi, Mumbai, Bengaluru, Chennai, Kolkata, and other cities. A medically supported rail journey can help address the needs of patients who require assistance during extended travel.",
  "whyChoose": [
    {
      "icon": "rupee",
      "title": "1. Convenient Option for Extended Transfers",
      "body": "For suitable patients, rail transportation can provide an alternative when travelling by road over a long distance may be difficult or physically demanding."
    },
    {
      "icon": "monitor",
      "title": "2. Clinical Care During Transit",
      "body": "The accompanying medical professionals can monitor the patient and provide required care throughout the journey according to the planned level of support."
    },
    {
      "icon": "cross",
      "title": "3. Medical Equipment Matched to the Case",
      "body": "The train ambulance setup can be prepared with equipment such as patient monitors, oxygen systems, infusion pumps, and other required critical-care facilities."
    },
    {
      "icon": "bed",
      "title": "4. Organized Patient Movement",
      "body": "The transfer can be planned around the patient's mobility, medical requirements, railway journey, and ground transportation needs."
    },
    {
      "icon": "rail",
      "title": "5. Connections to Major Medical Cities",
      "body": "Humancare can coordinate rail transfers from Chandigarh to healthcare destinations across different parts of India based on the patient's requirements and available route arrangements."
    },
    {
      "icon": "route",
      "title": "6. Coordinated From Pickup to Handover",
      "body": "Ground ambulance services, rail transportation, medical staff, and destination coordination can be organized as part of one patient transfer plan."
    }
  ],
  "servicesIntro": "Every patient transfer is planned according to the patient's medical condition, travel distance, and level of care required.",
  "services": [
    {
      "tag": "ICU",
      "title": "1. ICU Train Ambulance",
      "body": "For patients who require a higher level of medical supervision, monitoring, and critical-care equipment during a long-distance rail journey."
    },
    {
      "tag": "CRITICAL",
      "title": "2. Critical Patient Transfer",
      "body": "Medically supervised transportation for selected patients whose condition requires close observation and appropriate clinical support during transit."
    },
    {
      "tag": "NON-EMERGENCY",
      "title": "3. Non-Emergency Patient Transfer",
      "body": "A supported rail transportation option for stable patients who require medical assistance while travelling to another city or state."
    },
    {
      "tag": "VENTILATOR",
      "title": "4. Ventilator Patient Transfer",
      "body": "Specialized arrangements for selected ventilator-dependent patients when their condition permits rail transportation and appropriate equipment and medical support can be provided."
    },
    {
      "tag": "OXYGEN",
      "title": "5. Oxygen-Supported Transfer",
      "body": "Rail transportation with suitable oxygen arrangements for patients who require supplemental oxygen during their journey."
    },
    {
      "tag": "CARDIAC",
      "title": "6. Cardiac Patient Transfer",
      "body": "Medical transportation for selected cardiac patients requiring monitoring and appropriate support during their journey."
    },
    {
      "tag": "POST-SURGERY",
      "title": "7. Post-Surgery Patient Transfer",
      "body": "Planned rail transportation for patients who need medical assistance while travelling after surgery or during recovery."
    },
    {
      "tag": "BEDRIDDEN",
      "title": "8. Bedridden Patient Transfer",
      "body": "Supported transportation for patients with limited mobility who require assistance with movement, positioning, and care during travel."
    },
    {
      "tag": "PEDIATRIC",
      "title": "9. Pediatric Patient Transfer",
      "body": "Medically supported rail transportation for children requiring supervision and age-appropriate medical assistance throughout the journey."
    },
    {
      "tag": "INTER-STATE",
      "title": "10. Inter-State Patient Transfer",
      "body": "Coordinated transfers from Chandigarh to other states for patients seeking specialized treatment, continued care, or relocation."
    },
    {
      "tag": "HOSPITAL",
      "title": "11. Hospital-to-Hospital Transfer",
      "body": "Medical transportation between healthcare facilities with coordinated ambulance services at the departure and destination points."
    },
    {
      "tag": "RETURN",
      "title": "12. Regularized / Return Transfer",
      "body": "Planned transportation for patients returning to Chandigarh or their home city after completing treatment or reaching a stable stage of recovery."
    }
  ],
  "teamIntro": "The medical team is selected according to the patient’s condition and required level of care, providing appropriate clinical support throughout the train journey.",
  "team": [
    {
      "role": "1. MD / Emergency Medical Doctor",
      "body": "Provides physician-level supervision, monitors the patient's condition, and manages medical concerns that may arise during transportation."
    },
    {
      "role": "2. Critical Care Nurse",
      "body": "Provides bedside nursing care, monitors vital signs, administers prescribed medications, and assists patients requiring ongoing clinical support."
    },
    {
      "role": "3. Paramedic",
      "body": "Supports patient monitoring, oxygen management, medical equipment use, and other essential aspects of the rail ambulance transfer."
    },
    {
      "role": "4. Emergency Medical Technician",
      "body": "Assists with patient handling, equipment preparation, emergency support, and safe movement throughout the transportation process."
    }
  ],
  "processIntro": "From assessing the patient's condition to completing the destination handover, every train ambulance booking in Chandigarh is organized around the patient's medical and transportation requirements.",
  "process": [
    {
      "code": "01.",
      "title": "Medical Information Review",
      "body": "The patient's diagnosis, current condition, mobility, treatment requirements, and level of medical support are reviewed before planning the journey."
    },
    {
      "code": "02.",
      "title": "Journey & Railway Planning",
      "body": "The boarding station, destination, rail route, travel duration, and connecting ground ambulance requirements are evaluated."
    },
    {
      "code": "03.",
      "title": "Patient Care Preparation",
      "body": "The required medical equipment, oxygen support, patient arrangement, and healthcare professionals are planned according to the patient's needs."
    },
    {
      "code": "04.",
      "title": "Station Transportation",
      "body": "A ground ambulance can collect the patient from the hospital or residence and transport them to the designated railway station."
    },
    {
      "code": "05.",
      "title": "Supported Rail Journey",
      "body": "The patient travels by rail with the assigned medical team providing the planned level of monitoring and medical assistance."
    },
    {
      "code": "06.",
      "title": "Arrival Transportation",
      "body": "A destination ground ambulance can be arranged to transfer the patient from the railway station to the receiving hospital or specified location."
    },
    {
      "code": "07.",
      "title": "Medical Handover",
      "body": "At the destination, the patient is handed over to the receiving medical team or family along with relevant medical and transfer information."
    }
  ],
  "citiesIntro": "Humancare coordinates train ambulance transfers from Chandigarh and surrounding residential and healthcare areas, connecting patients with railway transportation and onward medical support across India.",
  "cities": [
    {
      "number": "1. ",
      "city": "Sector 17"
    },
    {
      "number": "2. ",
      "city": "Sector 22"
    },
    {
      "number": "3. ",
      "city": "Sector 32"
    },
    {
      "number": "4. ",
      "city": "Sector 34"
    },
    {
      "number": "5. ",
      "city": "Sector 35"
    },
    {
      "number": "6. ",
      "city": "Sector 43"
    },
    {
      "number": "7. ",
      "city": "Sector 44"
    },
    {
      "number": "8. ",
      "city": "Sector 15"
    },
    {
      "number": "9. ",
      "city": "Sector 16"
    },
    {
      "number": "10. ",
      "city": "Sector 21"
    },
    {
      "number": "11. ",
      "city": "Sector 24"
    },
    {
      "number": "12. ",
      "city": "Sector 45"
    }
  ],
  "routesIntro": "Chandigarh has rail connectivity with several major cities across India, allowing medically supported transfers to be planned for patients who need treatment or continued care outside the region. Humancare coordinates the rail journey together with medical support and ground ambulance connections.",
  "routes": [
    [
      "Chandigarh",
      "Delhi",
      "01."
    ],
    [
      "Chandigarh",
      "Mumbai",
      "02."
    ],
    [
      "Chandigarh",
      "Kolkata",
      "03."
    ],
    [
      "Chandigarh",
      "Lucknow",
      "04."
    ],
    [
      "Chandigarh",
      "Jaipur",
      "05."
    ],
    [
      "Chandigarh",
      "Ahmedabad",
      "06."
    ],
    [
      "Chandigarh",
      "Pune",
      "07."
    ],
    [
      "Chandigarh",
      "Bengaluru",
      "08."
    ],
    [
      "Chandigarh",
      "Chennai",
      "09."
    ]
  ],
  "costIntro": "There is no fixed train ambulance cost in Chandigarh, as every patient transfer is planned and quoted according to the patient's medical condition, journey distance, required facilities, and travel arrangements.",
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
  "suitabilityDisclaimer": "✓ Stable Critical Patients",
  "safetyIntro": "Every train ambulance transfer in Chandigarh is planned with patient safety as a priority. Medical supervision, equipment checks, and coordinated transfers help ensure appropriate support from pickup through final handover.",
  "safety": [
    {
      "title": "1. Vital Sign Observation",
      "body": "The assigned medical team monitors the patient's vital signs and overall condition throughout the journey according to the required level of care."
    },
    {
      "title": "2. Dedicated Clinical Assistance",
      "body": "Healthcare professionals accompany the patient and provide medical assistance based on the patient's condition and planned transfer requirements."
    },
    {
      "title": "3. Preparedness for Medical Changes",
      "body": "Essential emergency supplies and equipment are prepared according to the patient's condition to help the medical team respond if the patient's status changes."
    },
    {
      "title": "4. Managed Oxygen Availability",
      "body": "For patients requiring supplemental oxygen, appropriate oxygen arrangements are planned and monitored throughout the rail journey."
    },
    {
      "title": "5. Pre-Travel Equipment Checks",
      "body": "Medical equipment required for the journey is checked and prepared before departure to support the patient's planned level of care."
    },
    {
      "title": "6. Destination Care Coordination",
      "body": "The receiving hospital or designated family member is coordinated with before arrival to support an organized transfer after the train journey."
    }
  ],
  "ctaText": "Get reliable medical coordination for long-distance patient transfers from Chandigarh to destinations across India. Our team arranges the required train ambulance service, medical support, equipment, and ground ambulance connectivity based on the patient's needs.",
  "faqs": [
    {
      "q": "1. How does a train ambulance work in Chandigarh?",
      "a": "A train ambulance combines rail transportation with a planned medical setup for patients who require assistance during a long-distance journey. Depending on the patient's needs, medical professionals, equipment, oxygen support, and ground ambulance connections can be arranged."
    },
    {
      "q": "2. What medical facilities can be arranged during a rail transfer?",
      "a": "Depending on the patient's condition, arrangements may include patient monitoring, oxygen support, infusion pumps, critical-care equipment, and other medical facilities required for the planned journey."
    },
    {
      "q": "3. Can a patient from Chandigarh travel to Mumbai by train ambulance?",
      "a": "Yes. A medically supported rail transfer from Chandigarh to Mumbai can be coordinated for a patient when rail transportation is considered appropriate following assessment of the patient's condition and care requirements."
    },
    {
      "q": "4. What information is required to arrange a train ambulance?",
      "a": "The patient's medical condition, diagnosis, current location, destination, mobility, oxygen or equipment requirements, preferred travel date, and relevant medical records help the team understand the transfer requirements."
    },
    {
      "q": "5. How is the medical team selected for a patient transfer?",
      "a": "The medical team is selected according to the patient's condition and required level of care. Depending on the case, the team may include an MD or emergency medical doctor, critical care nurse, paramedic, or EMT."
    },
    {
      "q": "6. Can oxygen and critical-care equipment be provided during the journey?",
      "a": "Yes. Oxygen support and appropriate medical equipment can be arranged according to the patient's assessed requirements and the planned level of medical care."
    },
    {
      "q": "7. Are train ambulance services available for hospital-to-hospital transfers?",
      "a": "Yes. The journey can be coordinated between the referring hospital and receiving hospital, including ground ambulance transportation to and from the railway stations."
    },
    {
      "q": "8. How early should a train ambulance be booked?",
      "a": "Booking requirements depend on the patient's condition, route, railway arrangements, medical team, equipment, and travel date. Providing the details in advance allows the transfer requirements to be assessed and coordinated."
    },
    {
      "q": "9. When might rail transportation not be appropriate for a patient?",
      "a": "Rail transportation may not be appropriate when a patient requires an exceptionally time-sensitive transfer or a level of medical care that cannot be safely maintained during the journey. A medical assessment should be completed before confirming the transfer."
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
export default function Chandigarh({ data = pageData }) {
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
