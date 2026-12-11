import { createElement, useEffect, useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronDown,
  Clock3,
  HeartPulse,
  MapPin,
  Search,
  ShieldCheck,
  Stethoscope,
  TrainFront,
} from "lucide-react";
import indiaCoverage from "../assets/State-Page/state-train-ambulance-image.webp";
import FAQSection from "../components/FAQSection";
import ContactSection from "../components/ContactSection";
import { getCityPageRoute } from "../locationPageRoutes";
import "./India.css";

const states = [
  {
    name: "Maharashtra",
    href: "/india/maharashtra",
    cities: ["Mumbai", "Pune", "Nagpur", "Nashik", "Kolhapur"],
  },
  {
    name: "Gujarat",
    href: "/india/gujarat",
    cities: ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Bhavnagar"],
  },
  {
    name: "Uttar Pradesh",
    href: "/india/uttar-pradesh",
    cities: [
      "Varanasi",
      "Lucknow",
      "Kanpur",
      "Prayagraj",
      "Meerut",
      "Agra",
      "Bareilly",
    ],
  },
  {
    name: "Madhya Pradesh",
    href: "/india/madhya-pradesh",
    cities: ["Bhopal", "Indore", "Gwalior", "Jabalpur", "Ujjain"],
  },
  {
    name: "Tamil Nadu",
    href: "/india/tamil-nadu",
    cities: [
      "Chennai",
      "Coimbatore",
      "Vellore",
      "Madurai",
      "Tiruchirappalli",
    ],
  },
  {
    name: "Karnataka",
    href: "/india/karnataka",
    cities: ["Bengaluru", "Mysuru", "Mangaluru", "Hubballi"],
  },
  {
    name: "Rajasthan",
    href: "/india/rajasthan",
    cities: ["Jaipur", "Jodhpur", "Kota"],
  },
  {
    name: "Jharkhand",
    href: "/india/jharkhand",
    cities: ["Ranchi", "Jamshedpur", "Deoghar"],
  },
  {
    name: "Andhra Pradesh",
    href: "/india/andhra-pradesh",
    cities: ["Vijayawada", "Visakhapatnam", "Tirupati"],
  },
  {
    name: "West Bengal",
    href: "/india/west-bengal",
    cities: ["Kolkata", "Siliguri"],
  },
  { name: "Bihar", href: "/india/bihar", cities: ["Patna", "Gaya"] },
  {
    name: "Kerala",
    href: "/india/kerala",
    cities: ["Kochi", "Thiruvananthapuram"],
  },
  {
    name: "Odisha",
    href: "/india/odisha",
    cities: ["Bhubaneswar", "Rourkela"],
  },
  { name: "Assam", href: "/india/assam", cities: ["Guwahati"] },
  { name: "Telangana", href: "/india/telangana", cities: ["Hyderabad"] },
  { name: "Chhattisgarh", href: "/india/chhattisgarh", cities: ["Raipur"] },
  { name: "Punjab", href: "/india/punjab", cities: ["Amritsar"] },
  {
    name: "Uttarakhand",
    href: "/india/uttarakhand",
    cities: ["Dehradun"],
  },
  { name: "Delhi", href: "/india/delhi", cities: ["Delhi"] },
  { name: "Chandigarh", href: "/india/chandigarh", cities: ["Chandigarh"] },
  {
    name: "Jammu & Kashmir",
    href: "/india/jammu-and-kashmir",
    cities: ["Jammu"],
  },
];

const benefits = [
  {
    icon: HeartPulse,
    title: "ICU-Equipped Transfers",
    text: "Essential medical equipment, including ventilators, monitors, and oxygen support, arranged according to the patient's condition.",
  },
  {
    icon: Stethoscope,
    title: "Experienced Medical Professionals",
    text: "Qualified doctors, nurses, and paramedics provide medical supervision and patient care during the train ambulance journey.",
  },
  {
    icon: Clock3,
    title: "24/7 Coordination Support",
    text: "Our coordination team remains available around the clock to assist families with train ambulance booking and transfer arrangements.",
  },
  {
    icon: ShieldCheck,
    title: "Door-to-Door Transfer Assistance",
    text: "From initial pickup and railway station coordination to destination hospital drop-off, we help manage the complete patient transfer process.",
  },
];

