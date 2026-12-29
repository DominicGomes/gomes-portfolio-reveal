import React, { useEffect, useState } from "react";
import { Smartphone, Monitor, Rocket, X, ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay, Pagination } from "swiper/modules";
// @ts-ignore: allow side-effect CSS import without type declarations
import "swiper/css";
// @ts-ignore: allow side-effect CSS import without type declarations
import "swiper/css/navigation";
import AOS from "aos";
import "aos/dist/aos.css";
import ProjectCard, { ShowcaseProject } from "./ProjectCard";

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const webProjects: ShowcaseProject[] = [
  {
    id: "insurecow",
    title: "InsureCow",
    description:
      "A web ERP for insurance and farm operations, covering organizations, branches, farmers, crops, livestock, inventory and accounting.",
    longDescription:
      "InsureCow is a web ERP platform that brings insurance policies, claims, farmer records, crop programs, livestock, inventory, accounting and sales into one secure sign-in. Organizations and branches work from a shared dashboard, with reports on premiums, claims and stock movement.",
    image: "/insurecow-logo.png",
    thumbnailType: "logo",
    images: [
      "/insurecow-dashboard.png",
      "/insurecow-supplies.png",
      "/insurecow-crop.png",
      "/insurecow-login.png",
    ],
    category: "web",
    status: "live",
    technologies: ["React", "API integration"],
    contributions: [
      "Develop and maintain React user interfaces for the ERP project.",
      "Implement new features and enhancements in collaboration with the project team.",
    ],
    highlightColorClass: "bg-portfolio-accent/60",
  },
  {
    id: "enterprise-erp",
    title: "Enterprise ERP",
    description:
      "A large-scale enterprise ERP system built with C# and ASP.NET MVC 5 for a credit union.",
    longDescription:
      "Enterprise ERP is a large-scale business system built with C# and ASP.NET MVC 5, backed by SQL Server. It handles core business workflows, secure server-side processing and reporting.",
    image: "/erp.png",
    images: ["/erp.png"],
    category: "web",
    status: "live",
    technologies: ["ASP.NET MVC 5", "C#", "SQL Server"],
    contributions: [
      "Developed and maintained a large-scale ERP system built with C# and ASP.NET MVC 5.",
      "Implemented secure server-side solutions using MVC architecture.",
      "Enhanced existing modules and improved functionality based on business requirements.",
      "Diagnosed and resolved production issues through debugging, testing, and troubleshooting.",
    ],
    highlightColorClass: "bg-emerald-600/40",
  },
];

const publishedAndroid: ShowcaseProject[] = [

  {
    id: "lion-cinema",
    title: "Lion Cinema",
    description: "A ticket booking application.",
    longDescription:
      "Lion Cinema lets users browse movies, view showtimes, select seats and book tickets securely. It includes movie trailers, user reviews and digital ticket storage.",
    image: "/LionCinema.jpg",
    images: ["/lionCinema1.png", "/lionCinema2.png", "/lionCinema3.png"],
    category: "android",
    status: "live",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.pulsetechltd.owner&hl=en",
    appStoreUrl: "https://apps.apple.com/us/app/medipos-owner/id1623117486",
    technologies: ["Flutter", "Dart"],
    contributions: [
      "Designed and implemented the user interface for browsing movies and booking tickets.",
      "Published the app on the Play Store and App Store, managed store assets and releases.",
      "Implemented payment gateway integration for secure transactions.",
    ],
    highlightColorClass: "bg-red-900/80",
  },
  {
    id: "medipos-owner",
    title: "MediPOS Owner",
    description: "A POS application for pharmacy owners.",
    longDescription:
      "MediPOS Owner helps pharmacy owners track day-to-day activity across their pharmacies, including sales, purchases, returns, adjustments and expenses.",
    image: "/MediPos.png",
    images: ["/medipos1.png", "/medipos2.png", "/medipos3.png"],
    category: "android",
    status: "live",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.pulsetechltd.owner&hl=en",
    appStoreUrl: "https://apps.apple.com/us/app/medipos-owner/id1623117486",
    technologies: ["Flutter", "Dart"],
    contributions: [
      "Improved UI and ensured visual consistency across all screens for better usability.",
      "Integrated interactive graphs to visualize sales and performance data.",
      "Published the app on the Play Store and managed store assets and releases.",
      "Added new menu structures to enhance navigation and feature discoverability.",
    ],
    highlightColorClass: "bg-portfolio-accent/60",
  },
  {
    id: "medbook",
    title: "Medbook",
    description: "A comprehensive medicine directory application.",
    longDescription:
      "Medbook is a mobile medicine directory with details on medications, including dosages, side effects and medical guidance. It offers search, offline access and regular updates.",
    image: "/MedbookImg.png",
    images: ["/medbook1.png", "/medbook2.png", "/medbook3.png", "/medbook4.png", "/medbook5.png"],
    category: "android",
    status: "live",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.pulsetechltd.medbook&hl=en",
    appStoreUrl: "https://apps.apple.com/us/app/medbook-bd/id1641500203",
    technologies: ["Flutter", "Dart"],
    contributions: [
      "Designed and implemented the UI/UX for the mobile application.",
      "Integrated APIs for real-time medicine data retrieval.",
      "Optimized offline storage for a seamless user experience.",
    ],
    highlightColorClass: "bg-portfolio-accent/60",
  },
];

