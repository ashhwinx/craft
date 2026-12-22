import React from 'react';
import { motion } from 'framer-motion';
import {
  Home,
  CheckSquare,
  Calendar,
  Sparkles,
  LayoutTemplate,
  Search,
  Plus,
  MoreHorizontal,
  Folder,
  Star,
  Inbox,
} from 'lucide-react';

const docCards = [
  {
    title: 'Bookings',
    bg: 'bg-[#e7f1fd]',
    accent: 'text-[#2563eb]',
    lines: ['Hotel Marais · 12 Oct', 'Train Paris → Lyon', 'Museum Pass'],
  },
  {
    title: 'Sourdough Starter',
    bg: 'bg-[#fff3dc]',
    accent: 'text-[#b45309]',
    lines: ['100g rye flour', '100g warm water', 'Feed every 24h'],
  },
  {
    title: 'Wishlist',
    bg: 'bg-[#fdeaf0]',
    accent: 'text-[#be185d]',
    lines: ['Analog camera strap', 'Linen notebook', 'Ceramic mug set'],
  },
  {
    title: 'Lisbon Trip',
    bg: 'bg-[#e6f7ed]',
    accent: 'text-[#15803d]',
    lines: ['Alfama walking route', 'Pastéis de Belém', 'Tram 28 morning'],
  },
  {
    title: 'Reading List',
    bg: 'bg-[#f1ebfd]',
    accent: 'text-[#6d28d9]',
    lines: ['The Design of Everyday', 'Thinking in Systems', 'Atomic Habits'],
  },
  {
    title: 'Meeting Notes',
    bg: 'bg-[#f3f4f6]',
    accent: 'text-[#374151]',
    lines: ['Q4 roadmap review', 'Launch checklist', 'Design QA notes'],
  },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative w-full overflow-hidden bg-gradient-to-b from-[#a7d4f6] via-[#c7e4fb] to-[#e9f4fc] pt-28 md:pt-32"
    >
      {/* Generated Painterly Cloud & Torn-Paper Collage Background */}
      <img
        src="/images/hero-collage.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-bottom opacity-95"
      />
      {/* Subtle bottom fade into crisp white page canvas */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white via-white/70 to-transparent z-20" />

      {/* Decorative Torn-Paper Layering on sides for extra depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute -left-8 bottom-0 w-64 h-44 bg-[#eff7fe] rounded-tr-[64px] -rotate-6 opacity-80 z-10 shadow-sm"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute -right-10 bottom-6 w-72 h-40 bg-[#fde88e] rounded-tl-[52px] rotate-6 opacity-90 z-10 shadow-sm"
      />

      {/* Centered Hero Copy */}
      <div className="relative z-20 max-w-4xl mx-auto px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="font-editorial text-[42px] sm:text-[58px] md:text-[70px] leading-[1.03] tracking-[-0.025em] font-medium text-[#111113] mb-7"
        >
          Your space for notes,
          <br />
          tasks, and big ideas
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <a
            href="#cta"
            className="inline-flex items-center justify-center rounded-full bg-white/95 hover:bg-white text-[#111113] text-[13.5px] font-semibold px-6 py-2.5 border border-black/10 shadow-[0_6px_18px_-6px_rgba(17,17,19,0.16)] transition-all hover:-translate-y-0.5"
          >
            Try Craft Free
          </a>
        </motion.div>
      </div>

      {/* Overlapping Craft macOS App Window Mockup */}
      <motion.div
        initial={{ opacity: 0, y: 34 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 max-w-[900px] mx-auto px-4 sm:px-6 mt-12 md:mt-14"
      >
        <div className="rounded-t-[20px] bg-white/95 backdrop-blur-xl border border-black/10 border-b-0 shadow-[0_-4px_45px_-12px_rgba(17,17,19,0.18)] overflow-hidden">
          {/* macOS Window Chrome */}
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-black/[0.06] bg-[#fafafa]/90">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
            </div>
            <div className="hidden sm:flex items-center gap-2 text-[11px] text-[#71717a] bg-black/[0.04] rounded-md px-3 py-1">
              <Search size={12} />
              <span>Search docs, tasks, and notes...</span>
            </div>
            <div className="flex items-center gap-2 text-[#71717a]">
              <Plus size={14} />
              <MoreHorizontal size={14} />
            </div>
          </div>

          {/* App Body */}
          <div className="grid grid-cols-1 md:grid-cols-[195px_1fr] min-h-[265px] sm:min-h-[300px]">
            {/* Sidebar */}
            <aside className="hidden md:flex flex-col gap-1 p-3.5 bg-[#f7f7f9] border-r border-black/[0.06] text-[12px] text-[#52525b]">
              <div className="flex items-center gap-2 px-2 py-1.5 rounded-lg bg-white shadow-xs text-[#111113] font-semibold">
                <Home size={13} />
                <span>All Docs</span>
              </div>
              <div className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-black/[0.03]">
                <CheckSquare size={13} />
                <span>Tasks</span>
              </div>
              <div className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-black/[0.03]">
                <Calendar size={13} />
                <span>Calendar</span>
              </div>
              <div className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-black/[0.03]">
                <Sparkles size={13} />
                <span>Imagine</span>
              </div>
              <div className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-black/[0.03]">
                <LayoutTemplate size={13} />
                <span>Templates</span>
              </div>

              <div className="mt-4 px-2 text-[10px] font-semibold uppercase tracking-wider text-[#9ca3af]">
                My Space
              </div>
              <div className="flex items-center gap-2 px-2 py-1 rounded-lg">
                <Star size={12} className="text-amber-500" />
                <span>Favorites</span>
              </div>
              <div className="flex items-center gap-2 px-2 py-1 rounded-lg">
                <Inbox size={12} />
                <span>Unsorted</span>
              </div>
              <div className="flex items-center gap-2 px-2 py-1 rounded-lg">
                <Folder size={12} />
                <span>Personal Projects</span>
              </div>
            </aside>

            {/* Docs Grid */}
            <div className="p-5 sm:p-6 bg-white">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-[17px] font-semibold text-[#111113] tracking-tight">All Docs</h2>
                <span className="text-[11px] font-medium text-[#71717a] bg-[#f4f4f5] px-2.5 py-1 rounded-full">
                  6 recent notes
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                {docCards.map((doc) => (
                  <div
                    key={doc.title}
                    className={`rounded-xl p-3.5 ${doc.bg} border border-black/[0.04] hover:-translate-y-0.5 transition-transform`}
                  >
                    <div className={`text-[12px] font-semibold mb-2 ${doc.accent}`}>
                      {doc.title}
                    </div>
                    <div className="space-y-1.5">
                      {doc.lines.map((line) => (
                        <div key={line} className="flex items-center gap-1.5 text-[10.5px] text-[#3f3f46]">
                          <span className="w-1 h-1 rounded-full bg-current opacity-40 shrink-0" />
                          <span className="truncate">{line}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
