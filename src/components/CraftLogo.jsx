import React from 'react';

export default function CraftLogo({ light = false, size = 'md' }) {
  const heightClass = size === 'sm' ? 'h-4' : size === 'lg' ? 'h-7' : 'h-[19px]';
  const fill = light ? '#FFFFFF' : '#111113';

  return (
    <span className={`inline-flex items-center select-none ${heightClass}`} aria-label="Folio">
      <svg
        viewBox="0 0 106 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-auto"
      >
        {/* Stylized chunky editorial FOLIO wordmark (exact 5-letter balance) */}
        <path
          d="M2 21.2V2.8H17.4V7H7.3V10.6H16.2V14.7H7.3V21.2H2Z"
          fill={fill}
        />
        <path
          d="M29.8 21.6C23.5 21.6 19.2 17.6 19.2 12C19.2 6.4 23.5 2.4 29.8 2.4C36.1 2.4 40.4 6.4 40.4 12C40.4 17.6 36.1 21.6 29.8 21.6ZM29.8 17.6C33 17.6 35 15.3 35 12C35 8.7 33 6.4 29.8 6.4C26.6 6.4 24.6 8.7 24.6 12C24.6 15.3 26.6 17.6 29.8 17.6Z"
          fill={fill}
        />
        <path
          d="M44.2 21.2V2.8H49.5V17H59.2V21.2H44.2Z"
          fill={fill}
        />
        <path
          d="M62.8 21.2V2.8H68.1V21.2H62.8Z"
          fill={fill}
        />
        <path
          d="M82.4 21.6C76.1 21.6 71.8 17.6 71.8 12C71.8 6.4 76.1 2.4 82.4 2.4C88.7 2.4 93 6.4 93 12C93 17.6 88.7 21.6 82.4 21.6ZM82.4 17.6C85.6 17.6 87.6 15.3 87.6 12C87.6 8.7 85.6 6.4 82.4 6.4C79.2 6.4 77.2 8.7 77.2 12C77.2 15.3 79.2 17.6 82.4 17.6Z"
          fill={fill}
        />
        <circle cx="99.5" cy="18.6" r="2.1" fill={fill} opacity="0.22" />
      </svg>
    </span>
  );
}
