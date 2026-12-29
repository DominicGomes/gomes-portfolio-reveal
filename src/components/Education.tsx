import React, { useCallback, useEffect, useState } from "react";
import { Award, CalendarDays, GraduationCap, Maximize2, MapPin, X } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";
import SectionHeader from "./SectionHeader";

interface EducationEntry {
  institution: string;
  degree: string;
  address: string;
  passingYear: string;
  result: string;
  image: string;
}

const educationData: EducationEntry[] = [
  {
    institution: "Daffodil International University",
    degree: "B.Sc. in Computing & Information Systems",
    address: "Daffodil Smart City, Birulia, Savar, Dhaka",
    passingYear: "2023",
    result: "CGPA 3.43",
    image: "/bachelor-certificate.png",
  },
  {
    institution: "Notre Dame College",
    degree: "H.S.C (Business Studies)",
    address: "Toyenbee Circular Road, Dhaka",
    passingYear: "2018",
    result: "GPA 4.83",
    image: "/hsc-certificate.jpg",
  },
  {
    institution: "Bandura Holy Cross High School",
    degree: "S.S.C (Business Studies)",
    address: "Nawabgonj, Dhaka",
    passingYear: "2016",
    result: "GPA 4.83",
    image: "/ssc-certificate.jpg",
  },
];

/* ---------- Certificate viewer ---------- */

const CertificateViewer: React.FC<{
  entry: EducationEntry;
  onClose: () => void;
}> = ({ entry, onClose }) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div className="relative w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close certificate"
          className="absolute -top-12 right-0 rounded-full p-2 text-gray-300 transition-colors hover:bg-white/10 hover:text-white"
        >
          <X className="h-6 w-6" />
        </button>
        <img
          src={entry.image}
          alt={`${entry.institution} certificate`}
          className="max-h-[85vh] w-full rounded-lg bg-gray-900 object-contain"
        />
        <p className="mt-3 text-center text-sm text-gray-300">
          {entry.degree} · {entry.institution}
        </p>
      </div>
    </div>
  );
};

/* ---------- Education card ---------- */

const EducationCard: React.FC<{
  entry: EducationEntry;
  index: number;
  onView: () => void;
}> = ({ entry, index, onView }) => (
  <article
    className="group flex h-full flex-col overflow-hidden rounded-lg border border-gray-700/50 bg-gray-800/50 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-portfolio-accent/60 hover:shadow-[0_8px_24px_rgba(60,121,158,0.35)]"
    data-aos="fade-up"
    data-aos-delay={index * 100}
  >
    {/* Certificate thumbnail (opens the viewer) */}
    <button
      type="button"
      onClick={onView}
      aria-label={`View ${entry.institution} certificate`}
      className="relative h-44 w-full overflow-hidden bg-gray-900/60 text-left"
    >
      <img
        src={entry.image}
        alt=""
        className="h-full w-full object-contain p-3 transition-transform duration-500 group-hover:scale-105"
      />
      <span className="absolute inset-0 flex items-center justify-center bg-portfolio-bg/70 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <span className="flex items-center gap-2 rounded-full border border-portfolio-accent px-4 py-2 text-sm font-medium text-white">
          <Maximize2 className="h-4 w-4" />
          View certificate
        </span>
      </span>
    </button>

    {/* Details */}
    <div className="flex flex-1 flex-col p-6">
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-portfolio-accent/15 text-portfolio-accent">
          <GraduationCap className="h-5 w-5" />
        </span>
        <div>
          <h3 className="font-montserrat text-lg font-bold text-portfolio-text">
            {entry.institution}
          </h3>
          <p className="mt-1 text-sm text-portfolio-accent">{entry.degree}</p>
        </div>
      </div>

      <p className="mt-4 flex items-start gap-2 text-sm text-portfolio-text/70">
        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-portfolio-text/50" />
        {entry.address}
      </p>

      <div className="mt-auto flex flex-wrap gap-2 pt-5">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-portfolio-accent/10 px-3 py-1 text-xs font-medium text-portfolio-accent">
          <CalendarDays className="h-3.5 w-3.5" />
          {entry.passingYear}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-400">
          <Award className="h-3.5 w-3.5" />
          {entry.result}
        </span>
      </div>
    </div>
  </article>
);

/* ---------- Section ---------- */

const Education: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeViewer = useCallback(() => setActiveIndex(null), []);

  useEffect(() => {
    AOS.init({
      duration: 600,
      easing: "ease-in-out",
      once: true,
      offset: 50,
    });
  }, []);

  return (
    <section id="education" className="mt-20 py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="px-4 sm:px-6 lg:px-0">
          <SectionHeader
            title="Educational"
            highlight="Background"
            subtitle="Academic qualifications and certificates"
          />
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {educationData.map((entry, index) => (
            <EducationCard
              key={entry.institution}
              entry={entry}
              index={index}
              onView={() => setActiveIndex(index)}
            />
          ))}
        </div>
      </div>

      {activeIndex !== null && (
        <CertificateViewer entry={educationData[activeIndex]} onClose={closeViewer} />
      )}
    </section>
  );
};

export default Education;