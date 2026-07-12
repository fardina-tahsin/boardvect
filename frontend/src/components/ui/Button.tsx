import * as React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'vector';
}

export default function Button({ variant = 'primary', className = '', ...props }: ButtonProps) {
  const baseStyle = "px-4 py-2 text-xs font-semibold rounded-lg tracking-wide transition-all active:scale-[0.98] outline-none disabled:opacity-40 disabled:pointer-events-none";
  const variants = {
    primary: "bg-sapphire-deep text-solar-flare hover:bg-solar-flare/25 border border-solar-flare/50 cursor-pointer",
    secondary: "bg-red-400 text-sapphire-deep hover:bg-red-300 border border-solar-flare/50 cursor-pointer",
    danger: "bg-red-950/40 text-red-400 hover:bg-red-900/40 border border-red-900/50",
    vector: "bg-sapphire-deep text-solar-flare hover:bg-dark-sapphire/90 border border-sapphire-deep/50 cursor-pointer"
  };

  return <button className={`${baseStyle} ${variants[variant]} ${className}`} {...props} />;
}
