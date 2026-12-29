import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Icon } from '@iconify/react';
import SectionHeader from './SectionHeader';
import ProjectModal from './ProjectDetails/ProjectModal';

/* Current projects only. The full list lives on the project details page. */
const projects = [
  {
    id: 'insurecow',
    title: 'InsureCow',
    description:
      'A web ERP for insurance and farm operations, covering organizations, branches, farmers, crops, livestock, inventory and accounting.',
    longDescription:
      'InsureCow is a web ERP platform that brings insurance policies, claims, farmer records, crop programs, livestock, inventory, accounting and sales into one secure sign-in. Organizations and branches work from a shared dashboard, with reports on premiums, claims and stock movement.',
    image: '/insurecow-logo.png',
    thumbnailType: 'logo',
    images: [
      '/insurecow-dashboard.png',
      '/insurecow-supplies.png',
      '/insurecow-crop.png',
      '/insurecow-login.png',
    ],
    category: 'web',
    status: 'live',
    technologies: ['React', 'API integration'],
    contributions: [
      'Develop and maintain React user interfaces for the ERP project.',
      'Implement new features and enhancements in collaboration with the project team.',
    ],
    playstore: '',
    appstore: '',
  },
  {
    id: 'farmos-360',
    title: 'FarmOS 360',
    description:
      'Farm management app for livestock records, supply stock, and income and expenses.',
    longDescription:
      "FarmOS 360 is a mobile app for farm owners to run their farm from one place. Livestock can be registered by scanning the animal's muzzle with the camera, and each animal has its own record with weight, health and vaccination details. Supply stock is tracked as it comes in and goes out, and a dashboard shows monthly income, expenses and net profit. The app is available in Bengali and English.",
    image: '/farmos-logo.png',
    thumbnailType: 'logo',
    images: [
      '/farmos-1.png',
      '/farmos-2.png',
      '/farmos-3.png',
      '/farmos-4.png',
      '/farmos-5.png',
    ],
    video: '/farmos-demo.mp4',
    category: 'android',
    status: 'in-development',
    technologies: [],
    contributions: [],
    playstore: '',
    appstore: '',
  },
  {
    id: 'agricore',
    title: 'AgriCore',
    description:
      'Field app for land and crop records, built for the InsureCow land survey with offline support.',
    longDescription:
      'AgriCore is a mobile app for the InsureCow land survey. Surveyors record land details such as area, soil and land type, and register crops by season, planting date and stage. Work can be saved offline on the device and synced once the phone is back online, with draft, pending and completed status shown for each record. The app is available in Bengali and English.',
    image: '/agricore-logo.png',
    thumbnailType: 'logo',
    images: [
      '/agricore-1.png',
      '/agricore-2.png',
      '/agricore-3.png',
      '/agricore-4.png',
      '/agricore-5.png',
      '/agricore-6.png',
    ],
    category: 'android',
    status: 'in-development',
    technologies: [],
    contributions: [],
    playstore: '',
    appstore: '',
  },
];

const ProjectCard = ({ project, index, openModal }) => {
  const isLogo = project.thumbnailType === 'logo';
  const inDevelopment = project.status === 'in-development';
  const hasStoreLinks = Boolean(project.playstore || project.appstore);

  const openStore = (url) => {
    if (url) window.open(url, '_blank', 'noopener,noreferrer');
  };

  const outlineButton =
    'flex items-center gap-2 rounded-md border border-portfolio-accent px-3 py-1.5 text-sm text-portfolio-accent transition-colors hover:bg-portfolio-accent hover:text-white';

  return (
    <article
      className="group relative h-full"
      data-aos="fade-up"
      data-aos-delay={index * 100}
    >
      <div className="flex h-full flex-col overflow-hidden rounded-lg border border-gray-700/50 bg-gray-800/50 backdrop-blur-sm transition-all duration-500 ease-out hover:-translate-y-1 hover:border-portfolio-accent/60 hover:shadow-[0_8px_24px_rgba(60,121,158,0.45)]">
        {/* Thumbnail (clicking opens details) */}
        <div
          className="relative h-52 cursor-pointer overflow-hidden bg-gray-900/40"
          onClick={openModal}
        >
          {isLogo ? (
            <div className="flex h-full w-full items-center justify-center bg-white p-8 transition-transform duration-500 group-hover:scale-105">
              <img
                src={project.image}
                alt={project.title}
                className="max-h-full max-w-full object-contain"
              />
            </div>
          ) : (
            <img
              src={project.image}
              alt={project.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          )}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-portfolio-bg/80 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
            <span className="rounded-full border border-portfolio-accent px-5 py-2 text-sm font-medium text-white">
              View details
            </span>
          </div>
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col p-6">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-portfolio-accent/10 px-2.5 py-0.5 text-xs font-medium text-portfolio-accent">
              {project.category === 'android' ? 'Android' : 'Web / ERP'}
            </span>
            {inDevelopment && (
              <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-amber-400">
                In development
              </span>
            )}
          </div>

          <h3 className="font-montserrat text-xl font-bold text-portfolio-text">
            {project.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-portfolio-text/70">
            {project.description}
          </p>

          {project.technologies.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {project.technologies.slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-portfolio-accent/30 bg-portfolio-accent/5 px-2 py-0.5 text-xs font-medium text-portfolio-accent"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}

          {/* Actions */}
          <div className="mt-auto flex flex-wrap gap-2 pt-6">
            {project.playstore && (
              <button className={outlineButton} onClick={() => openStore(project.playstore)}>
                <Icon icon="logos:google-play-icon" />
                Play Store
              </button>
            )}
            {project.appstore && (
              <button className={outlineButton} onClick={() => openStore(project.appstore)}>
                <Icon icon="logos:apple-app-store" />
                App Store
              </button>
            )}
            {!hasStoreLinks && (
              <button className={outlineButton} onClick={openModal}>
                <Icon icon="material-icon-theme:folder-review-open" />
                View details
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      delay: 0,
    });
  }, []);

  const openModal = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  return (
    <section id="projects">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="px-4 sm:px-6 lg:px-0">
          <SectionHeader
            title="Current"
            highlight="Projects"
            subtitle="The ERP and mobile apps I'm working on right now"
          />
        </div>

        <div className="flex justify-center flex-wrap gap-8">
          {projects.map((project, index) => (
            <div key={project.id} className="w-full sm:w-1/2 lg:w-1/3 max-w-sm">
              <ProjectCard
                project={project}
                index={index}
                openModal={() => openModal(project)}
              />
            </div>
          ))}
        </div>

        <div className="mt-10 text-center 2xl:text-right">
          <Link
            to="/project-details"
            className="inline-block px-4 py-2 text-portfolio-accent border border-portfolio-accent rounded-md font-semibold shadow-md hover:bg-portfolio-accent hover:text-white transition-colors duration-300 text-sm"
          >
            See More
          </Link>
        </div>
      </div>

      {isModalOpen && selectedProject && (
        <ProjectModal project={selectedProject} onClose={closeModal} />
      )}
    </section>
  );
};

export default Projects;