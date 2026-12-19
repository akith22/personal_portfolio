import type { ComponentType } from 'react';
import {
  SiOpenjdk,
  SiSharp,
  SiTypescript,
  SiJavascript,
  SiC,
  SiReact,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiVite,
  SiDotnet,
  SiSpringboot,
  SiSpringsecurity,
  SiNodedotjs,
  SiExpress,
  SiMysql,
  SiPostgresql,
  SiGit,
  SiGithub,
  SiPostman,
  SiJunit5,
  SiJest,
  SiSelenium,
  SiPytest,
  SiApachemaven,
  SiJira,
} from 'react-icons/si';

interface IconProps {
  className?: string;
  style?: React.CSSProperties;
}

function SqlServerLogo({ className = 'w-11 h-11', style }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} style={style} aria-hidden="true">
      <ellipse cx="24" cy="11" rx="15" ry="5.5" stroke="currentColor" strokeWidth="2.8" />
      <path
        d="M9 11V24C9 27.04 15.72 29.5 24 29.5C32.28 29.5 39 27.04 39 24V11"
        stroke="currentColor"
        strokeWidth="2.8"
      />
      <path
        d="M9 24V36.5C9 39.54 15.72 42 24 42C32.28 42 39 39.54 39 36.5V24"
        stroke="currentColor"
        strokeWidth="2.8"
      />
      <path d="M9 17.5C9 20.54 15.72 23 24 23C32.28 23 39 20.54 39 17.5" stroke="currentColor" strokeWidth="1.8" strokeOpacity="0.55" />
      <text
        x="24"
        y="36.5"
        textAnchor="middle"
        fill="currentColor"
        fontSize="8.5"
        fontWeight="800"
        fontFamily="Montserrat, sans-serif"
        letterSpacing="0.5"
      >
        SQL
      </text>
    </svg>
  );
}

function PlaywrightLogo({ className = 'w-11 h-11', style }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} style={style} aria-hidden="true">
      {/* Left comedy/tragedy theater mask — Playwright official motif */}
      <path
        d="M6 15.5C6 15.5 13 11.5 22 14.5C22 25 18 33 11.5 34.5C7 32.5 5.5 23.5 6 15.5Z"
        fill="#E2574C"
      />
      <path d="M10.5 20.5C11.5 19.5 13 19.5 14 20.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M16 21.5C17 20.5 18.5 20.5 19.5 21.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M11 26.5C13 28.5 16 28.5 18 26.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
      {/* Right mask */}
      <path
        d="M21 12C29.5 9 39.5 12 42 14C42.5 24.5 38 35.5 29.5 38.5C22.5 35.5 20 24 21 12Z"
        fill="#2EAD33"
      />
      <path d="M26 19.5C27.2 18.2 29 18.2 30.2 19.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
      <path d="M33.5 19.5C34.7 18.2 36.5 18.2 37.7 19.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
      <path d="M26.5 26.5C29 30.5 34.5 30.5 37 26.5Z" fill="#FFFFFF" />
    </svg>
  );
}

function IisLogo({ className = 'w-11 h-11', style }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} style={style} aria-hidden="true">
      {/* Microsoft IIS Server Grid + Nodes */}
      <rect x="7" y="8" width="34" height="10" rx="1.5" stroke="currentColor" strokeWidth="2.6" />
      <rect x="7" y="21" width="34" height="10" rx="1.5" stroke="currentColor" strokeWidth="2.6" />
      <circle cx="13" cy="13" r="1.8" fill="currentColor" />
      <circle cx="13" cy="26" r="1.8" fill="currentColor" />
      <line x1="19" y1="13" x2="35" y2="13" stroke="currentColor" strokeWidth="2.2" />
      <line x1="19" y1="26" x2="35" y2="26" stroke="currentColor" strokeWidth="2.2" />
      <line x1="24" y1="31" x2="24" y2="39" stroke="currentColor" strokeWidth="2.6" />
      <line x1="14" y1="39" x2="34" y2="39" stroke="currentColor" strokeWidth="2.6" />
      <rect x="21" y="36.5" width="6" height="5" fill="currentColor" />
    </svg>
  );
}

const iconRegistry: Record<string, ComponentType<IconProps>> = {
  java: SiOpenjdk,
  csharp: SiSharp,
  typescript: SiTypescript,
  javascript: SiJavascript,
  c: SiC,
  react: SiReact,
  html5: SiHtml5,
  css3: SiCss,
  tailwind: SiTailwindcss,
  vite: SiVite,
  dotnet: SiDotnet,
  springboot: SiSpringboot,
  springsecurity: SiSpringsecurity,
  nodejs: SiNodedotjs,
  express: SiExpress,
  sqlserver: SqlServerLogo,
  mysql: SiMysql,
  postgresql: SiPostgresql,
  git: SiGit,
  github: SiGithub,
  postman: SiPostman,
  playwright: PlaywrightLogo,
  junit: SiJunit5,
  jest: SiJest,
  selenium: SiSelenium,
  pytest: SiPytest,
  maven: SiApachemaven,
  jira: SiJira,
  iis: IisLogo,
};

export function TechIcon({
  iconKey,
  color,
  className = 'w-11 h-11',
}: {
  iconKey: string;
  color: string;
  className?: string;
}) {
  const Icon = iconRegistry[iconKey];
  if (!Icon) return null;
  return <Icon className={className} style={{ color }} />;
}
