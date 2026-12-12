import React from 'react';

interface GraphicProps {
  accent?: string;
  className?: string;
}

const glow = (id: string, accent: string) => (
  <defs>
    <linearGradient id={`grad-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor={accent} stopOpacity="0.9" />
      <stop offset="100%" stopColor={accent} stopOpacity="0.2" />
    </linearGradient>
  </defs>
);

export const InfrastructureGraphic: React.FC<GraphicProps> = ({ accent = '#ef4444', className = '' }) => (
  <svg viewBox="0 0 120 120" className={className} aria-hidden>
    {glow('infra', accent)}
    <rect x="20" y="30" width="80" height="50" rx="6" fill="none" stroke="url(#grad-infra)" strokeWidth="1.5" opacity="0.6" />
    <rect x="28" y="38" width="64" height="8" rx="2" fill={accent} opacity="0.3" />
    <rect x="28" y="50" width="48" height="4" rx="1" fill={accent} opacity="0.2" />
    <rect x="28" y="58" width="56" height="4" rx="1" fill={accent} opacity="0.15" />
    <circle cx="60" cy="88" r="4" fill={accent} opacity="0.8" />
    <line x1="60" y1="80" x2="60" y2="84" stroke={accent} strokeWidth="1.5" opacity="0.5" />
    <line x1="40" y1="80" x2="40" y2="92" stroke={accent} strokeWidth="1" opacity="0.3" />
    <line x1="80" y1="80" x2="80" y2="92" stroke={accent} strokeWidth="1" opacity="0.3" />
    <circle cx="40" cy="96" r="3" fill={accent} opacity="0.4" />
    <circle cx="80" cy="96" r="3" fill={accent} opacity="0.4" />
    <path d="M40 96 L60 88 L80 96" stroke={accent} strokeWidth="1" fill="none" opacity="0.35" />
  </svg>
);

export const SecurityGraphic: React.FC<GraphicProps> = ({ accent = '#e11d48', className = '' }) => (
  <svg viewBox="0 0 120 120" className={className} aria-hidden>
    {glow('sec', accent)}
    <path
      d="M60 18 L92 32 L92 58 C92 78 78 92 60 98 C42 92 28 78 28 58 L28 32 Z"
      fill="none"
      stroke="url(#grad-sec)"
      strokeWidth="2"
      opacity="0.7"
    />
    <path d="M60 18 L92 32 L92 58 C92 78 78 92 60 98 C42 92 28 78 28 58 L28 32 Z" fill={accent} opacity="0.08" />
    <rect x="52" y="52" width="16" height="14" rx="2" fill="none" stroke={accent} strokeWidth="1.5" opacity="0.8" />
    <path d="M56 52 L56 48 C56 44 64 44 64 48 L64 52" stroke={accent} strokeWidth="1.5" fill="none" opacity="0.8" />
    <circle cx="60" cy="59" r="2" fill={accent} opacity="0.9" />
  </svg>
);

export const CloudGraphic: React.FC<GraphicProps> = ({ accent = '#f87171', className = '' }) => (
  <svg viewBox="0 0 160 160" className={className} aria-hidden>
    {glow('cloud', accent)}
    <ellipse cx="80" cy="55" rx="45" ry="22" fill={accent} opacity="0.12" />
    <ellipse cx="55" cy="62" rx="28" ry="18" fill={accent} opacity="0.08" />
    <ellipse cx="105" cy="62" rx="28" ry="18" fill={accent} opacity="0.08" />
    <rect x="35" y="78" width="28" height="28" rx="4" fill="none" stroke={accent} strokeWidth="1.5" opacity="0.5" />
    <rect x="66" y="78" width="28" height="28" rx="4" fill="none" stroke={accent} strokeWidth="1.5" opacity="0.7" />
    <rect x="97" y="78" width="28" height="28" rx="4" fill="none" stroke={accent} strokeWidth="1.5" opacity="0.5" />
    <rect x="50" y="112" width="28" height="28" rx="4" fill={accent} opacity="0.15" stroke={accent} strokeWidth="1" />
    <rect x="82" y="112" width="28" height="28" rx="4" fill={accent} opacity="0.2" stroke={accent} strokeWidth="1" />
    <line x1="49" y1="92" x2="66" y2="112" stroke={accent} strokeWidth="1" opacity="0.3" />
    <line x1="80" y1="106" x2="82" y2="112" stroke={accent} strokeWidth="1" opacity="0.3" />
    <line x1="111" y1="92" x2="96" y2="112" stroke={accent} strokeWidth="1" opacity="0.3" />
  </svg>
);

export const TypeScriptGraphic: React.FC<GraphicProps> = ({ accent = '#ef4444', className = '' }) => (
  <svg viewBox="0 0 120 120" className={className} aria-hidden>
    {glow('ts', accent)}
    <rect x="22" y="22" width="76" height="76" rx="8" fill={accent} fillOpacity="0.12" stroke={accent} strokeWidth="1.5" strokeOpacity="0.5" />
    <text x="38" y="72" fill={accent} fontSize="28" fontWeight="700" fontFamily="ui-monospace, monospace" opacity="0.9">
      TS
    </text>
    <path d="M72 48 L88 48 L88 54 L78 54 L78 78 L72 78 Z" fill={accent} opacity="0.7" />
    <rect x="72" y="60" width="12" height="6" rx="1" fill={accent} opacity="0.5" />
  </svg>
);

export const DevOpsGraphic: React.FC<GraphicProps> = ({ accent = '#ff5a1f', className = '' }) => (
  <svg viewBox="0 0 120 120" className={className} aria-hidden>
    {glow('devops', accent)}
    <circle cx="60" cy="60" r="28" fill="none" stroke={accent} strokeWidth="1.5" opacity="0.4" strokeDasharray="4 4" />
    <path d="M60 32 L60 48 M60 72 L60 88 M32 60 L48 60 M72 60 L88 60" stroke={accent} strokeWidth="1.5" opacity="0.35" />
    <circle cx="60" cy="32" r="6" fill={accent} opacity="0.6" />
    <circle cx="88" cy="60" r="6" fill={accent} opacity="0.45" />
    <circle cx="60" cy="88" r="6" fill={accent} opacity="0.45" />
    <circle cx="32" cy="60" r="6" fill={accent} opacity="0.45" />
    <path d="M60 38 L84 56 L60 74 L36 56 Z" fill={accent} opacity="0.15" stroke={accent} strokeWidth="1" />
  </svg>
);

export const MinecraftGraphic: React.FC<GraphicProps> = ({ accent = '#f59e0b', className = '' }) => (
  <svg viewBox="0 0 120 120" className={className} aria-hidden>
    {glow('minecraft', accent)}
    <path d="M24 52 L60 32 L96 52 L96 88 L60 108 L24 88 Z" fill={accent} opacity="0.1" stroke="url(#grad-minecraft)" strokeWidth="1.5" />
    <path d="M24 52 L60 32 L96 52 L60 72 Z" fill={accent} opacity="0.25" />
    <path d="M24 52 L60 72 L60 108 L24 88 Z" fill={accent} opacity="0.15" />
    <path d="M60 72 L96 52 L96 88 L60 108 Z" fill={accent} opacity="0.2" />
    <rect x="44" y="58" width="10" height="10" rx="1" fill={accent} opacity="0.7" />
    <rect x="66" y="58" width="10" height="10" rx="1" fill={accent} opacity="0.5" />
    <rect x="44" y="74" width="10" height="10" rx="1" fill={accent} opacity="0.45" />
    <rect x="66" y="74" width="10" height="10" rx="1" fill={accent} opacity="0.6" />
    <line x1="60" y1="32" x2="60" y2="108" stroke={accent} strokeWidth="0.75" opacity="0.25" />
    <line x1="24" y1="52" x2="96" y2="52" stroke={accent} strokeWidth="0.75" opacity="0.25" />
  </svg>
);

export const LinuxGraphic: React.FC<GraphicProps> = ({ accent = '#fb923c', className = '' }) => (
  <svg viewBox="0 0 120 120" className={className} aria-hidden>
    {glow('linux', accent)}
    <rect x="18" y="28" width="84" height="64" rx="6" fill="#0a0505" stroke={accent} strokeWidth="1.5" opacity="0.6" />
    <circle cx="28" cy="38" r="3" fill="#ef4444" opacity="0.8" />
    <circle cx="38" cy="38" r="3" fill="#eab308" opacity="0.8" />
    <circle cx="48" cy="38" r="3" fill="#f87171" opacity="0.8" />
    <text x="26" y="58" fill={accent} fontSize="9" fontFamily="ui-monospace, monospace" opacity="0.85">
      $ uname -a
    </text>
    <text x="26" y="72" fill={accent} fontSize="8" fontFamily="ui-monospace, monospace" opacity="0.5">
      Linux x86_64 GNU
    </text>
    <text x="26" y="84" fill={accent} fontSize="9" fontFamily="ui-monospace, monospace" opacity="0.85">
      $ _
    </text>
  </svg>
);

const graphicMap: Record<string, React.FC<GraphicProps>> = {
  infrastructure: InfrastructureGraphic,
  security: SecurityGraphic,
  cloud: CloudGraphic,
  typescript: TypeScriptGraphic,
  devops: DevOpsGraphic,
  linux: LinuxGraphic,
  minecraft: MinecraftGraphic,
};

export const KnowledgeGraphic: React.FC<{ id: string; accent?: string; large?: boolean }> = ({
  id,
  accent,
  large = false,
}) => {
  const Graphic = graphicMap[id] ?? InfrastructureGraphic;
  return <Graphic accent={accent} className={large ? 'knowledge-graphic knowledge-graphic--large' : 'knowledge-graphic'} />;
};
