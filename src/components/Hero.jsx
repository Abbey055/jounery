import { ArrowDown, ArrowUpRight, ChartNoAxesColumnIncreasing, CodeXml, Cpu } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import portrait from '../assets/images/abbey-hero.webp';
import './Hero.css';

const workAreas = [
  { title: 'Software Development', Icon: CodeXml },
  { title: 'Data Analytics', Icon: ChartNoAxesColumnIncreasing },
  { title: 'Artificial Intelligence', Icon: Cpu },
];

const specialties = [
  'Web Development',
  'Mobile App Development',
  'Artificial Intelligence',
  'IT Support & Troubleshooting',
  'Data Analytics',
  'Graphics Design',
  'Software Development',
  'System Development',
  'Database Management',
  'Backend & API Development',
  'Machine Learning',
  'Natural Language Processing',
  'Business Automation',
  'Digital Technology Solutions',
];

const rotationInterval = 2500;

function HeroHeading() {
  const [step, setStep] = useState(0);
  const activeIndex = step % specialties.length;
  const previousIndex = step > 0 ? (step - 1) % specialties.length : -1;

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer;

    function updateRotation() {
      window.clearInterval(timer);
      if (reducedMotion.matches) {
        setStep(0);
        return;
      }
      timer = window.setInterval(() => setStep((current) => current + 1), rotationInterval);
    }

    updateRotation();
    reducedMotion.addEventListener('change', updateRotation);
    return () => {
      window.clearInterval(timer);
      reducedMotion.removeEventListener('change', updateRotation);
    };
  }, []);

  return (
    <>
      <h1 id="hero-heading">
        I specialize in<span className="sr-only"> {specialties[0]}</span>
        <span className="portfolio-hero__specialties" aria-hidden="true">
          {specialties.map((specialty, index) => (
            <em
              key={specialty}
              data-active={index === activeIndex && !step ? '' : undefined}
              data-enter={index === activeIndex && step > 0 ? '' : undefined}
              data-exit={index === previousIndex ? '' : undefined}
            >
              {specialty}
            </em>
          ))}
        </span>
      </h1>
      <p className="sr-only">Other specialties include {specialties.slice(1).join(', ')}.</p>
    </>
  );
}

export default function Hero() {
  return (
    <section id="home" className="portfolio-hero" aria-labelledby="hero-heading">
      <div className="portfolio-hero__inner">
        <header className="portfolio-hero__heading">
          <p className="portfolio-hero__availability">
            <span aria-hidden="true" />
            Open to new opportunities
          </p>
          <HeroHeading />
        </header>

        <div className="portfolio-hero__composition">
          <figure className="portfolio-hero__portrait">
            <svg className="portfolio-hero__arcs" viewBox="0 0 300 300" aria-hidden="true" focusable="false">
              <path
                className="portfolio-hero__arc portfolio-hero__arc--left"
                d="M138 14 A137 137 0 0 0 138 286"
                pathLength="100"
                vectorEffect="non-scaling-stroke"
              />
              <path
                className="portfolio-hero__arc portfolio-hero__arc--right"
                d="M162 14 A137 137 0 0 1 162 286"
                pathLength="100"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            <img
              src={portrait}
              alt="Ssenkubuge Abbey"
              width="360"
              height="612"
              decoding="async"
              fetchPriority="high"
            />
          </figure>

          <div className="portfolio-hero__about motion-slide-left">
            <h2 className="portfolio-hero__label"><span aria-hidden="true">01 / </span>About me</h2>
            <p>
              I&apos;m Ssenkubuge Abbey, a technology professional based in Uganda, working at the
              intersection of software development, data analytics and artificial intelligence.
            </p>
            <Link to="/about" className="portfolio-hero__story">
              Discover my story <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="portfolio-hero__work motion-slide-right">
            <h2 className="portfolio-hero__label"><span aria-hidden="true">02 / </span>What I do</h2>
            <ul>
              {workAreas.map(({ title, Icon }) => (
                <li key={title}>
                  <Icon size={21} strokeWidth={1.65} aria-hidden="true" />
                  {title}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="portfolio-hero__actions">
          <Link to="/#projects" className="portfolio-hero__button portfolio-hero__button--primary">
            Explore My Work <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
          <Link to="/#contact" className="portfolio-hero__button">Get in Touch</Link>
        </div>

        <Link to="/#portfolio-focus" className="portfolio-hero__scroll">
          <ArrowDown size={16} aria-hidden="true" />
          Scroll to discover
        </Link>
      </div>
    </section>
  );
}
