import React from 'react';
import { motion } from 'framer-motion';

function AppStoreBadge() {
  return (
    <svg viewBox="0 0 64 64" className="w-[54px] h-[54px] drop-shadow-[0_10px_18px_rgba(0,102,255,0.3)] -rotate-6">
      <defs>
        <linearGradient id="as-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#35AEFF" />
          <stop offset="100%" stopColor="#0066F5" />
        </linearGradient>
        <linearGradient id="as-gloss" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.42" />
          <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="15" fill="url(#as-bg)" />
      <rect x="2.75" y="2.75" width="58.5" height="58.5" rx="14.25" fill="none" stroke="#FFFFFF" strokeOpacity="0.32" strokeWidth="1.5" />
      <rect x="4" y="4" width="56" height="28" rx="12" fill="url(#as-gloss)" />
      {/* Authentic crossed-bars App Store A mark */}
      <g stroke="#FFFFFF" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <line x1="32" y1="16" x2="18.5" y2="41.5" />
        <line x1="32" y1="16" x2="45.5" y2="41.5" />
        <line x1="15.5" y1="36.5" x2="41" y2="36.5" />
      </g>
      <circle cx="48.5" cy="36.5" r="2.7" fill="#FFFFFF" opacity="0.92" />
    </svg>
  );
}

function AppleDesignBadge() {
  return (
    <svg viewBox="0 0 64 64" className="w-[54px] h-[54px] drop-shadow-[0_10px_18px_rgba(15,23,42,0.2)] rotate-3">
      <defs>
        <linearGradient id="ada-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="48%" stopColor="#E4E7EC" />
          <stop offset="100%" stopColor="#B8C0CC" />
        </linearGradient>
        <linearGradient id="ada-apple" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4B5563" />
          <stop offset="100%" stopColor="#1F2937" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="15" fill="url(#ada-bg)" />
      <rect x="2.75" y="2.75" width="58.5" height="58.5" rx="14.25" fill="none" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="1.5" />
      <rect x="5" y="5" width="54" height="54" rx="12.5" fill="none" stroke="#000000" strokeOpacity="0.06" strokeWidth="1" />
      {/* Authentic Apple logo silhouette */}
      <g transform="translate(18.2, 14) scale(0.84)">
        <path
          d="M21.8 18.6c0-4.2 3.4-6.2 3.6-6.3-2-2.9-5-3.3-6.1-3.3-2.6-.3-5.1 1.5-6.4 1.5-1.3 0-3.4-1.5-5.6-1.4-2.8 0-5.4 1.7-6.9 4.2-3 5.2-.8 12.9 2.1 17.1 1.4 2 3.1 4.3 5.3 4.2 2.1-.1 3-1.4 5.5-1.4 2.6 0 3.3 1.4 5.6 1.3 2.3 0 3.8-2.1 5.2-4.1 1.6-2.4 2.3-4.7 2.3-4.8-.1-.1-4.6-1.8-4.6-7.0z"
          fill="url(#ada-apple)"
        />
        <path
          d="M17.5 6.4c1.2-1.4 2-3.4 1.8-5.4-1.7.1-3.8 1.2-5 2.6-1.1 1.3-2 3.3-1.8 5.3 1.9.1 3.8-1 5-2.5z"
          fill="url(#ada-apple)"
        />
      </g>
    </svg>
  );
}

function WebbyBadge() {
  return (
    <svg viewBox="0 0 64 64" className="w-[54px] h-[54px] drop-shadow-[0_10px_18px_rgba(9,9,11,0.34)] -rotate-3">
      <defs>
        <linearGradient id="wb-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3F3F46" />
          <stop offset="45%" stopColor="#18181B" />
          <stop offset="100%" stopColor="#09090B" />
        </linearGradient>
        <linearGradient id="wb-silver" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#D4D4D8" />
          <stop offset="100%" stopColor="#9CA3AF" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="15" fill="url(#wb-bg)" />
      <rect x="2.75" y="2.75" width="58.5" height="58.5" rx="14.25" fill="none" stroke="#FFFFFF" strokeOpacity="0.16" strokeWidth="1.5" />
      {/* Authentic Webby coiled ribbon spring */}
      <g stroke="url(#wb-silver)" strokeWidth="4.6" strokeLinecap="round" fill="none">
        <path d="M19 19 C19 15 45 15 45 19 C45 23 19 23 19 27 C19 31 45 31 45 35 C45 39 19 39 19 43 C19 47 45 47 45 43" opacity="0.92" />
      </g>
      <circle cx="45" cy="19" r="2.2" fill="#FFFFFF" />
    </svg>
  );
}

function GermanDesignBadge() {
  return (
    <svg viewBox="0 0 64 64" className="w-[54px] h-[54px] drop-shadow-[0_10px_18px_rgba(146,108,35,0.34)] rotate-6">
      <defs>
        <linearGradient id="gd-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F3E0B0" />
          <stop offset="48%" stopColor="#C8A253" />
          <stop offset="100%" stopColor="#8C6B28" />
        </linearGradient>
        <linearGradient id="gd-inner" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF8E6" />
          <stop offset="100%" stopColor="#DFC07D" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="15" fill="url(#gd-bg)" />
      <rect x="2.75" y="2.75" width="58.5" height="58.5" rx="14.25" fill="none" stroke="#FFFFFF" strokeOpacity="0.48" strokeWidth="1.5" />
      {/* Sculpted German Design Award ring & ribbon emblem */}
      <circle cx="32" cy="32" r="16.5" fill="none" stroke="url(#gd-inner)" strokeWidth="4.2" />
      <circle cx="32" cy="32" r="9.5" fill="none" stroke="#6B4F18" strokeOpacity="0.45" strokeWidth="1.4" />
      <path d="M32 32 H48.5" stroke="url(#gd-inner)" strokeWidth="4" strokeLinecap="round" />
      <circle cx="32" cy="32" r="3" fill="#FFF8E6" />
    </svg>
  );
}

const awards = [
  {
    title: 'App Store Award',
    subtitle: 'Mac App of the Year',
    icon: <AppStoreBadge />,
  },
  {
    title: 'Apple Design Awards',
    subtitle: 'Finalist',
    icon: <AppleDesignBadge />,
  },
  {
    title: 'Webby',
    subtitle: 'Awarded in seven various categories',
    icon: <WebbyBadge />,
  },
  {
    title: 'German Design Award',
    subtitle: 'Excellent Communications Design Interactive UX',
    icon: <GermanDesignBadge />,
  },
];

export default function Awards() {
  return (
    <section className="bg-white py-12 md:py-16 px-6">
      <div className="max-w-3xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
        {awards.map((award, idx) => (
          <motion.div
            key={award.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: idx * 0.06 }}
            className="flex flex-col items-center group"
          >
            <div className="mb-3.5 transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105">
              {award.icon}
            </div>
            <div className="text-[11.5px] font-bold text-[#111113] leading-tight mb-1">
              {award.title}
            </div>
            <div className="text-[10.5px] text-[#71717a] leading-snug max-w-[150px]">
              {award.subtitle}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
