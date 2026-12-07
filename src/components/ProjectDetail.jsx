import { Link, useParams } from 'react-router-dom';
import { projectsData } from '../data/projectsData';

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projectsData.find((entry) => String(entry.id) === id);
  const projectLinks = project ? [
    ['Visit project', project.demo],
    ['View source', project.github],
    ['Download', project.download],
  ].filter(([, href]) => href && href !== '#') : [];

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
