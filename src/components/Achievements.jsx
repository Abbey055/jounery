import './Achievements.css';

const certificates = [
  {
    title: 'Introduction to Front End Development',
    details: 'Ssenkubuge Abbey · 26th September 2026',
    preview: '/images/abbey-preview.png',
    pdf: '/images/abbey.pdf',
  },
  {
    title: 'SQL Projects',
    details: 'Ssenkubuge Abbey · 27th September 2026',
    preview: '/images/abbey-sql-preview.png',
    pdf: '/images/abbey-sql.pdf',
  },
  {
    title: 'Website Strategy, Enhancement and Optimisation',
    details: 'African Population and Health Research Center (APHRC) · 17 March 2026',
    preview: '/images/abbey-aphrc-website-strategy.webp',
    pdf: '/images/abbey-aphrc-website-strategy.pdf',
  },
];

export default function Achievements() {
  return (
    <section className="achievements-section" id="achievements" aria-labelledby="achievements-title">
      <div className="achievements-container">
        <div className="achievements-heading">
          <span className="achievements-eyebrow" id="achievements-title">Achievements</span>
        </div>

        <div className="achievements-list">
          {certificates.map(({ title, details, preview, pdf }) => (
            <article className="achievement-card" key={pdf}>
              <div className="certificate-stack" aria-hidden="true">
                <span />
                <span />
                <span />
                <div className="certificate-preview">
                  <img src={preview} alt="" loading="lazy" decoding="async" />
                </div>
              </div>

              <div className="achievement-copy">
                <span className="achievement-label">Featured certificate</span>
                <h3>{title}</h3>
                <p>{details}</p>
                <div className="achievement-actions">
                  <a className="reference-button achievement-button" href={pdf} target="_blank" rel="noreferrer" aria-label={`View certificate for ${title} (opens in a new tab)`}>
                    <span>View certificate</span>
                    <span className="button-icon-shift" aria-hidden="true">→</span>
                  </a>
                  <a className="reference-button reference-button--secondary achievement-button" href={pdf} download aria-label={`Download PDF certificate for ${title}`}>
                    <span>Download PDF</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