const developmentAndroid: ShowcaseProject[] = [
  {
    id: "farmos-360",
    title: "FarmOS 360",
    description:
      "Farm management app for livestock records, supply stock, and income and expenses.",
    longDescription:
      "FarmOS 360 is a mobile app for farm owners to run their farm from one place. Livestock can be registered by scanning the animal's muzzle with the camera, and each animal has its own record with weight, health and vaccination details. Supply stock is tracked as it comes in and goes out, and a dashboard shows monthly income, expenses and net profit. The app is available in Bengali and English.",
    image: "/farmos-logo.png",
    thumbnailType: "logo",
    images: [
      "/farmos-1.png",
      "/farmos-2.png",
      "/farmos-3.png",
      "/farmos-4.png",
      "/farmos-5.png",
    ],
    category: "android",
    status: "in-development",
    technologies: [],
    contributions: [],
    highlightColorClass: "bg-green-700/50",
  },
  {
    id: "agricore",
    title: "Agricore",
    description:
      "Field app for land and crop records, built for the InsureCow land survey with offline support.",
    longDescription:
      "AgriCore is a mobile app for the InsureCow land survey. Surveyors record land details such as area, soil and land type, and register crops by season, planting date and stage. Work can be saved offline on the device and synced once the phone is back online, with draft, pending and completed status shown for each record. The app is available in Bengali and English.",
    image: "/agricore-logo.png",
    thumbnailType: "logo",
    images: [
      "/agricore-1.png",
      "/agricore-2.png",
      "/agricore-3.png",
      "/agricore-4.png",
      "/agricore-5.png",
      "/agricore-6.png",
    ],
    category: "android",
    status: "in-development",
    technologies: [],
    contributions: [],
    highlightColorClass: "bg-lime-700/50",
  },
];

/* ------------------------------------------------------------------ */
/* Image slider                                                        */
/* ------------------------------------------------------------------ */

