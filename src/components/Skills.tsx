import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeading from './SectionHeading';
import { TechIcon } from './TechIcons';
import { skillGroups } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const groups = gsap.utils.toArray<HTMLElement>('.skill-group-block');
      groups.forEach((group) => {
        const items = group.querySelectorAll('.skill-item');
        const heading = group.querySelector('.skill-group-heading');

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: group,
            start: 'top 86%',
            once: true,
          },
        });

        if (heading) {
          tl.from(heading, {
            y: 16,
            opacity: 0,
            duration: 0.55,
            ease: 'power3.out',
            clearProps: 'opacity,transform',
          });
        }

        if (items.length > 0) {
          tl.from(
            items,
            {
              y: 22,
              opacity: 0,
              duration: 0.6,
              stagger: 0.055,
              ease: 'power3.out',
              clearProps: 'opacity,transform',
            },
            0.12
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      aria-label="Skills and Technologies"
      className="w-full bg-[#E5E5E5] py-24 sm:py-28 lg:py-32 text-[#000000]"
    >
      <div className="editorial-container">
        <SectionHeading title="SKILLS" tone="light" />

        <div className="mx-auto mt-16 sm:mt-20 max-w-[980px] space-y-16 sm:space-y-20">
          {skillGroups.map((group) => (
            <div key={group.category} className="skill-group-block">
              <div className="skill-group-heading mb-9 flex items-center gap-5">
                <h3 className="font-display m-0 shrink-0 text-[15px] sm:text-[17px] font-bold uppercase tracking-[0.24em] text-[#000000]">
                  {group.category}
                </h3>
                <div className="h-[1px] w-full bg-[#BDBDBD]" aria-hidden="true" />
              </div>

              <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                {group.items.map((tech) => (
                  <div
                    key={tech.name}
                    className="skill-item group flex flex-col items-center text-center"
                  >
                    <div className="flex h-16 w-16 items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 group-hover:scale-110">
                      <TechIcon
                        iconKey={tech.iconKey}
                        color={tech.color}
                        className="h-12 w-12"
                      />
                    </div>
                    <span className="font-display mt-3.5 text-[12px] sm:text-[13px] font-medium uppercase tracking-[0.14em] text-[#1A1A1A] transition-colors duration-200 group-hover:text-[#000000]">
                      {tech.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
