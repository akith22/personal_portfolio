import { FiChevronsUp, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { personalInfo } from '../data/portfolioData';

interface FooterProps {
  onBackToTop: () => void;
}

export default function Footer({ onBackToTop }: FooterProps) {
  const year = new Date().getFullYear();

  const socials = [
    {
      label: 'GitHub',
      href: personalInfo.github,
      icon: FiGithub,
      external: true,
    },
    {
      label: 'LinkedIn',
      href: personalInfo.linkedin,
      icon: FiLinkedin,
      external: true,
    },
    {
      label: 'Email',
      href: `mailto:${personalInfo.email}`,
      icon: FiMail,
      external: false,
    },
  ];

  return (
    <footer className="surface-dark w-full bg-[#0B0B0B] py-14 sm:py-16 text-[#FFFFFF]">
      <div className="editorial-container flex flex-col items-center text-center">
        {/* Animated Back to Top Interaction */}
        <button
          type="button"
          onClick={onBackToTop}
          className="group inline-flex flex-col items-center gap-2 text-[#FFFFFF] transition-opacity duration-250 hover:opacity-80 cursor-pointer"
        >
          <FiChevronsUp className="h-5 w-5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5" />
          <span className="font-display text-[11px] font-bold uppercase tracking-[0.28em] pl-[0.28em]">
            Back to Top
          </span>
        </button>

        {/* Monochromatic White Social Icons */}
        <div className="mt-8 flex items-center justify-center gap-6">
          {socials.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                aria-label={item.label}
                className="flex h-10 w-10 items-center justify-center border border-white/20 text-[#FFFFFF] transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#000000]"
              >
                <Icon className="h-[18px] w-[18px]" />
              </a>
            );
          })}
        </div>

        {/* Minimal Copyright */}
        <p className="font-body mt-8 mb-0 text-xs tracking-[0.08em] text-[#B5B5B5]">
          <strong className="font-display font-semibold text-[#FFFFFF]">
            &copy;{year} {personalInfo.displayName}
          </strong>{' '}
          All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
