import type { ReactElement } from 'react'
import type { Connector } from './connectors'

type Props = {
  id: Connector['id']
  label: string
  className?: string
}

function Caption({ children }: { children: string }) {
  return (
    <text x="100" y="122" textAnchor="middle" fontSize="12" fontWeight="700" fill="#64748b">
      {children}
    </text>
  )
}

function Hdmi() {
  return (
    <g>
      <path
        d="M34 30 H166 V90 L150 108 H50 L34 90 Z"
        fill="#334155"
        stroke="#0f172a"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M46 44 H154 V84 H46 Z" fill="#475569" />
      <rect x="52" y="84" width="96" height="12" rx="2" fill="#eab308" />
      {Array.from({ length: 10 }).map((_, i) => (
        <line key={i} x1={56 + i * 9.4} x2={56 + i * 9.4} y1={85} y2={95} stroke="#78350f" strokeWidth="1.2" />
      ))}
      <text x="100" y="70" textAnchor="middle" fontSize="14" fontWeight="800" fill="#e2e8f0">
        19 pinos
      </text>
      <Caption>trapezoidal · 19 pinos</Caption>
    </g>
  )
}

function DisplayPort() {
  return (
    <g>
      <rect x="114" y="20" width="26" height="18" rx="4" fill="#1e40af" stroke="#1e3a8a" strokeWidth="3" />
      <path
        d="M48 38 H152 L166 58 V88 L152 104 H48 L34 88 V58 Z"
        fill="#1e40af"
        stroke="#1e3a8a"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M52 52 H148 V90 H52 Z" fill="#3b82f6" />
      <rect x="58" y="86" width="84" height="12" rx="2" fill="#eab308" />
      {Array.from({ length: 10 }).map((_, i) => (
        <line key={i} x1={62 + i * 8.2} x2={62 + i * 8.2} y1={87} y2={97} stroke="#78350f" strokeWidth="1.2" />
      ))}
      <path d="M132 86 L148 70" stroke="#1e3a8a" strokeWidth="4" strokeLinecap="round" />
      <text x="100" y="72" textAnchor="middle" fontSize="13" fontWeight="800" fill="#dbeafe">
        20 pinos
      </text>
      <Caption>retangular · com trava</Caption>
    </g>
  )
}

function UsbC() {
  return (
    <g>
      <rect x="26" y="36" width="148" height="56" rx="28" fill="#0f766e" stroke="#134e4a" strokeWidth="3" />
      <rect x="44" y="52" width="112" height="24" rx="12" fill="#042f2e" />
      {Array.from({ length: 12 }).map((_, i) => (
        <circle key={`top-${i}`} cx={54 + i * 8.4} cy={59} r="2" fill="#fbbf24" />
      ))}
      {Array.from({ length: 12 }).map((_, i) => (
        <circle key={`bottom-${i}`} cx={54 + i * 8.4} cy={69} r="2" fill="#fbbf24" />
      ))}
      <Caption>oval · reversível · 24 contatos</Caption>
    </g>
  )
}

function Rj45() {
  return (
    <g>
      <rect x="86" y="18" width="28" height="24" rx="4" fill="#fbbf24" stroke="#b45309" strokeWidth="3" />
      <rect x="38" y="40" width="124" height="64" rx="8" fill="#f59e0b" stroke="#b45309" strokeWidth="3" />
      <rect x="46" y="48" width="108" height="22" rx="3" fill="#78350f" />
      {Array.from({ length: 8 }).map((_, i) => (
        <rect key={i} x={50 + i * 13} y={76} width="9" height="20" rx="1.5" fill="#fde68a" stroke="#b45309" strokeWidth="1" />
      ))}
      <Caption>8 contatos · com trava</Caption>
    </g>
  )
}

