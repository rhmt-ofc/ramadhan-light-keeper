// Custom SVG icons for Ramadhan Lantern — NO icon libraries
import React from "react";

interface IconProps {
  className?: string;
  size?: number;
}

export const LanternIcon: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className}>
    <path d="M24 4L22 8H26L24 4Z" fill="currentColor" opacity="0.7"/>
    <rect x="22" y="8" width="4" height="3" rx="1" fill="currentColor" opacity="0.5"/>
    <path d="M16 14C16 11 20 11 24 11C28 11 32 11 32 14V32C32 36 28 40 24 40C20 40 16 36 16 32V14Z" fill="hsl(43, 72%, 52%)" opacity="0.3"/>
    <path d="M18 14C18 12.5 20.5 12 24 12C27.5 12 30 12.5 30 14V32C30 35 27.5 38 24 38C20.5 38 18 35 18 32V14Z" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <path d="M24 12V38" stroke="currentColor" strokeWidth="0.5" opacity="0.3"/>
    <path d="M18 20H30" stroke="currentColor" strokeWidth="0.5" opacity="0.3"/>
    <path d="M18 28H30" stroke="currentColor" strokeWidth="0.5" opacity="0.3"/>
    <circle cx="24" cy="24" r="3" fill="hsl(43, 72%, 52%)" opacity="0.6"/>
    <path d="M24 20C24 20 22 22 22 24C22 26 24 28 24 28C24 28 26 26 26 24C26 22 24 20 24 20Z" fill="hsl(30, 90%, 55%)" opacity="0.5"/>
  </svg>
);

export const CrescentIcon: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className}>
    <path d="M32 8C22 8 14 16 14 26C14 36 22 44 32 44C24 42 18 34 18 26C18 18 24 10 32 8Z" fill="currentColor"/>
    <circle cx="34" cy="12" r="2" fill="currentColor" opacity="0.6"/>
  </svg>
);

export const HomeIcon: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M3 12L12 3L21 12"/>
    <path d="M5 10V20H9V14H15V20H19V10"/>
  </svg>
);

export const HistoryIcon: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="9"/>
    <path d="M12 7V12L15 15"/>
  </svg>
);

export const ToolsIcon: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94L6.73 20.15a2.1 2.1 0 01-3-3l6.68-6.68a6 6 0 017.94-7.94L14.7 6.3z"/>
  </svg>
);

export const UserIcon: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="8" r="4"/>
    <path d="M6 20C6 16.7 8.7 14 12 14C15.3 14 18 16.7 18 20"/>
  </svg>
);

export const PlusIcon: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className={className}>
    <path d="M12 5V19"/>
    <path d="M5 12H19"/>
  </svg>
);

export const MenuIcon: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={className}>
    <path d="M4 6H20"/>
    <path d="M4 12H16"/>
    <path d="M4 18H20"/>
  </svg>
);

export const CloseIcon: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={className}>
    <path d="M18 6L6 18"/>
    <path d="M6 6L18 18"/>
  </svg>
);

export const CheckIcon: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M5 13L9 17L19 7"/>
  </svg>
);

export const MoonIcon: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M21 12.79A9 9 0 1111.21 3a7 7 0 009.79 9.79z"/>
  </svg>
);

export const SunIcon: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="4"/>
    <path d="M12 2V4M12 20V22M4.93 4.93L6.34 6.34M17.66 17.66L19.07 19.07M2 12H4M20 12H22M4.93 19.07L6.34 17.66M17.66 6.34L19.07 4.93"/>
  </svg>
);

export const ChevronDownIcon: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M6 9L12 15L18 9"/>
  </svg>
);

export const ChevronUpIcon: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M18 15L12 9L6 15"/>
  </svg>
);

export const DownloadIcon: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 5V15M12 15L8 11M12 15L16 11"/>
    <path d="M5 19H19"/>
  </svg>
);

