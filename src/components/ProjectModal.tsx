import { useEffect, useRef } from 'react';
import { FiExternalLink, FiGithub, FiX } from 'react-icons/fi';
import ProjectArtwork from './ProjectArtwork';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
      className="surface-dark fixed inset-0 z-50 flex items-center justify-center bg-[#000000]/85 p-4 sm:p-6 md:p-10"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-[820px] overflow-y-auto border border-white/15 bg-[#1A1A1A] text-[#FFFFFF] shadow-[0_28px_80px_rgba(0,0,0,0.75)]"
      >
        {/* Close Button */}
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center bg-[#000000]/85 text-[#FFFFFF] border border-white/20 transition-colors hover:bg-[#FFFFFF] hover:text-[#000000] cursor-pointer"
        >
          <FiX className="h-5 w-5" />
        </button>

        {/* Visual Header */}
        <div className="h-[220px] sm:h-[260px] w-full border-b border-white/10">
          <ProjectArtwork projectId={project.id} />
        </div>

        {/* Project Details Body */}
        <div className="p-6 sm:p-10">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono-tech uppercase tracking-[0.2em] text-[#B5B5B5]">
            <span>{project.index}</span>
            <span aria-hidden="true">/</span>
            <span>{project.categoryLabel}</span>
            <span aria-hidden="true">/</span>
            <span>{project.year}</span>
            <span aria-hidden="true">/</span>
            <span>{project.status}</span>
          </div>

          <h3
            id="project-modal-title"
            className="font-display mt-3 mb-1 text-2xl sm:text-3xl font-bold uppercase tracking-[0.08em] text-[#FFFFFF]"
          >
            {project.title}
          </h3>
          <p className="font-display m-0 text-sm font-medium tracking-[0.06em] text-[#B5B5B5]">
            {project.tagline}
          </p>

          <div className="mt-8 space-y-7 border-t border-white/10 pt-7">
            <div>
              <h4 className="font-display mb-2 text-xs font-bold uppercase tracking-[0.22em] text-[#FFFFFF]">
                Overview
              </h4>
              <p className="font-body m-0 text-[15px] leading-[1.75] text-[#D7D7D7]">
                {project.summary}
              </p>
            </div>

            <div>
              <h4 className="font-display mb-2 text-xs font-bold uppercase tracking-[0.22em] text-[#FFFFFF]">
                Problem Being Solved
              </h4>
              <p className="font-body m-0 text-[15px] leading-[1.75] text-[#B5B5B5]">
                {project.problem}
              </p>
            </div>

            <div>
              <h4 className="font-display mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#FFFFFF]">
                My Contribution
              </h4>
              <ul className="m-0 list-none space-y-2.5 p-0">
                {project.contribution.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-[15px] leading-[1.7] text-[#D7D7D7]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[10px] h-[2px] w-3 shrink-0 bg-[#FFFFFF]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-display mb-2 text-xs font-bold uppercase tracking-[0.22em] text-[#FFFFFF]">
                Technical Implementation
              </h4>
              <p className="font-body m-0 text-[15px] leading-[1.75] text-[#B5B5B5]">
                {project.implementation}
              </p>
            </div>

            <div className="border-t border-white/10 pt-6">
              <h4 className="font-display mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#FFFFFF]">
                Technology Stack
              </h4>
              <p className="font-mono-tech m-0 text-xs sm:text-[13px] leading-relaxed text-[#D7D7D7]">
                {project.tech.join('  ·  ')}
              </p>
            </div>
          </div>

          {/* Repository & Optional Live Demo Actions */}
          <div className="mt-9 flex flex-wrap items-center gap-4 border-t border-white/10 pt-7">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-display inline-flex items-center gap-2.5 bg-[#FFFFFF] px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#000000] transition-colors hover:bg-[#D7D7D7]"
            >
              <FiGithub className="h-4 w-4" />
              <span>GitHub Repository</span>
            </a>

            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="font-display inline-flex items-center gap-2.5 border border-white/40 px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#FFFFFF] transition-colors hover:bg-[#FFFFFF] hover:text-[#000000]"
              >
                <FiExternalLink className="h-4 w-4" />
                <span>Live Demo</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
