import { Link, useParams } from 'react-router-dom';
import { projectsData } from '../data/projectsData';
import './ProjectCaseStudy.css';

function ProjectCaseStudy({ project, links }) {
  const { caseStudy } = project;

  return (
    <section className="case-study">
      <article className="case-study__content">
        <Link to="/projects" className="case-study__back">← All projects</Link>
        <header className="case-study__hero">
          <div>
            <p className="case-study__meta">{project.category} · {project.year}</p>
            <h1>{project.title}</h1>
            <p className="case-study__summary">{project.description}</p>
            <div className="case-study__actions">
              {links.map(([label, href]) => (
                <a key={href} href={href} target="_blank" rel="noreferrer" className="case-study__action">
                  {label} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>
          <img
            src={project.image}
            alt=""
            className="case-study__mark"
            style={{ backgroundColor: caseStudy.markBackground }}
            width={120}
            height={120}
          />
        </header>

        <section className="case-study__story" aria-label="Project overview">
          <div>
            <h2>The problem</h2>
            <p>{caseStudy.problem}</p>
          </div>
          <div>
            <h2>The design decision</h2>
            <p>{caseStudy.decision}</p>
          </div>
        </section>

        <section className="case-study__walkthrough" aria-labelledby="walkthrough-title">
          <h2 id="walkthrough-title">How it works</h2>
          <p>{caseStudy.captureNote}</p>
          <ol className={`case-study__screens${caseStudy.mobileScreens ? ' case-study__screens--mobile' : ''}`}>
            {caseStudy.steps.map(({ title, description, image, alt, width, height }) => (
              <li key={image}>
                <figure>
                  <a href={image} target="_blank" rel="noreferrer" aria-label={`Open full-size screenshot: ${title} (new tab)`}>
                    <img src={image} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
                    <span aria-hidden="true">↗</span>
                  </a>
                  <figcaption>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ol>
        </section>

        <section className="case-study__story" aria-label="Project details">
          <div>
            <h2>My role</h2>
            <p>{project.role}</p>
            <h2>Technologies</h2>
            <p>{project.technologies}</p>
          </div>
          <div>
            <h2>Features</h2>
            <ul>
              {project.features.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
          </div>
        </section>
      </article>
    </section>
  );
}

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projectsData.find((entry) => String(entry.id) === id);
  const projectLinks = project ? [
    [project.caseStudy?.demoLabel || 'Visit project', project.demo],
    ['View source', project.github],
    [project.caseStudy?.downloadLabel || 'Download', project.download],
  ].filter(([, href]) => href && href !== '#') : [];

  if (project?.caseStudy) {
    return <ProjectCaseStudy project={project} links={projectLinks} />;
  }

  return (
    <section className="bg-[#FAF9F4] px-4 py-12 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-4xl">
        <Link to="/projects" className="mb-6 inline-block font-semibold text-[#1F3B2C] hover:underline">
          ← All projects
        </Link>
        {project ? (
          <article className="space-y-6 rounded-3xl bg-white p-6 text-[#1E1E1E] shadow-sm sm:p-10">
            <header>
              <p className="font-semibold text-[#1F3B2C]">{project.category} · {project.year}</p>
              <h1 className="mt-2 font-serif text-3xl font-bold sm:text-5xl">{project.title}</h1>
              <p className="mt-3 text-gray-600">{project.description}</p>
            </header>
            <img src={project.image} alt="" className={'max-h-80 w-full rounded-xl object-contain ' + (project.imageClassName || 'bg-[#F4F3EE]')} />
            <section className="space-y-2">
              <h2 className="text-xl font-bold">Overview</h2>
              <p>{project.overview}</p>
            </section>
            <section className="space-y-2">
              <h2 className="text-xl font-bold">Features</h2>
              <ul className="list-disc space-y-1 pl-5">
                {project.features.map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
            </section>
            <section className="space-y-2">
              <h2 className="text-xl font-bold">Technologies</h2>
              <p>{project.technologies}</p>
            </section>
            <section className="space-y-2">
              <h2 className="text-xl font-bold">My role</h2>
              <p>{project.role}</p>
            </section>
            {projectLinks.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {projectLinks.map(([label, href]) => (
                  <a key={label} href={href} target="_blank" rel="noreferrer" className="rounded-full bg-[#1F3B2C] px-4 py-2 font-semibold text-white hover:bg-[#345644]">
                    {label}
                  </a>
                ))}
              </div>
            )}
          </article>
        ) : (
          <h1 className="font-serif text-3xl font-bold">Project not found</h1>
        )}
      </div>
    </section>
  );
}
