import React from 'react';
import { OFFICIAL_MEDIA } from '../data/businessData';

interface BrandMarkProps {
  className?: string;
  height?: number;
  light?: boolean;
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  className = '',
  height = 60,
  light = false,
}) => {
  const src = light ? OFFICIAL_MEDIA.officialLogoWhite : OFFICIAL_MEDIA.officialLogoInk;

  return (
    <span className={`inline-flex items-center whitespace-nowrap shrink-0 ${className}`}>
      <img
        src={src}
        alt="Jess Cleaning"
        style={{ height: `${height}px`, width: 'auto' }}
        className="object-contain select-none transition-opacity duration-200"
      />
    </span>
  );
};
