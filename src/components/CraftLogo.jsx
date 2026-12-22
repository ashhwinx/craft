import React from 'react';

export default function CraftLogo({ light = false, size = 'md' }) {
  const heightClass = size === 'sm' ? 'h-4' : size === 'lg' ? 'h-7' : 'h-[19px]';
  const fill = light ? '#FFFFFF' : '#111113';

  return (
    <span className={`inline-flex items-center select-none ${heightClass}`} aria-label="Craft">
      <svg
        viewBox="0 0 112 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-auto"
      >
        {/* Stylized chunky editorial CRAFT wordmark matching Craft.do */}
        <path
          d="M12.2 21.6C5.6 21.6 1 17.5 1 12C1 6.5 5.6 2.4 12.2 2.4C16.9 2.4 20.6 4.7 21.9 8.2H16.4C15.5 6.9 14 6.2 12.1 6.2C8.7 6.2 6.4 8.6 6.4 12C6.4 15.4 8.7 17.8 12.1 17.8C14.1 17.8 15.6 17 16.5 15.6H22C20.7 19.3 17 21.6 12.2 21.6Z"
          fill={fill}
        />
        <path
          d="M25.5 21.2V2.8H35.6C40.4 2.8 43.3 5.2 43.3 9.1C43.3 12 41.8 14 39.2 14.8L43.8 21.2H37.8L33.9 15.4H30.8V21.2H25.5ZM30.8 11.4H34.9C36.9 11.4 38 10.6 38 9.1C38 7.6 36.9 6.8 34.9 6.8H30.8V11.4Z"
          fill={fill}
        />
        <path
          d="M44.5 21.2L51.8 2.8H57.6L64.9 21.2H59.2L57.9 17.7H51.4L50.1 21.2H44.5ZM52.8 13.7H56.5L54.7 8.4L52.8 13.7Z"
          fill={fill}
        />
        <path
          d="M67.2 21.2V2.8H82.6V7H72.5V10.6H81.4V14.7H72.5V21.2H67.2Z"
          fill={fill}
        />
        <path
          d="M90.7 21.2V7H84.4V2.8H102.4V7H96V21.2H90.7Z"
          fill={fill}
        />
        {/* Decorative tiny corner dot accent inside Craft lettermark */}
        <circle cx="107" cy="18.6" r="2.1" fill={fill} opacity="0.2" />
      </svg>
    </span>
  );
}

