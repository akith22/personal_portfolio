interface ProjectArtworkProps {
  projectId: string;
}

/**
 * Bespoke, monochrome architectural SVG compositions tailored to each project's
 * real engineering domain — strictly avoiding stock photos or generic abstract art.
 */
export default function ProjectArtwork({ projectId }: ProjectArtworkProps) {
  switch (projectId) {
    case 'atlasfs':
      return (
        <div className="relative h-full w-full bg-[#0B0B0B] overflow-hidden">
          <svg
            viewBox="0 0 600 420"
            fill="none"
            className="h-full w-full object-cover"
            aria-hidden="true"
          >
            {/* Subtle Swiss drafting grid */}
            <defs>
              <pattern id="atlas-grid" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#FFFFFF" strokeOpacity="0.04" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="600" height="420" fill="url(#atlas-grid)" />

            {/* Raft Consensus Ring & Replication Mesh */}
            <circle cx="300" cy="205" r="128" stroke="#FFFFFF" strokeOpacity="0.14" strokeWidth="1" strokeDasharray="4 6" />
            <circle cx="300" cy="205" r="64" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1.2" />

            {/* Replication Links */}
            <line x1="300" y1="205" x2="178" y2="122" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1.2" />
            <line x1="300" y1="205" x2="422" y2="122" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1.2" />
            <line x1="300" y1="205" x2="178" y2="292" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1.2" strokeDasharray="3 4" />
            <line x1="300" y1="205" x2="422" y2="292" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1.2" />

            {/* Leader Node */}
            <rect x="266" y="171" width="68" height="68" fill="#FFFFFF" />
            <text x="300" y="201" textAnchor="middle" fill="#000000" fontSize="10" fontWeight="800" fontFamily="Montserrat, sans-serif" letterSpacing="1.5">
              LEADER
            </text>
            <text x="300" y="218" textAnchor="middle" fill="#686868" fontSize="9" fontFamily="JetBrains Mono, monospace">
              NODE 01
            </text>

            {/* Follower Nodes */}
            {[
              { x: 148, y: 94, label: 'N02', state: 'SYNC' },
              { x: 392, y: 94, label: 'N03', state: 'SYNC' },
              { x: 148, y: 266, label: 'N04', state: 'REPL' },
              { x: 392, y: 266, label: 'N05', state: 'SYNC' },
            ].map((node) => (
              <g key={node.label}>
                <rect x={node.x} y={node.y} width="60" height="54" fill="#1A1A1A" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1.2" />
                <text x={node.x + 30} y={node.y + 24} textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                  {node.label}
                </text>
                <text x={node.x + 30} y={node.y + 40} textAnchor="middle" fill="#B5B5B5" fontSize="8" fontFamily="JetBrains Mono, monospace" letterSpacing="1">
                  {node.state}
                </text>
              </g>
            ))}

            {/* Corner Technical Metadata */}
            <text x="28" y="38" fill="#B5B5B5" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
              02 // RAFT CONSENSUS CLUSTER
            </text>
            <text x="572" y="38" textAnchor="end" fill="#686868" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="1.5">
              JAVA · MAVEN
            </text>
          </svg>
        </div>
      );

    case 'restroplate':
      return (
        <div className="relative h-full w-full bg-[#1A1A1A] overflow-hidden">
          <svg
            viewBox="0 0 600 420"
            fill="none"
            className="h-full w-full object-cover"
            aria-hidden="true"
          >
            {/* Architectural Diagonal Split Motif with wide left bleed for modal banners */}
            <polygon points="-300,0 245,0 165,420 -300,420" fill="#242424" />
            <line x1="245" y1="0" x2="165" y2="420" stroke="#FFFFFF" strokeOpacity="0.12" strokeWidth="1" />

            {/* Supply Dispatch Pipeline Schematic */}
            <g transform="translate(56, 132)">
              {/* Stage 1: Donors */}
              <rect x="0" y="18" width="128" height="92" fill="#0B0B0B" stroke="#FFFFFF" strokeWidth="1.5" />
              <text x="16" y="46" fill="#B5B5B5" fontSize="9" fontFamily="JetBrains Mono, monospace" letterSpacing="1.5">
                STAGE 01
              </text>
              <text x="16" y="70" fill="#FFFFFF" fontSize="14" fontWeight="700" fontFamily="Montserrat, sans-serif" letterSpacing="1.5">
                DONORS
              </text>
              <line x1="16" y1="84" x2="96" y2="84" stroke="#686868" strokeWidth="1.5" />

              {/* Flow Connector */}
              <line x1="128" y1="64" x2="178" y2="64" stroke="#FFFFFF" strokeWidth="1.5" />
              <polygon points="178,59 188,64 178,69" fill="#FFFFFF" />

              {/* Stage 2: Inventory API */}
              <rect x="188" y="0" width="136" height="128" fill="#FFFFFF" />
              <text x="204" y="34" fill="#686868" fontSize="9" fontFamily="JetBrains Mono, monospace" letterSpacing="1.5">
                ASP.NET API
              </text>
              <text x="204" y="60" fill="#000000" fontSize="14" fontWeight="800" fontFamily="Montserrat, sans-serif" letterSpacing="1.2">
                INVENTORY
              </text>
              <text x="204" y="80" fill="#000000" fontSize="14" fontWeight="800" fontFamily="Montserrat, sans-serif" letterSpacing="1.2">
                DISPATCH
              </text>
              <rect x="204" y="96" width="84" height="3" fill="#000000" />
              <rect x="204" y="104" width="54" height="3" fill="#686868" />

              {/* Flow Connector */}
              <line x1="324" y1="64" x2="366" y2="64" stroke="#FFFFFF" strokeWidth="1.5" />
              <polygon points="366,59 376,64 366,69" fill="#FFFFFF" />

              {/* Stage 3: Recipients */}
              <rect x="376" y="18" width="114" height="92" fill="#0B0B0B" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="1.5" />
              <text x="392" y="46" fill="#B5B5B5" fontSize="9" fontFamily="JetBrains Mono, monospace" letterSpacing="1.5">
                STAGE 03
              </text>
              <text x="392" y="70" fill="#FFFFFF" fontSize="13" fontWeight="700" fontFamily="Montserrat, sans-serif" letterSpacing="1">
                CLAIMS
              </text>
              <line x1="392" y1="84" x2="462" y2="84" stroke="#686868" strokeWidth="1.5" />
            </g>

            {/* Structural Footer Metadata */}
            <text x="28" y="38" fill="#B5B5B5" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
              01 // FOOD DONATION PLATFORM
            </text>
            <text x="572" y="38" textAnchor="end" fill="#686868" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="1.5">
              REACT · .NET · SQL
            </text>
          </svg>
        </div>
      );

    case 'cvortex':
      return (
        <div className="relative h-full w-full bg-[#1D1D1D] overflow-hidden">
          <svg
            viewBox="0 0 600 420"
            fill="none"
            className="h-full w-full object-cover"
            aria-hidden="true"
          >
            {/* Three-Role RBAC Swimlanes + JWT Auth Gate */}
            <rect x="44" y="88" width="512" height="236" stroke="#FFFFFF" strokeOpacity="0.16" strokeWidth="1" />
            <line x1="44" y1="166" x2="556" y2="166" stroke="#FFFFFF" strokeOpacity="0.12" strokeWidth="1" />
            <line x1="44" y1="244" x2="556" y2="244" stroke="#FFFFFF" strokeOpacity="0.12" strokeWidth="1" />

            {/* Vertical JWT Gate */}
            <rect x="242" y="76" width="116" height="260" fill="#0B0B0B" stroke="#FFFFFF" strokeWidth="1.5" />
            <text x="300" y="106" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
              JWT GATE
            </text>
            <line x1="264" y1="118" x2="336" y2="118" stroke="#FFFFFF" strokeOpacity="0.3" strokeWidth="1" />
            <text x="300" y="198" textAnchor="middle" fill="#FFFFFF" fontSize="28" fontWeight="800" fontFamily="Montserrat, sans-serif">
              20+
            </text>
            <text x="300" y="218" textAnchor="middle" fill="#B5B5B5" fontSize="9" fontFamily="JetBrains Mono, monospace" letterSpacing="1.5">
              SECURED APIS
            </text>
            <rect x="270" y="294" width="60" height="20" fill="#FFFFFF" />
            <text x="300" y="308" textAnchor="middle" fill="#000000" fontSize="9" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              RBAC
            </text>

            {/* Role Labels */}
            {[
              { y: 132, role: 'ADMIN', action: 'SYSTEM POLICY' },
              { y: 210, role: 'RECRUITER', action: 'PIPELINE & JOBS' },
              { y: 288, role: 'CANDIDATE', action: 'APPLICATIONS' },
            ].map((row) => (
              <g key={row.role}>
                <text x="64" y={row.y} fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="Montserrat, sans-serif" letterSpacing="2">
                  {row.role}
                </text>
                <line x1="184" y1={row.y - 4} x2="238" y2={row.y - 4} stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1.2" />
                <line x1="362" y1={row.y - 4} x2="404" y2={row.y - 4} stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1.2" />
                <text x="416" y={row.y} fill="#B5B5B5" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="1.2">
                  {row.action}
                </text>
              </g>
            ))}

            <text x="28" y="38" fill="#B5B5B5" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
              03 // APPLICATION TRACKING SYSTEM
            </text>
            <text x="572" y="38" textAnchor="end" fill="#686868" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="1.5">
              SPRING SECURITY
            </text>
          </svg>
        </div>
      );

    case 'diagnote':
      return (
        <div className="relative h-full w-full bg-[#242424] overflow-hidden">
          <svg
            viewBox="0 0 600 420"
            fill="none"
            className="h-full w-full object-cover"
            aria-hidden="true"
          >
            {/* Minimalist Swiss Medical Cross Geometry & 3 Clinical Modules */}
            <rect x="284" y="104" width="32" height="196" fill="#FFFFFF" fillOpacity="0.06" />
            <rect x="202" y="186" width="196" height="32" fill="#FFFFFF" fillOpacity="0.06" />

            {/* Three Module Architectural Cards inside Grid */}
            <g transform="translate(52, 128)">
              <rect x="0" y="0" width="144" height="148" fill="#0B0B0B" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="1.2" />
              <text x="18" y="32" fill="#B5B5B5" fontSize="9" fontFamily="JetBrains Mono, monospace">MOD 01</text>
              <text x="18" y="64" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="Montserrat, sans-serif" letterSpacing="1">APPOINTMENTS</text>
              <line x1="18" y1="84" x2="120" y2="84" stroke="#FFFFFF" strokeOpacity="0.2" strokeWidth="1" />
              <rect x="18" y="100" width="68" height="4" fill="#FFFFFF" />
              <rect x="18" y="112" width="94" height="3" fill="#686868" />

              <rect x="176" y="0" width="144" height="148" fill="#FFFFFF" />
              <text x="194" y="32" fill="#686868" fontSize="9" fontFamily="JetBrains Mono, monospace">MOD 02</text>
              <text x="194" y="64" fill="#000000" fontSize="12" fontWeight="800" fontFamily="Montserrat, sans-serif" letterSpacing="1">PRESCRIPTIONS</text>
              <line x1="194" y1="84" x2="296" y2="84" stroke="#000000" strokeOpacity="0.2" strokeWidth="1" />
              <rect x="194" y="100" width="84" height="4" fill="#000000" />
              <rect x="194" y="112" width="58" height="3" fill="#686868" />

              <rect x="352" y="0" width="144" height="148" fill="#0B0B0B" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="1.2" />
              <text x="370" y="32" fill="#B5B5B5" fontSize="9" fontFamily="JetBrains Mono, monospace">MOD 03</text>
              <text x="370" y="64" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="Montserrat, sans-serif" letterSpacing="1">LAB REPORTS</text>
              <line x1="370" y1="84" x2="472" y2="84" stroke="#FFFFFF" strokeOpacity="0.2" strokeWidth="1" />
              <rect x="370" y="100" width="76" height="4" fill="#FFFFFF" />
              <rect x="370" y="112" width="46" height="3" fill="#686868" />
            </g>

            {/* Horizontal Sync Spine */}
            <line x1="196" y1="202" x2="228" y2="202" stroke="#FFFFFF" strokeWidth="1.5" />
            <line x1="372" y1="202" x2="404" y2="202" stroke="#FFFFFF" strokeWidth="1.5" />

            <text x="28" y="38" fill="#B5B5B5" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
              04 // CLINICAL WORKFLOW ENGINE
            </text>
            <text x="572" y="38" textAnchor="end" fill="#686868" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="1.5">
              15+ REST APIS
            </text>
          </svg>
        </div>
      );

    case 'testlang':
      return (
        <div className="relative h-full w-full bg-[#0B0B0B] overflow-hidden">
          <svg
            viewBox="0 0 600 420"
            fill="none"
            className="h-full w-full object-cover"
            aria-hidden="true"
          >
            {/* Compiler Pipeline Architecture */}
            <line x1="60" y1="210" x2="540" y2="210" stroke="#FFFFFF" strokeOpacity="0.2" strokeWidth="1.5" />

            {[
              { x: 52, title: 'DSL', sub: '.tl spec', filled: false },
              { x: 184, title: 'FLEX', sub: 'tokens', filled: false },
              { x: 316, title: 'BISON', sub: 'grammar', filled: false },
              { x: 448, title: 'JUNIT', sub: '.java test', filled: true },
            ].map((step, i) => (
              <g key={step.title}>
                <rect
                  x={step.x}
                  y="158"
                  width="100"
                  height="104"
                  fill={step.filled ? '#FFFFFF' : '#1A1A1A'}
                  stroke="#FFFFFF"
                  strokeOpacity={step.filled ? '1' : '0.55'}
                  strokeWidth="1.5"
                />
                <text
                  x={step.x + 50}
                  y="204"
                  textAnchor="middle"
                  fill={step.filled ? '#000000' : '#FFFFFF'}
                  fontSize="14"
                  fontWeight="800"
                  fontFamily="Montserrat, sans-serif"
                  letterSpacing="2"
                >
                  {step.title}
                </text>
                <text
                  x={step.x + 50}
                  y="228"
                  textAnchor="middle"
                  fill={step.filled ? '#686868' : '#B5B5B5'}
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {step.sub}
                </text>
                {i < 3 && (
                  <polygon
                    points={`${step.x + 114},205 ${step.x + 124},210 ${step.x + 114},215`}
                    fill="#FFFFFF"
                  />
                )}
              </g>
            ))}

            {/* Abstract Grammar Tree Lines Above */}
            <path d="M300 92 L230 132 M300 92 L370 132 M230 132 L230 158 M370 132 L370 158" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1" />
            <circle cx="300" cy="92" r="4" fill="#FFFFFF" />
            <circle cx="230" cy="132" r="3" fill="#B5B5B5" />
            <circle cx="370" cy="132" r="3" fill="#B5B5B5" />

            <text x="28" y="38" fill="#B5B5B5" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
              05 // COMPILER &amp; TEST DSL
            </text>
            <text x="572" y="38" textAnchor="end" fill="#686868" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="1.5">
              FLEX · BISON · JAVA
            </text>
          </svg>
        </div>
      );

    case 'fungiflow':
      return (
        <div className="relative h-full w-full bg-[#1A1A1A] overflow-hidden">
          <svg
            viewBox="0 0 600 420"
            fill="none"
            className="h-full w-full object-cover"
            aria-hidden="true"
          >
            {/* Concentric Production Lifecycle Geometry */}
            <circle cx="300" cy="212" r="124" stroke="#FFFFFF" strokeOpacity="0.16" strokeWidth="1.2" />
            <circle cx="300" cy="212" r="82" stroke="#FFFFFF" strokeOpacity="0.3" strokeWidth="1.2" strokeDasharray="6 6" />
            <circle cx="300" cy="212" r="38" fill="#FFFFFF" />

            <text x="300" y="216" textAnchor="middle" fill="#000000" fontSize="10" fontWeight="800" fontFamily="Montserrat, sans-serif" letterSpacing="1.4">
              BATCH
            </text>

            {/* Cardinal Stage Nodes */}
            {[
              { x: 300, y: 88, label: 'LAB' },
              { x: 424, y: 212, label: 'GROWTH' },
              { x: 300, y: 336, label: 'STOCK' },
              { x: 176, y: 212, label: 'SALES' },
            ].map((pt) => (
              <g key={pt.label}>
                <rect x={pt.x - 38} y={pt.y - 16} width="76" height="32" fill="#0B0B0B" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="1.2" />
                <text x={pt.x} y={pt.y + 4} textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace" letterSpacing="1.5">
                  {pt.label}
                </text>
              </g>
            ))}

            <text x="28" y="38" fill="#B5B5B5" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
              06 // OPERATIONS LIFECYCLE
            </text>
            <text x="572" y="38" textAnchor="end" fill="#686868" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="1.5">
              SPRING · REACT
            </text>
          </svg>
        </div>
      );

    case 'alerteye':
    default:
      return (
        <div className="relative h-full w-full bg-[#1D1D1D] overflow-hidden">
          <svg
            viewBox="0 0 600 420"
            fill="none"
            className="h-full w-full object-cover"
            aria-hidden="true"
          >
            {/* Optical IR Sensor Reticle + Drowsiness Threshold Signal */}
            <circle cx="300" cy="186" r="88" stroke="#FFFFFF" strokeOpacity="0.16" strokeWidth="1.2" />
            <circle cx="300" cy="186" r="50" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="1.4" />
            <circle cx="300" cy="186" r="14" fill="#FFFFFF" />
            <line x1="184" y1="186" x2="416" y2="186" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1" />
            <line x1="300" y1="78" x2="300" y2="294" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1" />

            {/* IR Telemetry Waveform */}
            <polyline
              points="48,320 132,320 156,284 176,342 198,320 264,320 282,272 304,352 326,320 412,320 432,296 448,320 552,320"
              stroke="#FFFFFF"
              strokeWidth="1.8"
              strokeLinejoin="miter"
            />
            <line x1="48" y1="296" x2="552" y2="296" stroke="#FFFFFF" strokeOpacity="0.25" strokeWidth="1" strokeDasharray="4 5" />

            <text x="28" y="38" fill="#B5B5B5" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
              07 // IR WEARABLE TELEMETRY
            </text>
            <text x="572" y="38" textAnchor="end" fill="#686868" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="1.5">
              ARDUINO · ANDROID
            </text>
          </svg>
        </div>
      );
  }
}
