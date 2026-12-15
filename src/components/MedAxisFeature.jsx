import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { projectsData } from '../data/projectsData';
import './MedAxisFeature.css';

const project = projectsData.find(({ id }) => id === 8);
const { steps } = project.caseStudy;
const caseStudyPath = `/projects/${project.id}`;

export default function MedAxisFeature() {
  const [activeStep, setActiveStep] = useState(0);
  const preview = steps[activeStep];

  return (
    <section id="medaxis" className="medaxis-feature" aria-labelledby="medaxis-name medaxis-heading">
      <div className="medaxis-feature__panel">
        <div className="medaxis-feature__intro">
          <p id="medaxis-name" className="medaxis-feature__brand">
            <img src={project.image} alt="" width={32} height={32} loading="lazy" />
            MedAxis
          </p>
          <h2 id="medaxis-heading">From spreadsheets to <em>clear reports.</em></h2>
          <p className="medaxis-feature__summary">
            A workspace for healthcare teams to review spreadsheet data, build dashboards,
            and prepare reports from approved records.
          </p>
          <div className="medaxis-feature__actions">
            <a href={project.demo} target="_blank" rel="noreferrer" className="medaxis-feature__primary">
              Open web app <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <Link to={caseStudyPath} className="medaxis-feature__secondary">
              Read the case study <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="medaxis-feature__walkthrough">
          <h3 id="medaxis-workflow-heading">How it works</h3>
          <div className="medaxis-feature__steps" role="group" aria-labelledby="medaxis-workflow-heading">
            {steps.map(({ title, shortTitle }, index) => (
              <button
                key={title}
                type="button"
                className="medaxis-feature__step"
                aria-pressed={activeStep === index}
                onClick={() => setActiveStep(index)}
              >
                <span aria-hidden="true">{index + 1}</span> {shortTitle}
              </button>
            ))}
          </div>
          <figure className="medaxis-feature__preview">
            <Link
              to={caseStudyPath}
              className="medaxis-feature__screen"
              aria-label="See full-size MedAxis screenshots in the case study"
            >
              <img
                key={preview.image}
                src={preview.image}
                alt={preview.alt}
                width={preview.width}
                height={preview.height}
                loading={activeStep === 0 ? 'lazy' : 'eager'}
                decoding="async"
              />
              <span className="medaxis-feature__expand" aria-hidden="true">
                <ArrowUpRight size={19} />
              </span>
            </Link>
            <figcaption>
              <p aria-live="polite">{preview.description}</p>
              <p className="medaxis-feature__demo-note">Screenshots use synthetic demo data.</p>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
