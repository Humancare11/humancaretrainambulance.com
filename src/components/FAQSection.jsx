import { MessageCircle } from "lucide-react";
import "./FAQSection.css";

export const sharedServiceFaqs = [
  {
    question: "Which documents are needed to plan a train ambulance transfer?",
    answer: "Medical reports, prescriptions, patient identification, and other relevant records can help the team assess the patient's needs and plan suitable medical support.",
  },
  {
    question: "Can a bedridden patient travel by train ambulance?",
    answer: "A transfer may be planned for a bedridden patient when railway travel is medically suitable. The patient's condition, mobility, route, and required onboard care should be assessed first.",
  },
  {
    question: "Can road ambulance support be arranged at both ends of the journey?",
    answer: "Road ambulance coordination can be included when required, connecting the patient's pickup location to the departure station and the destination station to the receiving hospital or location.",
  },
  {
    question: "How can I find out whether train ambulance travel is suitable?",
    answer: "Share the patient's medical details, current location, destination, and travel requirements with the coordination team so the case can be reviewed before arrangements are made.",
  },
];

/** Reusable FAQ section matching the dark FAQ treatment on /india. */
export default function FAQSection({
  eyebrow = "Need a quick answer?",
  title = "Frequently Asked Questions",
  description = "Find clear answers to common questions.",
  contactHref = "tel:+919833997373",
  contactLabel = "Talk to our team",
  faqs = [],
  className = "",
  id,
  idAlias,
}) {
  return (
    <section className={`hc-faq ${className}`.trim()} id={id}>
      <div className="hc-faq-shell">
        {idAlias && <span className="hc-faq-anchor" id={idAlias} aria-hidden="true" />}
        <div className="hc-faq-layout">
          <div className="hc-faq-intro">
            <span className="hc-faq-eyebrow">{eyebrow}</span>
            <h2>{title}</h2>
            <p>{description}</p>
            {contactHref && contactLabel && (
              <a href={contactHref} className="hc-faq-contact">
                <MessageCircle size={17} aria-hidden="true" />
                {contactLabel}
              </a>
            )}
          </div>
          <div className="hc-faq-list">
            {faqs.map((faq, index) => (
              <details className="hc-faq-item" key={faq.question}>
                <summary>
                  <span className="hc-faq-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{faq.question}</span>
                  <span className="hc-faq-toggle" aria-hidden="true" />
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
