// src/components/Services.jsx
import { Link } from 'react-router-dom';

export default function Services() {
  const services = [
    {
      icon: '/images/web.jpg',
      title: 'Web Development',
      description: 'I build fast, responsive websites and web applications using modern technologies like React, JavaScript, and Tailwind CSS. From simple landing pages to complex web platforms, I deliver solutions that are both functional and mobile-friendly.',
      bgColor: '#E3F0FA'
    },
    {
      icon: '/images/app.jpg',
      title: 'Mobile App Development',
      description: 'I create native Android applications using Java and Firebase. My apps are built with clean user interfaces, smooth performance, and practical features that solve real problems for users.',
      bgColor: '#FFE8E8'
    },
    {
      icon: '/images/IT.jpg',
      title: 'IT Systems & Support',
      description: 'I design and implement practical IT systems, dashboards, and infrastructure that keep organizations running smoothly. From database planning to system architecture, I deliver reliable and scalable solutions.',
      bgColor: '#FFF3E0'
    },
    {
      icon: '/images/Control-Statements-in-Python.jpg',
      title: 'Training & Mentorship',
      description: 'I teach practical digital skills through clear, hands-on sessions in programming, web development, data, and everyday technology.',
      bgColor: '#F0EBFF'
    }
  ];

  const packages = [
    {
      name: 'Website Development',
      price: 'From UGX Negotiable',
      description: 'A responsive, professional website built around your goals and audience.',
      features: ['Responsive design', 'Up to 5 pages', 'Contact form setup', 'Basic SEO and deployment'],
      accent: false
    },
    {
      name: 'Data Analysis Reports',
      price: 'From Negotiable',
      description: 'Clear analysis that turns your spreadsheet or dataset into useful insight.',
      features: ['Data cleaning', 'Charts and visual summaries', 'Key findings report', 'One revision included'],
      accent: true
    },
    {
      name: 'Virtual Assistant Support',
      price: 'From UGX 25,000 / hour',
      description: 'Reliable remote support for research, organization, documentation, and admin tasks.',
      features: ['Flexible support hours', 'Online research', 'Data entry and documents', 'Clear progress updates'],
      accent: false
    },
    {
      name: 'Training & Mentorship',
      price: 'From UGX 50,000 / session',
      description: 'Practical, beginner-friendly guidance for programming, web development, data, and digital tools.',
      features: ['One-on-one or group sessions', 'Practical exercises', 'Progress-focused learning', 'Beginner-friendly support'],
      accent: false
    }
  ];

  return (
    <div className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 bg-white scroll-mt-20 min-[821px]:scroll-mt-0" id="services">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8 sm:mb-10 md:mb-16">
          <div>
            <span className="text-[#EFA83C] font-semibold text-[0.7rem] sm:text-sm">Services</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1E1E1E] mt-0.5 sm:mt-1">
              <span className="text-[#EFA83C] italic font-serif">Services</span> I Provide
            </h2>
          </div>

          <Link 
            to="/services" 
            className="inline-flex items-center bg-[#1F3B2C] text-white pl-2.5 sm:pl-4 md:pl-5 pr-0.5 sm:pr-1 py-1 rounded-full font-semibold text-[10px] sm:text-xs md:text-sm hover:bg-[#16291D] transition shrink-0"
          >
            <span className="mr-1 sm:mr-1.5 md:mr-2 whitespace-nowrap">View All Services</span>
            <span className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 rounded-full bg-[#EFA83C] flex items-center justify-center">
              <svg className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </span>
          </Link>
        </div>

        <ul
          aria-label="Services offered"
          className="grid gap-4 sm:auto-rows-fr sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 xl:gap-6"
        >
          {services.map((service) => (
            <li
              key={service.title}
              className="flex min-w-0 flex-col items-center rounded-2xl border border-[#E5E3DA] bg-[#F8F9F4] px-5 py-6 text-center hover:border-[#1F3B2C]/30 motion-safe:transition-colors sm:px-6 sm:py-7"
            >
              <div
                className="mb-4 flex h-16 w-16 items-center justify-center rounded-full sm:mb-5 sm:h-[4.5rem] sm:w-[4.5rem]"
                style={{ backgroundColor: service.bgColor }}
              >
                <img
                  src={service.icon}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-11 w-11 rounded-full object-cover sm:h-12 sm:w-12"
                />
              </div>

              <h3 className="mb-2.5 text-base font-bold leading-snug tracking-tight text-[#1E1E1E] lg:max-xl:min-h-[2.75rem] min-[1400px]:text-lg">
                {service.title}
              </h3>
              <p className="max-w-sm text-sm leading-relaxed text-gray-600">{service.description}</p>

              <div className="mt-auto pt-4">
                <Link
                  to="/#contact"
                  aria-label={'Learn more about ' + service.title}
                  className="group inline-flex min-h-[44px] items-center gap-2 rounded px-2 text-sm font-semibold text-[#1F3B2C] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
                >
                  Learn more
                  <svg aria-hidden="true" className="h-4 w-4 text-[#EFA83C] motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-16 sm:mt-20">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
            <span className="text-[#EFA83C] font-semibold text-[0.7rem] sm:text-sm">Packages</span>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1E1E1E] mt-1">
              Simple ways to <span className="text-[#EFA83C] italic font-serif">work together</span>
            </h3>
            <p className="text-[#9B9B92] text-xs sm:text-sm leading-relaxed mt-3">Starting prices are estimates. Every package can be adjusted to match your project.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {packages.map((pkg) => (
              <div key={pkg.name} className={`motion-push rounded-2xl p-6 sm:p-7 border ${pkg.accent ? 'bg-[#1F3B2C] border-[#1F3B2C] text-white' : 'bg-[#FAF9F4] border-[#E5E3DA] text-[#1E1E1E]'}`}>
                {pkg.accent && <span className="inline-block bg-[#EFA83C] text-white text-[0.65rem] font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-4">Popular</span>}
                <h4 className={`text-lg font-bold ${pkg.accent ? 'text-white' : 'text-[#1F3B2C]'}`}>{pkg.name}</h4>
                <p className={`text-xl font-bold mt-3 ${pkg.accent ? 'text-[#EFA83C]' : 'text-[#1F3B2C]'}`}>{pkg.price}</p>
                <p className={`text-xs leading-relaxed mt-3 min-h-[3.5rem] ${pkg.accent ? 'text-white/70' : 'text-[#6B6B62]'}`}>{pkg.description}</p>
                <ul className="space-y-2.5 mt-5 mb-6">
                  {pkg.features.map((feature) => <li key={feature} className={`flex gap-2 text-xs ${pkg.accent ? 'text-white/80' : 'text-[#6B6B62]'}`}><span className="text-[#EFA83C]">✓</span>{feature}</li>)}
                </ul>
                <a href="#contact" className={`inline-flex items-center gap-2 font-semibold text-sm hover:gap-3 transition ${pkg.accent ? 'text-[#EFA83C]' : 'text-[#1F3B2C]'}`}>Request a quote <span>→</span></a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
