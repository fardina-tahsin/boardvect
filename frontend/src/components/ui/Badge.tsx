import * as React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'low' | 'medium' | 'high' | 'tag';
}

export default function Badge({ children, variant = 'tag' }: BadgeProps) {
  const styles = {
    low: "bg-solar-flare/20 text-blue-400 border border-blue",
    medium: "bg-solar-flare/20 text-amber-400 border border-amber",
    high: "bg-solar-flare/20 text-red-400 border border-red",
    tag: "bg-solar-flare/20 text-glaucous-light border border-solar-flare/50"
  };

  return (
    <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-medium tracking-wide uppercase ${styles[variant]}`}>
      {children}
    </span>
  );
}
