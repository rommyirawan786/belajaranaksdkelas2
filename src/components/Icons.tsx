import {
  BookOpen,
  Calculator,
  Compass,
  Globe,
  HeartPulse,
  Languages,
  Palette,
  PenTool,
  Shield,
  Sun,
} from 'lucide-react';
import type { Subject } from '../types';

export function BrandEmblem({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <circle cx="20" cy="20" r="19" fill="#0F6B4A" />
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 30 * Math.PI) / 180;
        const x1 = 20 + Math.cos(angle) * 9.5;
        const y1 = 20 + Math.sin(angle) * 9.5;
        const x2 = 20 + Math.cos(angle) * 15;
        const y2 = 20 + Math.sin(angle) * 15;
        return (
          <line
            key={i}
            x1={x1.toFixed(2)}
            y1={y1.toFixed(2)}
            x2={x2.toFixed(2)}
            y2={y2.toFixed(2)}
            stroke="#F4C145"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        );
      })}
      <circle cx="20" cy="20" r="6.8" fill="#F4C145" />
    </svg>
  );
}

export function SubjectIcon({
  iconKey,
  className = 'w-5 h-5',
}: {
  iconKey: Subject['iconKey'];
  className?: string;
}) {
  switch (iconKey) {
    case 'book-open':
      return <BookOpen className={className} strokeWidth={2} />;
    case 'sun':
      return <Sun className={className} strokeWidth={2} />;
    case 'shield':
      return <Shield className={className} strokeWidth={2} />;
    case 'pen-tool':
      return <PenTool className={className} strokeWidth={2} />;
    case 'calculator':
      return <Calculator className={className} strokeWidth={2} />;
    case 'globe':
      return <Globe className={className} strokeWidth={2} />;
    case 'languages':
      return <Languages className={className} strokeWidth={2} />;
    case 'palette':
      return <Palette className={className} strokeWidth={2} />;
    case 'heart-pulse':
      return <HeartPulse className={className} strokeWidth={2} />;
    case 'compass':
      return <Compass className={className} strokeWidth={2} />;
  }
}
