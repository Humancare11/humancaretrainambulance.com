import { MessageCircle } from "lucide-react";
import "./FAQSection.css";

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