export const UploadIcon: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 19V9M12 9L8 13M12 9L16 13"/>
    <path d="M5 5H19"/>
  </svg>
);

export const TrashIcon: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M3 6H21"/>
    <path d="M8 6V4C8 3 9 2 10 2H14C15 2 16 3 16 4V6"/>
    <path d="M5 6V20C5 21 6 22 7 22H17C18 22 19 21 19 20V6"/>
  </svg>
);

export const InfoIcon: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="10"/>
    <path d="M12 16V12"/>
    <circle cx="12" cy="8" r="0.5" fill="currentColor"/>
  </svg>
);

export const FilterIcon: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M3 6H21"/>
    <path d="M6 12H18"/>
    <path d="M9 18H15"/>
  </svg>
);

export const BookIcon: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M4 4.5C4 3.67 4.67 3 5.5 3H9.5C10.33 3 11 3.67 11 4.5V21L7.5 18L4 21V4.5Z"/>
    <path d="M13 4.5C13 3.67 13.67 3 14.5 3H18.5C19.33 3 20 3.67 20 4.5V21L16.5 18L13 21V4.5Z"/>
  </svg>
);

export const StarIcon: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 2L14.09 8.26L21 9.27L16 14.14L17.18 21.02L12 17.77L6.82 21.02L8 14.14L3 9.27L9.91 8.26L12 2Z"/>
  </svg>
);

export const WhatsAppIcon: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 2C6.48 2 2 6.48 2 12C2 14.17 2.7 16.17 3.9 17.8L2.5 22L6.8 20.6C8.4 21.6 10.1 22.1 12 22.1C17.52 22.1 22 17.62 22 12.1C22 6.58 17.52 2 12 2ZM16.5 15.5C16.3 16 15.3 16.5 14.7 16.5C14.1 16.5 13 16.2 11.5 15.3C9.7 14.2 8.5 12.5 8.3 12.2C8.1 11.9 7 10.5 7 9C7 7.5 7.8 6.9 8.1 6.5C8.4 6.1 8.7 6.1 8.9 6.1C9.1 6.1 9.3 6.1 9.5 6.1C9.7 6.1 10 6 10.3 6.7C10.6 7.4 11.1 8.8 11.2 9C11.3 9.2 11.3 9.4 11.1 9.6C10.9 9.8 10.8 10 10.6 10.2C10.4 10.4 10.2 10.6 10.4 10.9C10.6 11.2 11.3 12.3 12.4 13.2C13.8 14.3 14.9 14.7 15.2 14.8C15.5 14.9 15.7 14.9 15.9 14.6C16.1 14.3 16.6 13.7 16.8 13.4C17 13.1 17.2 13.2 17.5 13.3C17.8 13.4 19.1 14 19.4 14.2C19.7 14.4 19.9 14.4 19.9 14.6C20 14.8 20 15.5 16.5 15.5Z"/>
  </svg>
);

// Decorative SVGs
export const IslamicPattern: React.FC<IconProps> = ({ className }) => (
  <svg className={className} viewBox="0 0 200 200" fill="none" opacity="0.04">
    <pattern id="islamic" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M20 0L40 20L20 40L0 20Z" stroke="currentColor" strokeWidth="0.5" fill="none"/>
      <circle cx="20" cy="20" r="8" stroke="currentColor" strokeWidth="0.3" fill="none"/>
      <path d="M20 12L28 20L20 28L12 20Z" stroke="currentColor" strokeWidth="0.3" fill="none"/>
    </pattern>
    <rect width="200" height="200" fill="url(#islamic)"/>
  </svg>
);

export const CrescentWatermark: React.FC<IconProps> = ({ className }) => (
  <svg className={className} viewBox="0 0 200 200" fill="currentColor" opacity="0.03">
    <path d="M140 30C95 30 60 65 60 110C60 155 95 190 140 190C110 180 90 150 90 110C90 70 110 40 140 30Z"/>
    <circle cx="145" cy="45" r="8"/>
  </svg>
);