const bookingSteps = [
  {
    title: "Contact Our Team",
    description:
      "Get in touch with our team and share the patient's current location, destination, and basic medical details to begin the train ambulance booking process.",
  },
  {
    title: "Medical Assessment",
    description:
      "Our team reviews the patient's medical condition, mobility, and care requirements to determine the appropriate ICU train ambulance arrangements.",
  },
  {
    title: "Route Planning & Confirmation",
    description:
      "We coordinate railway arrangements, travel routes, required medical equipment, and accompanying healthcare professionals for the planned journey.",
  },
  {
    title: "Patient Transfer & Onboard Care",
    description:
      "The patient is transferred with the planned medical support, with healthcare professionals providing appropriate monitoring and assistance throughout the train ambulance journey.",
  },
];

const faqs = [
  {
    question: "Which documents are required for train ambulance booking?",
    answer:
      "Medical reports, doctor prescriptions, patient identification, and other relevant medical records may be required to plan the transfer and arrange appropriate medical support.",
  },
  {
    question: "Can a patient be shifted from a nursing home to another city?",
    answer:
      "Yes. A train ambulance service can be planned for patients moving from nursing homes, private hospitals, or other healthcare facilities, depending on medical suitability and railway arrangements.",
  },
  {
    question:
      "Is train ambulance transportation suitable for bedridden patients?",
    answer:
      "Yes, bedridden patients may be considered for a rail ambulance service with suitable medical arrangements, patient handling support, and onboard care based on their condition.",
  },
  {
    question:
      "How is the patient's medical condition monitored during railway travel?",
    answer:
      "Depending on the patient's requirements, medical professionals can use appropriate monitoring equipment and provide necessary medical assistance throughout the train ambulance journey.",
  },
  {
    question:
      "Can train ambulance arrangements be made for interstate hospital transfers?",
    answer:
      "Yes. Train ambulance services across India can be coordinated for interstate patient transfers, subject to suitable railway routes, medical requirements, and travel arrangements.",
  },
  {
    question: "What happens after the train reaches the destination station?",
    answer:
      "The destination arrangements are coordinated in advance. Road ambulance support can be organized when required to transfer the patient from the railway station to the receiving hospital or destination.",
  },
  {
    question: "Can the medical equipment be customized for each patient?",
    answer:
      "Yes. The required ICU train ambulance setup is planned according to the patient's medical condition, including oxygen support, ventilator assistance, patient monitoring, and other necessary equipment.",
  },
  {
    question:
      "How can I check whether train ambulance transportation is suitable for my patient?",
    answer:
      "Contact our team and share the patient's medical reports and travel requirements. The medical needs, mobility, route, and required onboard facilities can then be reviewed before planning the transfer.",
  },
];

function cityHref(city, stateHref) {
  return getCityPageRoute(city) || `${stateHref}#cities`;
}

