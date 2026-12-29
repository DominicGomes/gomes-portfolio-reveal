import React from "react";
import { Icon } from "@iconify/react";
import { Button } from "@/components/ui/button";
import { Project } from "@/types/Project";

export type ShowcaseProject = Project & {
  status?: "live" | "in-development";
  thumbnailType?: "photo" | "logo";
};

interface ProjectCardProps {
  project: ShowcaseProject;
  index: number;
  onOpen: () => void;
}

const ProjectCard = ({ project, index, onOpen }: ProjectCardProps) => {
  const isAndroid = project.category === "android";
  const inDevelopment = project.status === "in-development";
  const hasStoreLinks = Boolean(project.playStoreUrl || project.appStoreUrl);

  const openUrl = (url?: string) => {
    if (url) window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <article
      className="group relative h-full"
      data-aos="fade-up"
      data-aos-delay={index * 100}
    >
      <div className="flex h-full flex-col overflow-hidden rounded-lg border border-gray-700/50 bg-gray-800/50 backdrop-blur-sm transition-all duration-500 ease-out hover:-translate-y-1 hover:border-portfolio-accent/60 hover:shadow-[0_8px_24px_rgba(60,121,158,0.45)]">
        {/* Image with hover overlay (clicking opens details) */}
        <div
          className="relative h-52 cursor-pointer overflow-hidden bg-gray-900/40"
          onClick={onOpen}
        >
          {project.thumbnailType === "logo" ? (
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
              {isAndroid ? "Android" : "Web / ERP"}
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
              {project.technologies.length > 4 && (
                <span className="rounded-md px-2 py-0.5 text-xs text-portfolio-text/60">
                  +{project.technologies.length - 4} more
                </span>
              )}
            </div>
          )}

          {/* Actions: always visible, so they work on touch devices too */}
          <div className="mt-auto flex flex-wrap gap-2 pt-6">
            {project.playStoreUrl && (
              <Button
                size="sm"
                variant="outline"
                className="border-portfolio-accent text-portfolio-accent hover:bg-portfolio-accent hover:text-white"
                onClick={() => openUrl(project.playStoreUrl)}
              >
                <Icon icon="logos:google-play-icon" />
                Play Store
              </Button>
            )}
            {project.appStoreUrl && (
              <Button
                size="sm"
                variant="outline"
                className="border-portfolio-accent text-portfolio-accent hover:bg-portfolio-accent hover:text-white"
                onClick={() => openUrl(project.appStoreUrl)}
              >
                <Icon icon="logos:apple-app-store" />
                App Store
              </Button>
            )}
            {!hasStoreLinks && inDevelopment && (
              <span className="text-sm italic text-portfolio-text/50">Coming soon</span>
            )}
            {!hasStoreLinks && !inDevelopment && (
              <Button
                size="sm"
                variant="outline"
                className="border-portfolio-accent text-portfolio-accent hover:bg-portfolio-accent hover:text-white"
                onClick={onOpen}
              >
                <Icon icon="material-icon-theme:folder-review-open" />
                View details
              </Button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;