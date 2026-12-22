import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, BookOpen, Bell, Plus, Check } from 'lucide-react';

export default function PlanSection() {
  return (
    <section id="plan" className="bg-white py-12 md:py-18 px-4 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-[1040px] mx-auto rounded-[28px] texture-plan p-6 sm:p-10 md:p-14 card-soft-shadow relative overflow-hidden"
      >
        <div className="grid grid-cols-1 lg:grid-cols-[0.82fr_1.18fr] gap-10 lg:gap-12 items-center">
          {/* Left Copy */}
          <div className="text-[#111113] max-w-sm">
            <span className="inline-block text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#78350f]/75 mb-3">
              Plan
            </span>

            <h3 className="font-editorial text-[36px] sm:text-[44px] leading-[1.06] tracking-[-0.025em] font-medium mb-4">
              Planning that doesn&apos;t feel like work
            </h3>

            <p className="text-[13.5px] leading-[1.6] text-[#3f3f46] mb-7">
              Keep your ideas and tasks together where they belong. Folio embeds tasks directly in your documents, keeping your best thinking connected to what needs to get done.
            </p>

            <a
              href="#cta"
              className="inline-flex items-center justify-center rounded-full bg-white hover:bg-[#fffef8] text-[#111113] text-[12.5px] font-semibold px-5 py-2.5 shadow-sm border border-black/[0.06] transition-transform hover:-translate-y-0.5"
            >
              Learn more
            </a>
          </div>

          {/* Right 2x2 Floating Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Calendar */}
            <div className="bg-white/95 rounded-2xl p-4 sm:p-5 border border-black/[0.06] shadow-[0_14px_30px_-14px_rgba(120,53,15,0.22)]">
              <div className="flex items-center gap-2 text-[12px] font-semibold text-[#111113] mb-4">
                <Calendar size={15} strokeWidth={1.8} />
                <span>Calendar</span>
              </div>
              <div className="rounded-xl bg-[#dcebff] p-4 flex flex-col justify-between min-h-[104px]">
                <span className="text-[11px] font-semibold text-[#1e40af]">22 Sep</span>
                <div>
                  <div className="text-[20px] font-bold text-[#1e3a8a] leading-tight">Today</div>
                  <div className="text-[11px] text-[#3b82f6] font-medium">Monday</div>
                </div>
              </div>
            </div>

            {/* Tasks */}
            <div className="bg-white/95 rounded-2xl p-4 sm:p-5 border border-black/[0.06] shadow-[0_14px_30px_-14px_rgba(120,53,15,0.22)]">
              <div className="flex items-center gap-2 text-[12px] font-semibold text-[#111113] mb-4">
                <CheckCircle2 size={15} strokeWidth={1.8} />
                <span>Tasks</span>
              </div>
              <div className="space-y-2.5 text-[11.5px]">
                <div className="text-[10px] font-semibold text-[#94a3b8] uppercase tracking-wider">Reminders</div>
                <div className="flex items-center gap-2">
                  <span className="w-3.5 h-3.5 rounded-[4px] border border-black/20 flex items-center justify-center shrink-0" />
                  <span className="text-[#1f2937] font-medium truncate">Post tickets</span>
                  <span className="ml-auto text-[9.5px] px-1.5 py-0.5 rounded bg-[#fee2e2] text-[#b91c1c] font-semibold">
                    Due
                  </span>
                  <span className="text-[9.5px] px-1.5 py-0.5 rounded bg-[#dbeafe] text-[#1d4ed8] font-semibold">
                    Thu
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3.5 h-3.5 rounded-[4px] bg-[#2563eb] text-white flex items-center justify-center shrink-0">
                    <Check size={9} strokeWidth={3} />
                  </span>
                  <span className="text-[#64748b] line-through truncate">Set vacation auto-reply</span>
                </div>
                <button
                  type="button"
                  className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#2563eb] bg-[#eff6ff] hover:bg-[#dbeafe] px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
                >
                  <Plus size={12} /> Add Task
                </button>
              </div>
            </div>

            {/* Journal */}
            <div className="bg-white/95 rounded-2xl p-4 sm:p-5 border border-black/[0.06] shadow-[0_14px_30px_-14px_rgba(120,53,15,0.22)]">
              <div className="flex items-center gap-2 text-[12px] font-semibold text-[#111113] mb-3.5">
                <BookOpen size={15} strokeWidth={1.8} />
                <span>Journal</span>
              </div>
              <div className="rounded-xl bg-[#fafafa] border border-black/[0.05] p-3.5">
                <div className="text-[14px] font-semibold text-[#111113] mb-1">Today</div>
                <div className="text-[10px] text-[#71717a] mb-2">10:00 AM · Focus with team</div>
                <p className="text-[10.5px] leading-relaxed text-[#52525b]">
                  This new week begins. We down-scope design polish, add final illustrations, and ship the new landing page.
                </p>
              </div>
            </div>

            {/* Reminders */}
            <div className="bg-white/95 rounded-2xl p-4 sm:p-5 border border-black/[0.06] shadow-[0_14px_30px_-14px_rgba(120,53,15,0.22)]">
              <div className="flex items-center gap-2 text-[12px] font-semibold text-[#111113] mb-4">
                <Bell size={15} strokeWidth={1.8} />
                <span>Reminders</span>
              </div>
              <div className="space-y-3 text-[11.5px]">
                <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-[#f8fafc] border border-black/[0.04]">
                  <span className="font-mono text-[10px] font-semibold text-[#64748b] pt-0.5">14:00</span>
                  <div>
                    <div className="font-semibold text-[#111113]">Zoom with Lena: Next trip</div>
                    <div className="text-[10px] text-[#71717a]">Link inside</div>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-[#f8fafc] border border-black/[0.04]">
                  <span className="font-mono text-[10px] font-semibold text-[#64748b] pt-0.5">16:00</span>
                  <div>
                    <div className="font-semibold text-[#111113]">Share this Folio page</div>
                    <div className="text-[10px] text-[#71717a]">Design team workspace</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