function Sata() {
  return (
    <g>
      <path d="M24 46 H108 V76 H76 V98 H24 Z" fill="#7c2d12" stroke="#431407" strokeWidth="3" strokeLinejoin="round" />
      <rect x="32" y="52" width="68" height="12" rx="2" fill="#fbbf24" />
      {Array.from({ length: 7 }).map((_, i) => (
        <line key={i} x1={38 + i * 9} x2={38 + i * 9} y1={52} y2={64} stroke="#78350f" strokeWidth="1.2" />
      ))}
      <text x="58" y="88" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fed7aa">
        dados
      </text>

      <rect x="124" y="46" width="52" height="52" rx="5" fill="#431407" stroke="#1c1917" strokeWidth="3" />
      {Array.from({ length: 5 }).map((_, i) => (
        <rect key={`p1-${i}`} x={132 + i * 8.5} y={53} width="5" height="11" rx="1" fill="#fbbf24" />
      ))}
      {Array.from({ length: 5 }).map((_, i) => (
        <rect key={`p2-${i}`} x={132 + i * 8.5} y={67} width="5" height="11" rx="1" fill="#fbbf24" />
      ))}
      <text x="150" y="92" textAnchor="middle" fontSize="9" fontWeight="800" fill="#fed7aa">
        energia
      </text>
      <Caption>formato em L · dados + energia</Caption>
    </g>
  )
}

function M2() {
  return (
    <g transform="rotate(-6 100 66)">
      <rect x="20" y="46" width="160" height="40" rx="5" fill="#065f46" stroke="#022c22" strokeWidth="3" />
      <rect x="26" y="54" width="26" height="24" rx="2" fill="#fbbf24" />
      {Array.from({ length: 5 }).map((_, i) => (
        <line key={i} x1={30 + i * 5} x2={30 + i * 5} y1={54} y2={78} stroke="#78350f" strokeWidth="1.1" />
      ))}
      <rect x="58" y="46" width="5" height="10" fill="#f8fafc" />
      <rect x="78" y="52" width="30" height="28" rx="3" fill="#022c22" />
      <rect x="116" y="52" width="26" height="28" rx="3" fill="#022c22" />
      <rect x="150" y="54" width="20" height="12" rx="2" fill="#94a3b8" />
      <text x="100" y="114" textAnchor="middle" fontSize="11" fontWeight="700" fill="#64748b" transform="rotate(6 100 114)">
        2280 · chave M
      </text>
    </g>
  )
}

function Vga() {
  return (
    <g>
      <path d="M28 38 H172 L154 100 H46 Z" fill="#1d4ed8" stroke="#1e3a8a" strokeWidth="3" strokeLinejoin="round" />
      <path d="M38 46 H162 L148 92 H52 Z" fill="#3b82f6" />
      {[0, 1, 2].map((row) =>
        Array.from({ length: 5 }).map((_, col) => (
          <circle
            key={`${row}-${col}`}
            cx={66 + col * 17}
            cy={56 + row * 14}
            r="4"
            fill="#fbbf24"
            stroke="#78350f"
            strokeWidth="1.2"
          />
        )),
      )}
      <Caption>em D · 15 pinos · analógico</Caption>
    </g>
  )
}

function P2() {
  return (
    <g>
      <path d="M18 70 Q18 54 34 54 H58" stroke="#334155" strokeWidth="9" fill="none" strokeLinecap="round" />
      <rect x="56" y="48" width="36" height="32" rx="7" fill="#7e22ce" stroke="#581c87" strokeWidth="3" />
      <rect x="92" y="54" width="26" height="20" fill="#e2e8f0" />
      <rect x="118" y="54" width="22" height="20" fill="#fbbf24" />
      <rect x="140" y="54" width="20" height="20" fill="#cbd5e1" />
      <rect x="160" y="58" width="18" height="12" rx="3" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2" />
      <Caption>redondo · 3,5 mm · TRRS</Caption>
    </g>
  )
}

const ART: Record<Connector['id'], () => ReactElement> = {
  hdmi: Hdmi,
  displayport: DisplayPort,
  usbc: UsbC,
  rj45: Rj45,
  sata: Sata,
  m2: M2,
  vga: Vga,
  p2: P2,
}

export function ConnectorArt({ id, label, className = '' }: Props) {
  const Art = ART[id]
  return (
    <svg viewBox="0 0 200 130" role="img" aria-label={label} className={className}>
      <Art />
    </svg>
  )
}
