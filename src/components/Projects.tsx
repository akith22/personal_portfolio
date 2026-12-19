import { useState, useEffect, useRef, useMemo } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiArrowUpRight, FiGithub } from 'react-icons/fi';
import SectionHeading from './SectionHeading';
import ProjectArtwork from './ProjectArtwork';
import ProjectModal from './ProjectModal';
import {
  projects,
  personalInfo,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const categories: ProjectCategory[] = [
  'ALL',
  'FULL-STACK',
  'BACKEND & SYSTEMS',
  'OTHER',
];

interface ProjectsProps {
  onModalToggle?: (isOpen: boolean) => void;
}

export default function Projects({ onModalToggle }: ProjectsProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('ALL');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [indicatorStyle, setIndicatorStyle] = useState<{ left: number; width: number }>({
    left: 0,
    width: 0,
  });

  const tabsContainerRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const galleryRef = useRef<HTMLDivElement>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'ALL') return projects;
    return projects.filter((p) => p.filterCategory === activeCategory);
  }, [activeCategory]);

  // Measure sliding underline for active filter tab
  useEffect(() => {
    const updateIndicator = () => {
      const activeBtn = tabRefs.current[activeCategory];
      const container = tabsContainerRef.current;
      if (activeBtn && container) {
        const btnRect = activeBtn.getBoundingClientRect();
        const containerRect = container.getBoundingClientRect();
        setIndicatorStyle({
          left: btnRect.left - containerRect.left,
          width: btnRect.width,
        });
      }
    };

    updateIndicator();
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [activeCategory]);

  // Animate tiles smoothly when filtering
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !galleryRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.project-tile', {
        opacity: 0,
        y: 18,
        duration: 0.55,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'opacity,transform',
      });
    }, galleryRef);

    return () => ctx.revert();
  }, [activeCategory]);

  // Notify parent so Lenis smooth scroll can pause while modal is open
  useEffect(() => {
    onModalToggle?.(selectedProject !== null);
  }, [selectedProject, onModalToggle]);

  return (
    <section
      id="portfolio"
      aria-label="Portfolio and Projects"
      className="surface-dark w-full bg-[#1A1A1A] text-[#FFFFFF]"
    >
      {/* Header Band */}
      <div className="editorial-container pt-24 pb-12 sm:pt-28 sm:pb-14">
        <SectionHeading title="PORTFOLIO" tone="dark" />
      </div>

      {/* Dark Horizontal Filter Navigation with Smooth Animated Underline */}
      <div className="border-t border-b border-white/10 bg-[#1A1A1A]">
        <div className="editorial-container flex justify-center">
          <div
            ref={tabsContainerRef}
            role="tablist"
            aria-label="Filter projects by category"
            className="relative flex flex-wrap items-center justify-center gap-x-2 sm:gap-x-6 md:gap-x-10"
          >
            {categories.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  ref={(el) => {
                    tabRefs.current[category] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`font-display relative px-3 py-4 sm:py-5 sm:px-4 text-[11px] sm:text-[13px] font-semibold uppercase tracking-[0.2em] transition-colors duration-250 cursor-pointer ${
                    isSelected
                      ? 'text-[#FFFFFF] border-b-2 border-[#FFFFFF] sm:border-b-0'
                      : 'text-[#B5B5B5] hover:text-[#FFFFFF]'
                  }`}
                >
                  {category}
                </button>
              );
            })}

            {/* Sliding White Underline Indicator */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 h-[2px] bg-[#FFFFFF] transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] hidden sm:block"
              style={{
                left: `${indicatorStyle.left}px`,
                width: `${indicatorStyle.width}px`,
              }}
            />
          </div>
        </div>
      </div>

      {/* Full-Width Edge-to-Edge Project Gallery */}
      <div
        ref={galleryRef}
        className="grid w-full grid-cols-1 bg-[#0B0B0B] md:grid-cols-2 lg:grid-cols-3"
      >
        {filteredProjects.map((project) => (
          <article
            key={project.id}
            className="project-tile group relative aspect-[4/3] w-full overflow-hidden border-b border-r border-white/[0.08] bg-[#0B0B0B]"
          >
            {/* Bespoke Monochrome Architectural Artwork */}
            <div className="project-tile-art h-full w-full">
              <ProjectArtwork projectId={project.id} />
            </div>

            {/* Subtle persistent bottom label for immediate readability + mobile accessibility */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-end justify-between bg-gradient-to-t from-[#000000]/92 via-[#000000]/55 to-transparent px-6 pt-12 pb-5 transition-opacity duration-300 lg:group-hover:opacity-0">
              <div>
                <p className="font-mono-tech m-0 text-[10px] uppercase tracking-[0.22em] text-[#B5B5B5]">
                  {project.categoryLabel}
                </p>
                <h3 className="font-display mt-1 mb-0 text-lg sm:text-xl font-bold uppercase tracking-[0.12em] text-[#FFFFFF]">
                  {project.title}
                </h3>
              </div>
              <span className="font-mono-tech hidden lg:inline text-[11px] text-[#B5B5B5]">
                {project.year}
              </span>
            </div>

            {/* Desktop Hover Dark Overlay Reveal */}
            <div className="absolute inset-0 z-20 hidden lg:flex flex-col items-center justify-center bg-[#000000]/88 px-8 text-center opacity-0 transition-opacity duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-focus-within:opacity-100">
              <p className="font-mono-tech mb-2 translate-y-2 text-[11px] uppercase tracking-[0.24em] text-[#B5B5B5] transition-transform duration-350 group-hover:translate-y-0">
                {project.categoryLabel}
              </p>

              <h3 className="font-display m-0 translate-y-2 text-2xl font-bold uppercase tracking-[0.16em] text-[#FFFFFF] transition-transform duration-350 delay-[30ms] group-hover:translate-y-0">
                {project.title}
              </h3>

              <p className="font-body mt-2.5 mb-7 max-w-[320px] translate-y-2 text-[14px] leading-relaxed text-[#D7D7D7] transition-transform duration-350 delay-[60ms] group-hover:translate-y-0">
                {project.tagline}
              </p>

              <div className="flex translate-y-2 items-center gap-4 transition-transform duration-350 delay-[90ms] group-hover:translate-y-0">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="flanked-action flanked-action-dark !py-2 !px-4 !text-[11px]"
                >
                  View Details
                </button>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} GitHub repository`}
                  className="inline-flex h-9 items-center gap-2 border border-white/35 px-4 font-display text-[11px] font-bold uppercase tracking-[0.16em] text-[#FFFFFF] transition-colors hover:bg-[#FFFFFF] hover:text-[#000000]"
                >
                  <FiGithub className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            {/* Mobile & Tablet Direct Actions (Accessible without Hover) */}
            <div className="absolute inset-x-0 bottom-0 z-20 flex items-center justify-end gap-2 px-5 pb-4 lg:hidden">
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className="font-display bg-[#FFFFFF] px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#000000]"
              >
                Details
              </button>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} on GitHub`}
                className="inline-flex h-[32px] w-[32px] items-center justify-center border border-white/40 bg-[#000000]/80 text-[#FFFFFF]"
              >
                <FiGithub className="h-3.5 w-3.5" />
              </a>
            </div>
          </article>
        ))}
      </div>

      {/* Subtle Footer Bar for GitHub Archive */}
      <div className="bg-[#1A1A1A] py-9 text-center">
        <a
          href={personalInfo.github}
          target="_blank"
          rel="noopener noreferrer"
          className="font-display group inline-flex items-center gap-2 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.22em] text-[#D7D7D7] transition-colors hover:text-[#FFFFFF]"
        >
          <span>More Engineering Work on GitHub</span>
          <FiArrowUpRight className="h-4 w-4 transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>

      {/* Animated Project Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
