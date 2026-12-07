import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Availability.css';

export default function Availability() {
  return (
    <section id="availability" className="availability-section" aria-labelledby="availability-heading">
      <div className="availability-banner">
        <div className="availability-copy">
          <p className="availability-status">
            <span className="availability-status-dot" aria-hidden="true" />
            Available for new opportunities
          </p>
          <h2 id="availability-heading">
            Let&apos;s build <em>something useful.</em>
          </h2>
          <p className="availability-description">
            I&apos;m open to freelance projects, internships, collaborations, and remote support opportunities.
          </p>
        </div>

        <Link to="/contact" className="availability-action">
          Start a conversation
          <ArrowUpRight size={20} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
