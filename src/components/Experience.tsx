import React, { useEffect } from "react";
import SectionHeader from "./SectionHeader";
import AOS from "aos";
import "aos/dist/aos.css";

const experiences = [
  {
    title: "Full Stack Developer",
    company: "InsureCow",
    duration: "Sep 2026 – Present",
    current: true,
    location: null,
    highlights: [
      "Develop and maintain React user interfaces for the ERP project.",
      "Implement new features and enhancements in collaboration with the project team.",
      "Contribute to cross-platform mobile development using Flutter and Dart.",
    ],
    tags: ["React", "Flutter", "Dart", "ERP"],
  },
  {
    title: "Junior Software Engineer",
    company: "The Christian Cooperative Credit Union Limited",
    duration: "Mar 2024 – Mar 2026",
    current: false,
    location:
      "Rev. Fr. Charles J. Young Bhaban, 173/1/A, East Tejturi Bazar, Tejgaon, Dhaka",
    highlights: [
      "Developed and maintained a large-scale ERP system built with C# and ASP.NET MVC 5.",
      "Enhanced existing modules and improved functionality based on business requirements.",
      "Implemented secure server-side solutions using MVC architecture.",
      "Diagnosed and resolved production issues, with debugging, testing and troubleshooting to keep the application stable.",
    ],
    tags: ["C#", "ASP.NET MVC 5", "SQL"],
  },
  {
    title: "Assistant Software Engineer",
    company: "Pulse Tech Ltd.",
    duration: "Jan 2023 – Feb 2024",
    current: false,
    location: "31 Segun Bagicha Rd, Dhaka",
    highlights: [
      "Designed and developed applications for both iOS and Android.",
      "Analyzed user requirements, created prototypes and wrote clean, efficient code.",
    ],
    tags: ["iOS", "Android", "Prototyping"],
  },
];

const Experience = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      offset: 80,
    });
  }, []);

  return (
    <section id="experience" className="py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Working "
          highlight="Experience"
          subtitle="A journey through my professional career and the impact I've made"
        />

        <div className="relative mt-12">
          {/* Vertical timeline line */}
          <div className="absolute left-3 sm:left-4 top-2 bottom-2 w-px bg-gradient-to-b from-portfolio-accent via-portfolio-accent/40 to-transparent" />

          <ol className="space-y-10">
            {experiences.map((exp, index) => (
              <li
                key={`${exp.company}-${index}`}
                className="relative pl-10 sm:pl-14"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                {/* Timeline marker */}
                <span
                  className={`absolute left-0 sm:left-1 top-2 flex h-6 w-6 items-center justify-center rounded-full border-4 border-portfolio-bg ${
                    exp.current
                      ? "bg-portfolio-accent ring-4 ring-portfolio-accent/20"
                      : "bg-portfolio-accent/70"
                  }`}
                  aria-hidden="true"
                />

                <article className="group rounded-2xl border border-gray-700/50 bg-gray-800/50 p-6 sm:p-8 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-portfolio-accent/60 hover:shadow-[0_8px_24px_rgba(60,121,158,0.35)]">
                  {/* Header */}
                  <header className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="font-montserrat text-xl sm:text-2xl font-bold text-portfolio-accent">
                        {exp.title}
                      </h3>
                      <h4 className="mt-1 text-base sm:text-lg font-semibold text-portfolio-text">
                        {exp.company}
                      </h4>
                    </div>

                    <div className="flex items-center gap-2 sm:flex-col sm:items-end">
                      <span className="whitespace-nowrap rounded-full bg-portfolio-accent/10 px-3 py-1 text-sm font-medium text-portfolio-text/80">
                        {exp.duration}
                      </span>
                      {exp.current && (
                        <span className="rounded-full bg-emerald-500/15 px-3 py-0.5 text-xs font-semibold uppercase tracking-wide text-emerald-400">
                          Current
                        </span>
                      )}
                    </div>
                  </header>

                  {exp.location && (
                    <p className="mt-3 text-sm text-portfolio-text/60">
                      📍 {exp.location}
                    </p>
                  )}

                  {/* Highlights */}
                  <ul className="mt-5 space-y-2.5">
                    {exp.highlights.map((item, i) => (
                      <li
                        key={i}
                        className="relative pl-5 text-sm sm:text-base leading-relaxed text-portfolio-text/80"
                      >
                        <span className="absolute left-0 top-2.5 h-1.5 w-1.5 rounded-full bg-portfolio-accent" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  {/* Skill tags */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-portfolio-accent/30 bg-portfolio-accent/5 px-2.5 py-1 text-xs font-medium text-portfolio-accent"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default Experience;