const ProjectImageSlider = ({
  images,
  category,
}: {
  images: string[];
  category: "web" | "android";
}) => (
  <div className="relative h-96 w-full overflow-hidden rounded-lg">
    <Swiper
      modules={[Navigation, Autoplay, Pagination]}
      autoplay={{ delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: true }}
      loop={images.length > 1}
      grabCursor
      speed={700}
      navigation={{ nextEl: ".proj-next", prevEl: ".proj-prev" }}
      pagination={{ clickable: true, el: ".proj-pagination" }}
      className="h-full w-full"
    >
      {images.map((img, i) => (
        <SwiperSlide key={i}>
          <div className="relative h-96 w-full overflow-hidden bg-black">
            {/* Blurred backdrop */}
            <img
              src={img}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full scale-110 object-cover opacity-50 blur-2xl"
            />
            {/* Foreground image */}
            <div className="relative z-10 flex h-full w-full items-center justify-center">
              <img
                src={img}
                alt={`Screenshot ${i + 1}`}
                className={`max-h-full max-w-full ${
                  category === "web" ? "object-contain" : "object-cover"
                }`}
              />
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>

    {images.length > 1 && (
      <>
        <button
          className="proj-prev absolute left-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/40 p-1.5 text-white hover:bg-black/60"
          aria-label="Previous image"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          className="proj-next absolute right-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/40 p-1.5 text-white hover:bg-black/60"
          aria-label="Next image"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </>
    )}
    <div className="proj-pagination absolute bottom-3 left-1/2 z-20 -translate-x-1/2" />
  </div>
);

/* ------------------------------------------------------------------ */
/* Modal                                                               */
/* ------------------------------------------------------------------ */

const ProjectModal = ({
  project,
  onClose,
}: {
  project: ShowcaseProject;
  onClose: () => void;
}) => {
  const [visible, setVisible] = useState(false);
  const images = project.images?.length ? project.images : [project.image];
  const inDevelopment = project.status === "in-development";

  useEffect(() => {
    setVisible(true);
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && handleClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleClose = () => {
    setVisible(false);
    setTimeout(onClose, 250);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm transition-opacity duration-300 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
      onClick={handleClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        className={`relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-lg border border-gray-700/50 bg-gray-800/90 backdrop-blur-md transition-all duration-300 ${
          visible ? "scale-100 opacity-100" : "scale-95 opacity-0"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between border-b border-gray-700/50 p-6">
          <div>
            <h2 className="text-2xl font-bold text-white">{project.title}</h2>
            <p className="mt-1 text-sm text-portfolio-accent">
              {project.category === "web" ? "Web Application" : "Android Application"}
              {inDevelopment && " · In development"}
            </p>
          </div>
          <button
            onClick={handleClose}
            className="rounded-full p-2 text-gray-400 transition-colors hover:bg-white/10 hover:text-white"
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto p-6">
          <div className="space-y-8">
            <div className="relative">
              <ProjectImageSlider images={images} category={project.category} />

              {(project.playStoreUrl || project.appStoreUrl) && (
                <div className="absolute right-4 top-4 z-30 flex gap-2">
                  {project.playStoreUrl && (
                    <a
                      href={project.playStoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-lg bg-green-600 px-3 py-2 text-sm text-white shadow hover:bg-green-700"
                    >
                      <Smartphone className="h-4 w-4" /> Play Store
                    </a>
                  )}
                  {project.appStoreUrl && (
                    <a
                      href={project.appStoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-sm text-white shadow hover:bg-blue-700"
                    >
                      <Smartphone className="h-4 w-4" /> App Store
                    </a>
                  )}
                </div>
              )}
            </div>

            <section>
              <h3 className="mb-3 text-xl font-semibold text-white">About this project</h3>
              <p className="leading-relaxed text-gray-300">{project.longDescription}</p>
            </section>

            {project.contributions && project.contributions.length > 0 && (
              <section>
                <h3 className="mb-3 text-xl font-semibold text-white">My contributions</h3>
                <ul className="space-y-3 text-gray-300">
                  {project.contributions.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-portfolio-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {project.technologies.length > 0 && (
              <section>
                <h3 className="mb-3 text-xl font-semibold text-white">Technologies used</h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-portfolio-accent/30 bg-portfolio-accent/10 px-3 py-1 text-sm font-medium text-portfolio-accent"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Section wrapper                                                     */
/* ------------------------------------------------------------------ */

const ShowcaseSection = ({
  id,
  icon,
  title,
  subtitle,
  projects,
  onOpen,
}: {
  id: string;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  projects: ShowcaseProject[];
  onOpen: (p: ShowcaseProject) => void;
}) => (
  <section id={id} className="py-14">
    <div className="mb-10 flex items-center gap-4">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-portfolio-accent/15 text-portfolio-accent">
        {icon}
      </div>
      <div>
        <h2 className="font-montserrat text-2xl font-bold text-white sm:text-3xl">{title}</h2>
        <p className="mt-1 text-sm text-portfolio-text/70 sm:text-base">{subtitle}</p>
      </div>
    </div>

    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project, index) => (
        <ProjectCard
          key={project.id}
          project={project}
          index={index}
          onOpen={() => onOpen(project)}
        />
      ))}
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

const ProjectDetails = () => {
  const [selected, setSelected] = useState<ShowcaseProject | null>(null);

  useEffect(() => {
    AOS.init({ duration: 800, once: true, offset: 80 });
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-portfolio-bg font-open-sans text-portfolio-text">
      {/* Background */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-portfolio-bg via-gray-900/80 to-portfolio-accent/20" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <header className="mb-4 text-center">
          <h1 className="font-montserrat text-4xl font-bold text-white sm:text-5xl">
            My <span className="text-portfolio-accent">Projects</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-portfolio-text/70">
            Enterprise platforms, published mobile apps and what I'm building next.
          </p>
        </header>

        <ShowcaseSection
          id="current-projects"
          icon={<Rocket className="h-6 w-6" />}
          title="Current Projects"
          subtitle="The ERP and mobile apps I'm working on right now."
          projects={[webProjects[0], ...developmentAndroid]}
          onOpen={setSelected}
        />

        <ShowcaseSection
          id="previous-projects"
          icon={<Monitor className="h-6 w-6" />}
          title="Previous Projects"
          subtitle="Earlier work, including apps still live on the Play Store and App Store."
          projects={[webProjects[1], ...publishedAndroid]}
          onOpen={setSelected}
        />

      </div>

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </div>
  );
};

export default ProjectDetails;