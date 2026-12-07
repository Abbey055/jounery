// src/components/Skills.jsx
import { Link } from 'react-router-dom';
import { toolGroups } from '../data/toolsData';
import Icon from './Icon';

const additionalSkills = [
  { title: 'Data Analysis', path: '/skills/data-analysis', image: '/images/data-analysis.jpg', icon: 'fa-solid fa-chart-line', description: 'Turning raw information into clear insights, reports, and practical decisions.' },
  { title: 'Virtual Assistant', path: '/skills/virtual-assistant', image: '/images/virtual-assistant.jpg', icon: 'fa-solid fa-headset', description: 'Helping people and teams stay organized, responsive, and focused on what matters.' }
];

export default function Skills() {
  return (
    <div className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 bg-[#FAF9F4] scroll-mt-20 min-[821px]:scroll-mt-0" id="skills">
      <div className="max-w-7xl mx-auto">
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

        <div className="grid md:grid-cols-2 gap-5 sm:gap-7 mt-12 sm:mt-16 max-w-5xl mx-auto">
          {additionalSkills.map((skill) => (
            <Link key={skill.path} to={skill.path} className="group flex flex-col sm:flex-row gap-5 items-center sm:items-stretch bg-white border border-[#E5E3DA] rounded-2xl p-5 sm:p-6 hover:-translate-y-1 hover:shadow-lg transition">
              <div className="w-full sm:w-36 h-36 rounded-xl overflow-hidden bg-[#F4F3EE] flex-shrink-0 relative">
                <img src={skill.image} alt="" className="w-full h-full object-cover" onError={(event) => { event.currentTarget.style.display = 'none'; }} />
                <div className="absolute inset-0 flex items-center justify-center text-[#EFA83C]" aria-hidden="true"><i className={`${skill.icon} text-4xl`}></i></div>
              </div>
              <div className="text-center sm:text-left flex flex-col justify-center">
                <span className="text-[#EFA83C] text-xs font-semibold uppercase tracking-wider">Skill</span>
                <h4 className="text-xl font-bold text-[#1F3B2C] mt-1 mb-2 group-hover:text-[#EFA83C] transition">{skill.title}</h4>
                <p className="text-[#6B6B62] text-sm leading-relaxed">{skill.description}</p>
                <span className="inline-flex items-center justify-center sm:justify-start gap-2 text-[#1F3B2C] font-semibold text-sm mt-4">Explore skill <span className="text-[#EFA83C]">→</span></span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
