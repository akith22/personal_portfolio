import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SectionHeadingProps {
  title: string;
  tone?: 'light' | 'dark';
  className?: string;
}

export default function SectionHeading({
  title,
  tone = 'light',
  className = '',
}: SectionHeadingProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const rectRef = useRef<SVGRectElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !wrapperRef.current || !rectRef.current || !textRef.current) {
      return;
    }

    const rect = rectRef.current;
    const perimeter = 1000;

    const ctx = gsap.context(() => {
      gsap.set(rect, {
        strokeDasharray: perimeter,
        strokeDashoffset: perimeter,
      });

      gsap.set(textRef.current, {
        opacity: 0,
        y: 10,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: 'top 86%',
          once: true,
        },
      });

      tl.to(rect, {
        strokeDashoffset: 0,
        duration: 1.0,
        ease: 'power3.out',
      }).to(
        textRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          ease: 'power3.out',
        },
        0.18
      );
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  const strokeColor = tone === 'light' ? '#000000' : '#FFFFFF';
  const textColorClass = tone === 'light' ? 'text-[#000000]' : 'text-[#FFFFFF]';

  return (
    <div ref={wrapperRef} className={`flex justify-center ${className}`}>
      <div className="relative inline-flex items-center justify-center px-9 py-4 sm:px-14 sm:py-5">
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <rect
            ref={rectRef}
            x="2.5"
            y="2.5"
            width="calc(100% - 5px)"
            height="calc(100% - 5px)"
            fill="none"
            stroke={strokeColor}
            strokeWidth="5"
            pathLength="1000"
          />
        </svg>
        <h2
          ref={textRef}
          className={`font-display relative z-10 m-0 text-center font-bold uppercase tracking-[0.28em] pl-[0.28em] leading-none ${textColorClass}`}
          style={{ fontSize: 'var(--text-section-heading)' }}
        >
          {title}
        </h2>
      </div>
    </div>
  );
}
