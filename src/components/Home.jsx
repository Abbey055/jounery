// src/components/Home.jsx
import Services from './Services';
import Skills from './Skills';
import Projects from './Projects';
import EducationWork from './EducationWork';
import CodinexExperience from './CodinexExperience';
import Contact from './Contact';
import FAQ from './FAQ';
import Testimonials from './Testimonials';
import WorkProcess from './WorkProcess';
import Availability from './Availability';
import Videos from './Videos';
import Achievements from './Achievements';
import Hero from './Hero';
import MedAxisFeature from './MedAxisFeature';

export default function Home() {
  const tickerItems = ['App Design', 'Website Design', 'Dashboard', 'Wireframe', 'UI/UX Design', 'Mobile App', 'Prototype'];

  return (
    <div className="home-page bg-white min-h-screen font-sans text-[#1E1E1E]">

      <Hero />

      <section id="portfolio-focus" aria-label="Areas of work and skills" className="relative w-full overflow-hidden mt-4 sm:mt-6">
        <div className="relative" style={{ backgroundColor: '#F2A51A' }}>
          <div className="absolute bottom-0 left-0 right-0 h-2" style={{ backgroundColor: '#1F3B2C' }}></div>
          <div className="absolute -top-3 sm:-top-4 left-0 right-0 h-6 sm:h-8" style={{ backgroundColor: '#F2A51A', borderRadius: '50% 50% 0 0 / 100% 100% 0 0' }}></div>

          <div className="flex animate-marquee whitespace-nowrap py-2 sm:py-3 pt-4 sm:pt-5 pb-3 sm:pb-4">
            {[...tickerItems, ...tickerItems, ...tickerItems, ...tickerItems].map((item, i) => (
              <div key={i} className="flex items-center mx-3 sm:mx-4">
                <span className="text-[#1F3B2C] font-semibold text-[10px] sm:text-sm">{item}</span>
                <span className="ml-3 sm:ml-4 text-[#1F3B2C] text-sm sm:text-lg">✻</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <MedAxisFeature />
      <Achievements />
      <Services />
      <WorkProcess />
      <Skills />
      <Projects />
      <Videos />
      <EducationWork>
        <CodinexExperience />
      </EducationWork>
      <Testimonials />
      <Availability />
      <Contact />
      <FAQ />
    </div>
  );
}
