// src/components/Skills.jsx
import { Link } from 'react-router-dom';
import { toolGroups } from '../data/toolsData';
import Icon from './Icon';

const additionalSkills = [
  { title: 'Data Analysis', path: '/skills/data-analysis', image: '/images/data-analysis.jpg', description: 'Turning raw information into clear insights, reports, and practical decisions.' },
  { title: 'Virtual Assistant', path: '/skills/virtual-assistant', image: '/images/virtual-assistant.jpg', description: 'Helping people and teams stay organized, responsive, and focused on what matters.' }
];

export default function Skills() {
  return (
    <div className="scroll-mt-20 min-[821px]:scroll-mt-0" id="skills">
      <div className="bg-[#FAF9F4] px-4 py-12 sm:px-6 sm:py-16 md:py-20">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16">
          <span className="text-[#EFA83C] font-semibold text-[0.7rem] sm:text-sm">Languages &amp; Tools</span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1E1E1E] font-serif italic mt-1 sm:mt-2">
            <span className="text-[#EFA83C]">Exploring the Tools</span><br />Behind My Builds
          </h2>
        </div>

        <div id="tools" className="mx-auto max-w-6xl space-y-8 scroll-mt-24 sm:space-y-10">
          {toolGroups.map(({ title, tools }) => (
            <div key={title} className="text-center">
              <h3 className="mb-4 text-base font-bold text-[#1E1E1E] sm:mb-5 sm:text-lg">{title}</h3>
              <ul aria-label={title} className="flex flex-wrap justify-center gap-x-2.5 gap-y-4 sm:gap-x-3 sm:gap-y-5">
                {tools.map(({ name, color, icon, symbol }) => (
                  <li key={name} className="flex w-[4.5rem] flex-col items-center gap-2 sm:w-24">
                    <div
                      className={'flex h-12 w-12 items-center justify-center rounded-full bg-[#F4F3EE] shadow-sm sm:h-16 sm:w-16' + (color ? '' : ' text-[#1E1E1E]')}
                      style={{ color }}
                    >
                      {symbol ? (
                        <Icon name={symbol} className="h-6 w-6 sm:h-8 sm:w-8" />
                      ) : (
                        <i className={icon + ' text-xl sm:text-[1.75rem]'} aria-hidden="true" />
                      )}
                    </div>
                    <span className="w-full text-[0.7rem] font-semibold leading-snug text-[#1E1E1E] sm:text-xs">
                      {name}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <section className="scroll-mt-24 bg-white px-4 py-10 sm:px-6 sm:py-14" id="featured-skills" aria-label="Featured skills">
        <div className="mx-auto grid max-w-4xl gap-5 min-[700px]:grid-cols-2 md:gap-7">
          {additionalSkills.map((skill) => (
            <Link key={skill.path} to={skill.path} aria-label={`Explore ${skill.title}`} className="group flex min-w-0 flex-col rounded-2xl border border-[#E5E3DA] bg-white p-3 hover:border-[#237552] hover:shadow-md sm:p-4">
              <div className="aspect-video overflow-hidden rounded-xl bg-[#F4F3EE]">
                <img src={skill.image} alt="" className="h-full w-full object-contain" loading="lazy" decoding="async" />
              </div>
              <div className="flex flex-1 flex-col px-2 pb-2 pt-5 sm:px-3 sm:pb-3">
                <h3 className="mb-2 text-xl font-bold text-[#1F3B2C] sm:text-2xl">{skill.title}</h3>
                <p className="mb-5 max-w-[32ch] text-sm leading-relaxed text-gray-600">{skill.description}</p>
                <span className="mt-auto inline-flex items-center gap-2 self-start text-sm font-semibold text-[#1F3B2C] group-hover:underline">
                  Explore skill <span className="text-[#EFA83C]" aria-hidden="true">→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
