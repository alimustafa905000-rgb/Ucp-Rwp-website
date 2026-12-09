import './FaqAccordion.css';

/**
 * Accessible FAQ list built on native <details>/<summary>,
 * so it works with keyboard and screen readers out of the box.
 */
export default function FaqAccordion({ title, intro, items }) {
  return (
    <section className="faq-section" aria-labelledby="faq-heading">
      <div className="faq-inner">
        <div className="faq-head reveal">
          <div className="faq-eyebrow">❓ FAQ</div>
          <h2 id="faq-heading">{title}</h2>
          {intro && <p>{intro}</p>}
        </div>

        <div className="faq-list">
          {items.map((item, idx) => (
            <details
              key={item.question}
              className="faq-item reveal"
              style={{ transitionDelay: `${idx * 0.06}s` }}
            >
              <summary>
                <span>{item.question}</span>
                <span className="faq-icon" aria-hidden="true">+</span>
              </summary>
              <div className="faq-answer">{item.answer}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
