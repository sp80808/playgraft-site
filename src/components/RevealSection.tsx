import type { ReactNode } from 'react';
import { useScrollReveal } from '../hooks/useMotion';

interface RevealSectionProps {
  children: ReactNode;
  className?: string;
}

export function RevealSection({ children, className = '' }: RevealSectionProps) {
  const { ref, revealed } = useScrollReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      data-reveal={revealed ? 'visible' : 'hidden'}
      className={`reveal-section ${className}`}
    >
      {children}
    </div>
  );
}
