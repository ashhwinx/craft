import React from 'react';
import { motion } from 'framer-motion';
import { Folder, Tag, Home, CheckSquare, Calendar, Plus, Sparkles, ChevronDown } from 'lucide-react';

function SpacesScene() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <img
        src="/images/bg-spaces.jpg"
        alt=""
        className="w-full h-full object-cover scale-125"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#9bbcf9]/55 via-transparent to-[#7097ec]/45 mix-blend-multiply" />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#adc9fa]/70 to-transparent" />
    </div>
  );
}

function FoldersScene() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <img
        src="/images/bg-folders.jpg"
        alt=""
        className="w-full h-full object-cover scale-115"
      />
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#c7e5f7]/60 to-transparent" />
    </div>
  );
}

function CollectionsScene() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Tranquil mint & sage meadow wash */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#a6dec0] via-[#c7edd5] to-[#92cfa8]" />
      {/* Sunlit cream haze */}
      <div className="absolute -top-6 right-0 w-52 h-36 rounded-full bg-[#fefce8]/55 blur-xl" />
      <div className="absolute bottom-24 -left-8 w-48 h-28 rounded-full bg-white/38 blur-lg" />
      {/* Soft rolling sage paper hills */}
      <svg viewBox="0 0 360 180" preserveAspectRatio="none" className="absolute bottom-0 inset-x-0 w-full h-44 opacity-65">
        <path d="M0 88 C75 118, 155 58, 235 92 C295 118, 335 80, 360 74 L360 180 L0 180 Z" fill="#82c99d" />
        <path d="M0 124 C85 96, 175 138, 265 106 C315 88, 340 108, 360 102 L360 180 L0 180 Z" fill="#6bb988" />
      </svg>
    </div>
  );
}

