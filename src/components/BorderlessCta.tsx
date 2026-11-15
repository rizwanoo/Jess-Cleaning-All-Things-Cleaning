import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

interface BorderlessCtaProps {
  label: string;
  href?: string;
  onClick?: () => void;
  external?: boolean;
  tone?: 'dark' | 'light' | 'teal';
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
}

export const BorderlessCta: React.FC<BorderlessCtaProps> = ({
  label,
  href,
  onClick,
  external = false,
  tone = 'dark',
  className = '',
  type = 'button',
  disabled = false,
}) => {
  const toneClass =
    tone === 'light'
      ? 'text-white hover:text-[#C6E9E3]'
      : tone === 'teal'
        ? 'text-[#258B83] hover:text-[#344740]'
        : 'text-[#344740] hover:text-[#258B83]';

  const Icon = external ? ArrowUpRight : ArrowRight;

  if (href) {
    return (
      <a
        href={href}
        onClick={(e) => {
          if (onClick) {
            e.preventDefault();
            onClick();
          }
        }}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={`cta-borderless ${toneClass} ${className}`}
      >
        <span>{label}</span>
        <Icon className="w-4 h-4 cta-arrow shrink-0" aria-hidden="true" />
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`cta-borderless ${toneClass} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
    >
      <span>{label}</span>
      <Icon className="w-4 h-4 cta-arrow shrink-0" aria-hidden="true" />
    </button>
  );
};
