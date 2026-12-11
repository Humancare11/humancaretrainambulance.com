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
   Swap this object (or move it to states.js and pass it as the
   `data` prop) to regenerate the whole page for another state.
   ============================================================ */
const pageData = {
    state: "Gujarat",
    slug: "train-ambulance-service-in-gujarat",
    metaTitle: "Train Ambulance Service in Gujarat | ICU Rail Ambulance",
    metaDescription: "Book a train ambulance service in Gujarat with 24/7 medical supervision, ICU support, trained medical teams and coordinated patient transfers across India.",
    whyChoose: [
      { icon: "rupee", title: "Practical for Extended Journeys", body: "Rail transportation can provide a suitable alternative for medically stable patients travelling considerable distances from Gujarat." },
      { icon: "monitor", title: "Care Available During Transit", body: "A trained medical team can accompany the patient and provide observation, prescribed care and assistance during the journey." },
      { icon: "cross", title: "Critical Care When Required", body: "Monitoring systems, oxygen facilities, infusion pumps, ventilatory support and other essential equipment can be arranged." },
      { icon: "bed", title: "Planned Around the Patient", body: "The arrangement is developed around the patient's condition, mobility, destination and anticipated level of care." },
      { icon: "rail", title: "Coordinated Station Transfers", body: "Ground ambulances connect the patient's residence or hospital with the station and receiving facility." },
      { icon: "route", title: "Support Beyond Gujarat", body: "Suitable patients can be transported from Gujarat to healthcare destinations in other states." },
    ],
    services: [
      { tag: "CRITICAL", title: "Critical Care Rail Transfer", body: "Medically supervised rail transportation for patients who require close observation and critical-care support." },
      { tag: "ICU", title: "ICU Bed Transfer", body: "An ICU-equipped setup for patients requiring continuous monitoring and advanced medical support." },
      { tag: "SPECIALIST", title: "Specialized Treatment Transfer", body: "Coordinated transportation for patients travelling for specialist consultation or advanced procedures." },
      { tag: "VENTILATOR", title: "Ventilator-Assisted Transportation", body: "Specialized arrangements for suitable ventilator-dependent patients." },
      { tag: "OXYGEN", title: "Oxygen-Supported Rail Journey", body: "Arrangements for patients who need supplemental oxygen during transportation." },
      { tag: "CARDIAC", title: "Cardiac Care Transfer", body: "Medical supervision and monitoring for patients with cardiac conditions." },
      { tag: "POST-OP", title: "Recovery and Post-Operative Transfer", body: "A supported option for patients travelling after surgery or for continued recovery." },
      { tag: "IMMOBILE", title: "Immobile Patient Transportation", body: "Coordinated rail transportation for patients with limited mobility or prolonged bed rest." },
      { tag: "CHILD", title: "Child Medical Transfer", body: "Medical transportation for children requiring observation and healthcare support." },
      { tag: "INTER-STATE", title: "Interstate Medical Transportation", body: "Rail-based patient transfers from Gujarat to healthcare destinations in other states." },
      { tag: "HOSPITAL", title: "Hospital Transfer by Rail", body: "Coordinated movement between healthcare facilities with ground ambulance support." },
      { tag: "RETURN", title: "Return-to-Home Medical Transfer", body: "Medically supported transportation for patients returning home after treatment." },
    ],
    team: [
      { role: "Emergency / Medical Doctor", body: "Provides clinical supervision, observes the patient's condition and manages medical concerns." },
      { role: "Critical Care Nurse", body: "Provides bedside nursing care, monitors vital signs and assists with critical-care requirements." },
      { role: "Trained Paramedic", body: "Supports patient monitoring, oxygen management and medical equipment handling." },
      { role: "Emergency Medical Technician", body: "Assists with patient movement, equipment preparation and emergency coordination." },
    ],
    process: [
      { code: "01", title: "Share Patient Details", body: "Provide the patient's condition, location, destination, mobility status and support requirements." },
      { code: "02", title: "Medical Requirement Review", body: "Review supervision, equipment, oxygen and medical staffing requirements." },
      { code: "03", title: "Select the Travel Route", body: "Plan the railway route, stations and ground transportation connections." },
      { code: "04", title: "Arrange Station Pickup", body: "Collect the patient from residence or hospital and transfer to the railway station." },
      { code: "05", title: "Begin Medical Rail Transfer", body: "The patient travels with assigned professionals and required medical equipment." },
      { code: "06", title: "Connect With Destination Ambulance", body: "Arrange ground transportation from the destination station to the hospital." },
      { code: "07", title: "Complete Medical Handover", body: "Transfer the patient to the receiving hospital or designated caregiver." },
    ],
    cities: ["Ahmedabad","Surat","Vadodara","Rajkot","Gandhinagar","Bhavnagar","Jamnagar","Junagadh","Anand","Nadiad","Bharuch","Vapi"],
    routes: [["Ahmedabad","Mumbai"],["Ahmedabad","Delhi"],["Ahmedabad","Jaipur"],["Ahmedabad","Lucknow"],["Ahmedabad","Kolkata"],["Ahmedabad","Chennai"],["Surat","Mumbai"],["Vadodara","Delhi"],["Rajkot","Mumbai"]],
    suitable: ["Stable Critical Patients","Semi-Critical Patients","Bedridden Patients","Senior Citizens Requiring Assistance","Patients Recovering After Surgery","Patients Dependent on Oxygen","Selected Ventilator-Supported Patients","Patients Returning Home After Hospital Treatment"],
    safety: [
      { title: "Vital Sign Observation", body: "The assigned medical team monitors the patient's vital signs throughout the journey." },
      { title: "Qualified Medical Assistance", body: "Healthcare professionals provide appropriate clinical support." },
      { title: "Emergency Equipment Availability", body: "Emergency supplies and equipment are prepared before departure." },
      { title: "Managed Oxygen Support", body: "Oxygen arrangements are planned and monitored during the rail journey." },
      { title: "Pre-Travel Equipment Checks", body: "Essential equipment is inspected and prepared before departure." },
      { title: "Destination Handover Planning", body: "Receiving hospital and ambulance arrangements are coordinated in advance." },
    ],
    faqs: [
      { q: "How does a train ambulance service work in Gujarat?", a: "A train ambulance provides medically supported rail transportation with staff, equipment, oxygen support and ground ambulance connections arranged according to the patient's requirements." },
      { q: "Is train ambulance transportation available from Ahmedabad and other Gujarat cities?", a: "Yes. Arrangements can be coordinated from Ahmedabad, Surat, Vadodara, Rajkot, Gandhinagar, Bhavnagar, Jamnagar and other locations." },
      { q: "What is the train ambulance price in Gujarat?", a: "The price varies according to the route, distance, patient's condition, equipment, staff, railway arrangements and ground ambulance requirements." },
      { q: "Can a patient on oxygen travel by train ambulance?", a: "Yes, when rail travel is medically appropriate and suitable oxygen arrangements and supervision can be provided." },
      { q: "Can a ventilator patient be transferred by train ambulance?", a: "Selected ventilator-dependent patients may travel when the required ventilator, monitoring, medical team and support can be arranged." },
      { q: "Does Humancare provide medical staff during the journey?", a: "Medical professionals can be arranged according to the case, including doctors, nurses, paramedics or emergency technicians." },
      { q: "Can a train ambulance from Gujarat travel to another state?", a: "Yes. Interstate services can be coordinated for suitable patients with ground ambulance connections at both ends." },
      { q: "What information is needed to book?", a: "Patient condition, location, destination, travel date, mobility status and medical support requirements are required." },
      { q: "Is a train ambulance appropriate for every medical condition?", a: "No. Suitability depends on the patient's condition and ability to travel safely by train." },
    ],
  };/* ============================================================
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
export default function Gujarat({ data = pageData }) {
  const rootRef = useRef(null);
  const factors = [
    "Distance & Route",
    "Patient’s Medical Condition",
    "Medical Equipment Required",
    "ICU-Level Requirements",
    "Medical Staff Required",
    "Coach / Berth Requirements",
    "Ground Ambulance Costs",
    "Journey Duration",
  ];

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
    document.title = `Train Ambulance Service in ${data.state} | Humancare`;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = `Book a train ambulance service in ${data.state} with 24/7 medical support, ICU equipment, trained medical teams and coordinated patient transfers across India.`;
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
              <p className="hero-lead">
                Arrange a medically supported journey for patients who need safe
                long-distance transportation across {data.state} and beyond.
                Humancare offers 24/7 train ambulance services with ICU-level
                medical support, essential life-support equipment, and trained
                healthcare professionals to help patients travel comfortably and
                safely by rail. From critical care transfers to non-emergency
                medical transportation, our team coordinates the journey from
                hospital pickup to final destination.
              </p>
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
                <p className="intro-description">
                  Patients often need to travel between cities for advanced
                  treatment, specialist consultations, rehabilitation, or
                  continued hospital care. When a patient cannot safely travel
                  by a regular train, a train ambulance service in {data.state}
                  provides a medically supported alternative for long-distance
                  transportation.
                </p>
                <p>
                  Humancare coordinates ICU train ambulance transfers for
                  patients who need medical supervision throughout their
                  journey. Depending on the patient's condition, the transfer
                  can include trained doctors, nurses, paramedics, monitoring
                  equipment, oxygen support, and other essential medical
                  facilities. Our team coordinates the medical transfer so
                  families can focus on the patient's care rather than managing
                  the logistics of a long-distance journey.
                </p>
              </div>
              <div className="intro-card reveal">
                <h3>Why Choose a Train Ambulance in {data.state}?</h3>
                <ul className="intro-list">
                  {[
                    "Suitable for long-distance patient transfers across India",
                    "Continuous medical supervision throughout the journey",
                    "ICU-level equipment and essential life-support facilities",
                    "Suitable for critical and non-critical patient transportation",
                    "Medical team support based on the patient's condition",
                    "Coordinated transfer from hospital or home to the destination hospital",
                  ].map((t) => (
                    <li key={t}>
                      <CheckIcon size={15} />
                      {t}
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
              <p>
                For patients who need to travel long distances for specialized
                treatment or continued medical care, a train ambulance can
                provide a practical alternative to road transportation.
                Humancare coordinates medically supported rail transfers across
                {data.state} and to destinations throughout India.
              </p>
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
              <p>
                Every patient transfer is planned according to the patient's
                medical condition, travel distance, and level of care required.
              </p>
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
              <p>
                The medical team is selected according to the patient’s
                condition and required level of care, providing appropriate
                clinical support throughout the train journey.
              </p>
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
                    <h3>{t.role.split(" / ")[0]}</h3>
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
              <p>
                From the initial medical assessment to final hospital handover,
                every train ambulance booking in {data.state} is coordinated
                around the patient's condition, travel requirements, and level
                of medical support needed.
              </p>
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
              <p>
                Humancare coordinates train ambulance transfers from major
                cities across {data.state}, connecting patients with railway
                stations and onward medical transportation for destinations
                across India.
              </p>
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
              <p>
                {data.state} is well connected to major healthcare destinations
                across India, making rail transportation a practical option for
                selected long-distance patient transfers. Humancare coordinates
                train ambulance routes from {data.state} with medical support,
                railway travel arrangements, and ground ambulance connectivity
                at both ends.
              </p>
            </div>
            <div className="route-list">
              {data.routes.map(([from, to]) => (
                <div className="route-card reveal" key={from + to}>
                  <span className="code">{code(from)}</span>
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
              <p className="cost-description">
                There is no fixed train ambulance cost in {data.state}, as every
                patient transfer is planned and quoted according to the
                patient's medical condition, journey distance, required
                facilities, and travel arrangements.
              </p>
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
              <p>
                A train ambulance can be considered for patients who need
                medical support during a long-distance journey and are medically
                stable enough for rail transportation. Common patient categories
                include:
              </p>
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
              <span>
                Suitability for a train ambulance service in {data.state} depends
                on the patient's current medical condition and transportation
                requirements. Our medical team reviews each case before
                confirming the appropriate transfer arrangements.
              </span>
            </div>
          </div>
        </section>
        {/* Patient safety */}
        <section>
          <div className="container">
            <div className="section-head center reveal">
              <span className="eyebrow">Safety first</span>
              <h2 className="mt-16">Patient Safety Comes First</h2>
              <p>
                Every train ambulance transfer in {data.state} is planned with
                patient safety as a priority. Medical supervision, equipment
                checks, and coordinated transfers help ensure appropriate
                support from pickup through final handover.
              </p>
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
                  <p>
                    Get reliable medical coordination for long-distance patient
                    transfers across {data.state} and to destinations across
                    India. Our team arranges the right train ambulance service,
                    medical support, equipment, and ground ambulance
                    connectivity based on the patient's needs.
                  </p>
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