export default function OrganizeSection() {
  return (
    <section id="organize" className="relative bg-white py-20 md:py-24 px-4 sm:px-6 overflow-x-clip cloud-wash">
      <div className="max-w-[1040px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-xl mx-auto mb-12"
        >
          <span className="inline-block text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#71717a] mb-3">
            Organize
          </span>
          <h2 className="font-editorial text-[36px] sm:text-[46px] leading-[1.08] tracking-[-0.025em] text-[#111113] mb-4">
            Structure That Adapts
            <br />
            to Your Thinking
          </h2>
          <p className="text-[13px] sm:text-[14px] text-[#52525b] leading-relaxed">
            Choose any approach that fits your mind: organize with spaces, folders and tags, or build rich databases with Collections.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Card 1: Spaces */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="relative rounded-[26px] p-6 pb-0 flex flex-col justify-between overflow-hidden min-h-[365px] card-soft-shadow group"
          >
            <SpacesScene />

            <div className="relative z-10 text-center mb-6 pt-1">
              <h3 className="font-editorial text-[27px] text-[#0f172a] mb-1.5 drop-shadow-[0_1px_0_rgba(255,255,255,0.4)]">
                Spaces
              </h3>
              <p className="text-[11.5px] text-[#1e293b]/80 leading-snug max-w-[205px] mx-auto">
                Create separate workspaces for work and personal projects
              </p>
            </div>

            <div className="relative z-10 flex items-end justify-center pt-2">
              {/* Secondary peeking switcher behind */}
              <div className="hidden sm:block absolute left-1 bottom-8 w-[64%] rounded-xl bg-white/85 backdrop-blur-md border border-white/70 p-2.5 shadow-md -rotate-6 text-[10px] text-[#475569]">
                <div className="flex items-center gap-1.5 font-semibold text-[#1e293b]">
                  <span className="w-4 h-4 rounded bg-[#111827] text-white flex items-center justify-center text-[8px]">W</span>
                  Work Studio
                </div>
              </div>

              <div className="relative w-full bg-white rounded-t-2xl border border-black/[0.06] border-b-0 p-4 shadow-[0_12px_30px_-10px_rgba(30,58,138,0.28)] transform -rotate-1 group-hover:rotate-0 group-hover:-translate-y-1 transition-all duration-500">
                <div className="flex items-center justify-between mb-3 pb-2 border-b border-black/[0.05]">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-lg bg-[#2563eb] text-white flex items-center justify-center text-[11px] font-bold">
                      P
                    </span>
                    <span className="text-[12px] font-semibold text-[#111113]">Personal Space</span>
                  </div>
                  <ChevronDown size={13} className="text-[#94a3b8]" />
                </div>
                <div className="space-y-1.5 text-[11px] text-[#52525b]">
                  <div className="flex items-center gap-2 bg-[#f1f5f9] px-2.5 py-1.5 rounded-lg text-[#111113] font-semibold">
                    <Home size={12} /> Home
                  </div>
                  <div className="flex items-center gap-2 px-2.5 py-1">
                    <CheckSquare size={12} /> Tasks
                  </div>
                  <div className="flex items-center gap-2 px-2.5 py-1">
                    <Calendar size={12} /> Calendar
                  </div>
                  <div className="mt-2 pt-2 border-t border-black/[0.05] flex items-center gap-2 text-[11px] font-semibold text-[#2563eb] px-2.5">
                    <Plus size={12} /> Add Work Space
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Folders & Tags */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="relative rounded-[26px] p-6 pb-0 flex flex-col justify-between overflow-hidden min-h-[365px] card-soft-shadow group"
          >
            <FoldersScene />

            <div className="relative z-10 text-center mb-6 pt-1">
              <h3 className="font-editorial text-[27px] text-[#0f172a] mb-1.5 drop-shadow-[0_1px_0_rgba(255,255,255,0.45)]">
                Folders &amp; Tags
              </h3>
              <p className="text-[11.5px] text-[#1e293b]/80 leading-snug max-w-[190px] mx-auto">
                Classic organization that grows with you
              </p>
            </div>

            <div className="relative z-10 bg-white rounded-t-2xl border border-black/[0.06] border-b-0 p-4 shadow-[0_12px_30px_-10px_rgba(3,105,161,0.28)] transform rotate-1 group-hover:rotate-0 group-hover:-translate-y-1 transition-all duration-500">
              <div className="text-[10px] font-bold text-[#64748b] uppercase tracking-wider mb-2.5">
                Folders
              </div>
              <div className="space-y-2 text-[11.5px] text-[#27272a] mb-3.5">
                <div className="flex items-center justify-between font-medium">
                  <span className="flex items-center gap-2"><Folder size={13} className="text-[#0284c7]" /> Ideas &amp; Drafts</span>
                  <span className="text-[10px] text-[#94a3b8]">14</span>
                </div>
                <div className="flex items-center justify-between font-medium">
                  <span className="flex items-center gap-2"><Folder size={13} className="text-[#f59e0b]" /> Client Projects</span>
                  <span className="text-[10px] text-[#94a3b8]">9</span>
                </div>
                <div className="flex items-center justify-between font-medium">
                  <span className="flex items-center gap-2"><Folder size={13} className="text-[#10b981]" /> Archive 2026</span>
                  <span className="text-[10px] text-[#94a3b8]">32</span>
                </div>
              </div>
              <div className="text-[10px] font-bold text-[#64748b] uppercase tracking-wider mb-2">
                Tags
              </div>
              <div className="flex flex-wrap gap-1.5">
                <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-[#e0f2fe] text-[#0369a1] font-semibold">
                  <Tag size={9} /> design
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-[#fef3c7] text-[#b45309] font-semibold">
                  <Tag size={9} /> travel
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-[#dcfce7] text-[#15803d] font-semibold">
                  <Tag size={9} /> urgent
                </span>
              </div>
            </div>
          </motion.div>

          {/* Card 3: Collections */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="relative rounded-[26px] p-6 pb-0 flex flex-col justify-between overflow-hidden min-h-[365px] card-soft-shadow group"
          >
            <CollectionsScene />

            <div className="relative z-10 text-center mb-6 pt-1">
              <h3 className="font-editorial text-[27px] text-[#0f172a] mb-1.5 drop-shadow-[0_1px_0_rgba(255,255,255,0.45)]">
                Collections
              </h3>
              <p className="text-[11.5px] text-[#1e293b]/80 leading-snug max-w-[190px] mx-auto">
                For structured tracking and rich data
              </p>
            </div>

            <div className="relative z-10 bg-white rounded-t-2xl border border-black/[0.06] border-b-0 p-3.5 shadow-[0_12px_30px_-10px_rgba(21,128,61,0.28)] transform -rotate-1 group-hover:rotate-0 group-hover:-translate-y-1 transition-all duration-500">
              <div className="flex items-center justify-between mb-2.5 px-1">
                <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#111113]">
                  <Sparkles size={12} className="text-[#16a34a]" />
                  Reading Tracker
                </span>
                <span className="text-[9.5px] px-2 py-0.5 rounded-full bg-[#dcfce7] text-[#166534] font-semibold">
                  Table
                </span>
              </div>
              <div className="border border-black/[0.06] rounded-lg overflow-hidden text-[10px]">
                <div className="grid grid-cols-[1.35fr_0.85fr] bg-[#f8fafc] font-semibold text-[#64748b] px-2.5 py-1.5 border-b border-black/[0.05]">
                  <span>Title</span>
                  <span>Status</span>
                </div>
                {[
                  ['Grid Systems', 'Finished', 'bg-[#dcfce7] text-[#166534]'],
                  ['User Friendly', 'Reading', 'bg-[#dbeafe] text-[#1e40af]'],
                  ['Make Time', 'Queued', 'bg-[#fef3c7] text-[#92400e]'],
                  ['Shaping Things', 'Queued', 'bg-[#f4f4f5] text-[#52525b]'],
                ].map(([t, s, cls]) => (
                  <div
                    key={t}
                    className="grid grid-cols-[1.35fr_0.85fr] items-center px-2.5 py-1.5 border-b border-black/[0.04] last:border-b-0"
                  >
                    <span className="font-medium text-[#18181b] truncate">{t}</span>
                    <span className={`justify-self-start text-[9px] font-semibold px-1.5 py-0.5 rounded ${cls}`}>
                      {s}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
