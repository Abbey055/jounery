export default function CodinexExperience() {
  return (
    <section
      id="professional-experience"
      aria-labelledby="professional-experience-heading"
      className="mt-10 scroll-mt-24 sm:mt-14 md:mt-16"
    >
      <div className="mb-5 md:mb-7">
        <span className="mb-3 block text-[0.7rem] font-semibold tracking-wider text-[#EFA83C] sm:mb-4 sm:text-sm">
          Work History
        </span>
        <h3
          id="professional-experience-heading"
          className="font-serif text-2xl font-bold italic leading-tight text-[#1E1E1E] sm:text-3xl md:text-4xl lg:text-5xl"
        >
          Professional <span className="text-[#EFA83C]">Experience</span>
        </h3>
      </div>

      <div className="grid gap-y-4 md:grid-cols-[30%_minmax(0,1fr)]">
        <div className="flex items-center justify-center">
          <img
            src="/images/codinex-logo.webp"
            alt="Codinex logo"
            width="480"
            height="480"
            loading="lazy"
            decoding="async"
            className="h-auto w-20 object-contain sm:w-24 md:w-36"
          />
        </div>

        <div className="min-w-0 md:pl-6 lg:pl-10">
          <h4 className="text-2xl font-bold leading-tight text-[#1F3B2C] sm:text-3xl">Codinex</h4>
          <p className="mt-2 text-base font-semibold text-[#1E1E1E] sm:text-lg">
            Assistant Software Development Trainer
          </p>
          <p className="mt-2 flex flex-wrap gap-x-2 gap-y-1 text-sm leading-relaxed text-gray-600">
            <span className="whitespace-nowrap">
              <time dateTime="2026-06">June 2026</time> – <time dateTime="2026-07">July 2026</time>
            </span>
            <span aria-hidden="true">|</span>
            <span className="whitespace-nowrap">Mbarara, Uganda</span>
          </p>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-gray-600 sm:text-base">
            Trained and mentored university students in web and mobile application development,
            database management, REST API integration, version control and application deployment
            through practical, project-based learning.
          </p>

          <h5 className="mt-6 text-sm font-bold text-[#1E1E1E]">Key Impact</h5>
          <ul className="mt-2 grid max-w-sm grid-cols-2 gap-x-5 sm:gap-x-8">
            <li>
              <span className="block text-3xl font-bold tabular-nums leading-none text-[#1F3B2C] sm:text-4xl">250</span>
              <span className="mt-1.5 block text-sm text-gray-600">Students trained</span>
            </li>
            <li>
              <span className="block text-3xl font-bold tabular-nums leading-none text-[#1F3B2C] sm:text-4xl">249</span>
              <span className="mt-1.5 block text-sm text-gray-600">Projects completed</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
