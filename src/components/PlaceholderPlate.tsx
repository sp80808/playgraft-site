import { PLACEHOLDER_TAG } from '../data/siteData';

export type PlateVariant = 'hero-corridor' | 'bingley' | 'saltaire' | 'bradford' | 'leeds' | 'portrait';

interface PlaceholderPlateProps {
  variant: PlateVariant;
  alt: string;
  caption?: string;
  className?: string;
  compact?: boolean;
}

export function PlaceholderPlate({
  variant,
  alt,
  caption,
  className = '',
  compact = false,
}: PlaceholderPlateProps) {
  return (
    <figure
      className={`relative flex flex-col justify-between overflow-hidden border border-[#2E3136] bg-[#15171A] schematic-grid ${className}`}
    >
      <div className="relative flex flex-1 items-center justify-center p-4 sm:p-6">
        <div
          className="pointer-events-none absolute inset-0 placeholder-diagonal"
          aria-hidden="true"
        />

        {variant === 'hero-corridor' && (
          <svg
            role="img"
            aria-label={alt}
            viewBox="0 0 640 420"
            className="relative z-10 h-full w-full max-h-[380px]"
          >
            {/* Contour elevation lines */}
            <path
              d="M-20 90 C 120 40, 260 120, 410 70 C 510 35, 590 80, 660 55"
              fill="none"
              stroke="#2E3136"
              strokeWidth="1.2"
            />
            <path
              d="M-20 155 C 140 100, 250 185, 420 130 C 520 100, 585 150, 660 120"
              fill="none"
              stroke="#2E3136"
              strokeWidth="1"
            />
            <path
              d="M-20 270 C 150 220, 280 310, 445 250 C 535 215, 595 275, 660 250"
              fill="none"
              stroke="#2E3136"
              strokeWidth="1"
            />
            <path
              d="M-20 340 C 120 300, 290 385, 460 330 C 545 305, 600 350, 660 335"
              fill="none"
              stroke="#26292E"
              strokeWidth="1"
            />

            {/* River Aire / Canal schematic corridor */}
            <path
              d="M30 140 C 110 150, 145 185, 225 190 C 310 195, 345 210, 430 225 C 495 235, 545 205, 610 195"
              fill="none"
              stroke="#6B7079"
              strokeWidth="2.5"
              strokeDasharray="6 4"
            />

            {/* Primary route spine */}
            <path
              d="M92 152 L212 188 L328 286 L544 198"
              fill="none"
              stroke="#D98A1F"
              strokeWidth="2.2"
            />
            <path
              d="M212 188 L544 198"
              fill="none"
              stroke="#D98A1F"
              strokeWidth="1.2"
              strokeOpacity="0.55"
              strokeDasharray="4 4"
            />

            {/* Location Nodes */}
            <g>
              <circle cx="92" cy="152" r="10" fill="#15171A" stroke="#D98A1F" strokeWidth="2" />
              <circle cx="92" cy="152" r="3" fill="#EFECE6" />
              <text x="92" y="124" textAnchor="middle" fill="#EFECE6" fontSize="15" fontFamily="Barlow Condensed, sans-serif" fontWeight="700" letterSpacing="0.06em">
                BINGLEY
              </text>
              <text x="92" y="182" textAnchor="middle" fill="#B5B0A6" fontSize="11" fontFamily="IBM Plex Mono, monospace">
                BD16
              </text>
            </g>

            <g>
              <circle cx="212" cy="188" r="10" fill="#15171A" stroke="#D98A1F" strokeWidth="2" />
              <circle cx="212" cy="188" r="3" fill="#EFECE6" />
              <text x="212" y="160" textAnchor="middle" fill="#EFECE6" fontSize="15" fontFamily="Barlow Condensed, sans-serif" fontWeight="700" letterSpacing="0.06em">
                SALTAIRE
              </text>
              <text x="212" y="218" textAnchor="middle" fill="#B5B0A6" fontSize="11" fontFamily="IBM Plex Mono, monospace">
                BD18
              </text>
            </g>

            <g>
              <circle cx="328" cy="286" r="12" fill="#15171A" stroke="#F0A93E" strokeWidth="2.2" />
              <circle cx="328" cy="286" r="3.5" fill="#D98A1F" />
              <text x="328" y="320" textAnchor="middle" fill="#EFECE6" fontSize="16" fontFamily="Barlow Condensed, sans-serif" fontWeight="700" letterSpacing="0.06em">
                BRADFORD
              </text>
              <text x="328" y="338" textAnchor="middle" fill="#B5B0A6" fontSize="11" fontFamily="IBM Plex Mono, monospace">
                BD1
              </text>
            </g>

            <g>
              <circle cx="544" cy="198" r="12" fill="#15171A" stroke="#F0A93E" strokeWidth="2.2" />
              <circle cx="544" cy="198" r="3.5" fill="#D98A1F" />
              <text x="544" y="168" textAnchor="middle" fill="#EFECE6" fontSize="16" fontFamily="Barlow Condensed, sans-serif" fontWeight="700" letterSpacing="0.06em">
                LEEDS
              </text>
              <text x="544" y="228" textAnchor="middle" fill="#B5B0A6" fontSize="11" fontFamily="IBM Plex Mono, monospace">
                LS1
              </text>
            </g>

            {/* Frame corner registration marks */}
            <path d="M18 32 V18 H32 M608 18 H622 V32 M18 388 V402 H32 M608 402 H622 V388" fill="none" stroke="#4F545D" strokeWidth="1.5" />
            <text x="32" y="42" fill="#B5B0A6" fontSize="11" fontFamily="IBM Plex Mono, monospace">
              AIRE VALLEY CORRIDOR SCHEMATIC (MOCK)
            </text>
          </svg>
        )}

        {variant === 'bingley' && (
          <svg role="img" aria-label={alt} viewBox="0 0 420 220" className="relative z-10 h-full w-full">
            <path d="M20 150 H110 L135 128 H210 L235 106 H310 L335 84 H400" fill="none" stroke="#D98A1F" strokeWidth="2.2" />
            <path d="M20 166 H118 L143 144 H218 L243 122 H318 L343 100 H400" fill="none" stroke="#4A4F57" strokeWidth="1.5" />
            <rect x="44" y="92" width="54" height="58" fill="#1E2024" stroke="#3D4249" />
            <polygon points="40,92 71,72 102,92" fill="#1E2024" stroke="#3D4249" />
            <rect x="148" y="84" width="48" height="44" fill="#1E2024" stroke="#3D4249" />
            <line x1="20" y1="188" x2="400" y2="188" stroke="#2E3136" />
            <text x="24" y="34" fill="#B5B0A6" fontSize="11" fontFamily="IBM Plex Mono, monospace">LOCK FLIGHT ELEVATION — BD16</text>
          </svg>
        )}

        {variant === 'saltaire' && (
          <svg role="img" aria-label={alt} viewBox="0 0 420 220" className="relative z-10 h-full w-full">
            {/* Mill facade & chimney */}
            <rect x="48" y="98" width="230" height="84" fill="#1E2024" stroke="#4A4F57" />
            <rect x="296" y="42" width="24" height="140" fill="#1E2024" stroke="#D98A1F" strokeWidth="1.5" />
            <line x1="292" y1="42" x2="324" y2="42" stroke="#D98A1F" strokeWidth="2" />
            {/* Uniform window bays */}
            {[70, 102, 134, 166, 198, 230, 254].map((x) => (
              <g key={x}>
                <rect x={x} y="114" width="12" height="18" fill="#111214" stroke="#3A3E45" />
                <rect x={x} y="142" width="12" height="18" fill="#111214" stroke="#3A3E45" />
              </g>
            ))}
            <line x1="24" y1="182" x2="396" y2="182" stroke="#D98A1F" strokeWidth="1.2" strokeOpacity="0.65" />
            <text x="24" y="34" fill="#B5B0A6" fontSize="11" fontFamily="IBM Plex Mono, monospace">MODEL MILL GRID — BD18</text>
          </svg>
        )}

        {variant === 'bradford' && (
          <svg role="img" aria-label={alt} viewBox="0 0 420 220" className="relative z-10 h-full w-full">
            <rect x="38" y="104" width="76" height="80" fill="#1E2024" stroke="#4A4F57" />
            <rect x="132" y="68" width="44" height="116" fill="#1E2024" stroke="#D98A1F" strokeWidth="1.5" />
            <polygon points="132,68 154,44 176,68" fill="#1E2024" stroke="#D98A1F" strokeWidth="1.5" />
            <rect x="194" y="96" width="96" height="88" fill="#1E2024" stroke="#4A4F57" />
            <rect x="310" y="116" width="72" height="68" fill="#1E2024" stroke="#3D4249" />
            <path d="M24 196 H396" stroke="#4A4F57" strokeWidth="1.5" strokeDasharray="8 6" />
            <circle cx="154" cy="96" r="6" fill="none" stroke="#F0A93E" strokeWidth="1.5" />
            <text x="24" y="34" fill="#B5B0A6" fontSize="11" fontFamily="IBM Plex Mono, monospace">CIVIC CENTRE BLOCK — BD1</text>
          </svg>
        )}

        {variant === 'leeds' && (
          <svg role="img" aria-label={alt} viewBox="0 0 420 220" className="relative z-10 h-full w-full">
            <rect x="44" y="118" width="60" height="66" fill="#1E2024" stroke="#3D4249" />
            <rect x="118" y="72" width="52" height="112" fill="#1E2024" stroke="#4A4F57" />
            <rect x="184" y="54" width="68" height="130" fill="#1E2024" stroke="#D98A1F" strokeWidth="1.5" />
            <rect x="266" y="88" width="54" height="96" fill="#1E2024" stroke="#4A4F57" />
            <rect x="334" y="106" width="48" height="78" fill="#1E2024" stroke="#3D4249" />
            <path d="M24 176 Q140 158 260 176 T396 172" fill="none" stroke="#D98A1F" strokeWidth="1.8" />
            <text x="24" y="34" fill="#B5B0A6" fontSize="11" fontFamily="IBM Plex Mono, monospace">COMMERCIAL &amp; RAIL AXIS — LS1</text>
          </svg>
        )}

        {variant === 'portrait' && (
          <svg
            role="img"
            aria-label={alt}
            viewBox="0 0 240 240"
            className={`relative z-10 ${compact ? 'h-24 w-24' : 'h-36 w-36'}`}
          >
            <rect x="14" y="14" width="212" height="212" fill="none" stroke="#2E3136" strokeWidth="1.2" />
            <path d="M14 34 V14 H34 M206 14 H226 V34 M14 206 V226 H34 M206 226 H226 V206" fill="none" stroke="#D98A1F" strokeWidth="1.5" />
            <circle cx="120" cy="96" r="34" fill="#1E2024" stroke="#4A4F57" strokeWidth="1.5" />
            <path d="M58 206 C58 162, 84 142, 120 142 C156 142, 182 162, 182 206" fill="#1E2024" stroke="#4A4F57" strokeWidth="1.5" />
          </svg>
        )}
      </div>

      <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[#2E3136] bg-[#111214]/90 px-4 py-2.5 font-mono text-[11px] leading-snug text-[#D1CCC2]">
        <span className="text-[#F0A93E]">{PLACEHOLDER_TAG}</span>
        {caption ? <span className="text-[#B5B0A6]">{caption}</span> : null}
      </figcaption>
    </figure>
  );
}