export default function India() {
  const [query, setQuery] = useState("");
  const [selectedState, setSelectedState] = useState("all");
  const normalizedQuery = query.trim().toLocaleLowerCase();

  const filteredStates = useMemo(
    () =>
      states
        .filter(
          (state) => selectedState === "all" || state.name === selectedState,
        )
        .map((state) => {
          if (!normalizedQuery)
            return { ...state, visibleCities: state.cities };
          if (state.name.toLocaleLowerCase().includes(normalizedQuery)) {
            return { ...state, visibleCities: state.cities };
          }
          const visibleCities = state.cities.filter((city) =>
            city.toLocaleLowerCase().includes(normalizedQuery),
          );
          return { ...state, visibleCities };
        })
        .filter((state) => state.visibleCities.length > 0),
    [normalizedQuery, selectedState],
  );

  const visibleCityCount = filteredStates.reduce(
    (total, state) => total + state.visibleCities.length,
    0,
  );

  useEffect(() => {
    document.title = "Train Ambulance Services Across India | Humancare";
    let description = document.querySelector('meta[name="description"]');
    if (!description) {
      description = document.createElement("meta");
      description.name = "description";
      document.head.appendChild(description);
    }
    description.content =
      "Find reliable train ambulance services across India with ICU-equipped transfers, trained medical professionals, railway coordination, and 24/7 patient transfer assistance.";
  }, []);

  return (
    <main className="india-page">
      <section className="india-hero">
        <div className="india-shell">
          <nav className="india-breadcrumbs" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span aria-hidden="true">/</span>
            <span>Service Locations</span>
          </nav>

          <div className="india-hero-grid">
            <div className="india-hero-copy">
              <span className="india-eyebrow">
                <span className="india-eyebrow-dot" />
                24/7 medical transfer coordination
              </span>
              <h1>Train Ambulance Services Across India</h1>
              <p>
                Humancare Train Ambulance provides reliable{" "}
                <strong>train ambulance services in India</strong> for patients
                requiring medically supervised long-distance transportation.
                Explore our available service locations and select your state or
                city to find the right <strong>rail ambulance service</strong>{" "}
                for your patient&apos;s transfer.
              </p>
              <div className="india-hero-actions">
                <a
                  className="india-button india-button-primary"
                  href="#locations"
                >
                  Find Train Ambulance in Your City
                  <ArrowDown size={17} aria-hidden="true" />
                </a>
                <a className="india-button india-button-ghost" href="#contact">
                  Contact Our Team
                  <ArrowRight size={17} aria-hidden="true" />
                </a>
              </div>
              <div className="india-hero-trust">
                <span>
                  <Check size={15} aria-hidden="true" />
                  ICU support planned to patient needs
                </span>
                <span>
                  <Check size={15} aria-hidden="true" />
                  Coordinated rail and road transfer
                </span>
              </div>
            </div>
            <div className="india-hero-art">
              <img
                src={indiaCoverage}
                alt="Illustrated map of India with train and ambulance transport"
                fetchPriority="high"
              />
              <div className="india-art-badge">
                <TrainFront size={19} aria-hidden="true" />
                <span>
                  <strong>Across India</strong>
                  <small>Medical rail transfers</small>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="india-benefits section-pad">
        <div className="india-shell">
          <div className="india-section-heading india-section-heading-inline">
            <div>
              <span className="india-kicker">Care coordinated end to end</span>
              <h2>Why Choose Humancare Train Ambulance?</h2>
            </div>
            <p>
              We coordinate long-distance patient transfers with medical
              support, railway arrangements, and dedicated assistance throughout
              the journey.
            </p>
          </div>
          <div className="india-benefit-grid">
            {benefits.map(({ icon, title, text }, index) => (
              <article className="india-benefit-card" key={title}>
                <div className="india-benefit-icon">
                  {createElement(icon, {
                    size: 22,
                    strokeWidth: 1.8,
                    "aria-hidden": true,
                  })}
                </div>
                <span className="india-card-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="india-locations section-pad" id="locations">
        <div className="india-shell">
          <div className="india-section-heading india-section-heading-centered">
            <span className="india-kicker">Find local service information</span>
            <h2>Explore Train Ambulance Services by State</h2>
            <p>
              Find <strong>train ambulance services across India</strong> by
              selecting your state and city. Explore location-specific
              information about medical transportation, railway connectivity,
              and patient transfer assistance available in each area.
            </p>
          </div>

          <div className="india-location-tools">
            <label className="india-search">
              <Search size={19} aria-hidden="true" />
              <span className="visually-hidden">Search by city or state</span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search your city, e.g., Prayagraj"
              />
              {query && (
                <button
                  type="button"
                  className="india-clear-search"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                >
                  Clear
                </button>
              )}
            </label>
            <label className="india-state-filter">
              <span className="visually-hidden">Filter by state</span>
              <select
                value={selectedState}
                onChange={(event) => setSelectedState(event.target.value)}
              >
                <option value="all">All states &amp; cities</option>
                {states.map((state) => (
                  <option value={state.name} key={state.name}>
                    {state.name}
                  </option>
                ))}
              </select>
              <ChevronDown size={17} aria-hidden="true" />
            </label>
            <span className="india-results-count" aria-live="polite">
              {visibleCityCount}{" "}
              {visibleCityCount === 1 ? "city" : "cities"}
            </span>
          </div>

          {filteredStates.length > 0 ? (
            <div className="india-state-grid">
              {filteredStates.map((state) => (
                <article className="india-state-card" key={state.name}>
                  <div className="india-state-card-heading">
                    <a href={state.href}>
                      <MapPin size={17} aria-hidden="true" />
                      <h3>{state.name}</h3>
                      <ArrowRight size={16} aria-hidden="true" />
                    </a>
                    <span>
                      {state.visibleCities.length}{" "}
                      {state.visibleCities.length === 1 ? "city" : "cities"}
                    </span>
                  </div>
                  <ul>
                    {state.visibleCities.map((city) => (
                      <li key={city}>
                        <a href={cityHref(city, state.href)}>
                          <MapPin size={14} aria-hidden="true" />
                          Train Ambulance in {city}
                        </a>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          ) : (
            <div className="india-no-results" role="status">
              <Search size={24} aria-hidden="true" />
              <h3>No matching city or state found</h3>
              <p>Try another search or view all service locations.</p>
              <button
                type="button"
                className="india-button india-button-primary"
                onClick={() => {
                  setQuery("");
                  setSelectedState("all");
                }}
              >
                View all locations
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="india-booking section-pad">
        <div className="india-shell">
          <div className="india-section-heading">
            <span className="india-kicker">A clear, supported process</span>
            <h2>How to Book a Train Ambulance in 4 Simple Steps</h2>
            <p>
              Arranging a <strong>train ambulance service</strong> is simple
              with the right assistance. Humancare Train Ambulance helps
              families coordinate medical requirements, railway arrangements,
              and patient transportation from start to finish.
            </p>
          </div>
          <div className="india-step-grid">
            {bookingSteps.map((step, index) => (
              <article className="india-step-card" key={step.title}>
                <span className="india-step-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="india-step-line" aria-hidden="true" />
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="india-contact section-pad" id="contact">
        <div className="india-shell">
          <div className="india-contact-card">
            <div className="india-contact-mark">
              <TrainFront size={25} aria-hidden="true" />
            </div>
            <span className="india-kicker">We are ready to help</span>
            <h2>Need a Train Ambulance for Your City?</h2>
            <p>
              Arrange safe and medically supervised long-distance patient
              transportation with <strong>Humancare Train Ambulance</strong>.
              Our team assists with medical assessment, railway coordination,
              onboard ICU arrangements, and destination transfer planning.
            </p>
            <p>
              Get in touch with our team to discuss your patient&apos;s
              requirements and plan the journey.
            </p>
            <a
              className="india-button india-button-primary"
              href="tel:+919833997373"
            >
              Book Train Ambulance
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            {/* <span className="india-contact-note">
              24/7 coordination · +91 98339 97373
            </span> */}
          </div>
        </div>
      </section>
      <ContactSection />
      <FAQSection
        eyebrow="Need a quick answer?"
        title="Frequently Asked Questions About Train Ambulance Services"
        description="Practical information to help you find a location and plan a medically supported patient transfer."
        faqs={faqs}
      />
    </main>
  );
}
