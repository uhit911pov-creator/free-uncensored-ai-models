import React from 'react';

export const FilterlessLogoIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 40 40" aria-hidden="true" className={className}>
    <rect x="2" y="2" width="36" height="36" rx="10" fill="#dc2626" stroke="#09090b" strokeWidth="2.5" />
    <path d="M10 12h20l-7.5 9.5v7l-5 2.5v-9.5z" fill="#09090b" stroke="#f4f4f5" strokeWidth="2" strokeLinejoin="round" />
    <path d="M8.5 31.5 31.5 8.5" stroke="#f4f4f5" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

export const XSocialIcon: React.FC<{ className?: string }> = ({ className = 'xg' }) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="currentColor"
      d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.2-8.3L2 3h6.4l4.4 5.8L17.8 3Zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5Z"
    />
  </svg>
);

export const MoonIcon: React.FC = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
    <path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a6.6 6.6 0 0 0 9.8 9.8Z" />
  </svg>
);

export const SearchIcon: React.FC = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.6-3.6" />
  </svg>
);
