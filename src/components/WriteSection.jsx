import React from 'react';
import { motion } from 'framer-motion';
import {
  LayoutTemplate,
  PenTool,
  Sparkles,
  Share2,
  Check,
  Search,
  ChevronLeft,
  ChevronRight,
  Plus,
  Wand2,
} from 'lucide-react';

const features = [
  { label: 'Templates', icon: LayoutTemplate },
  { label: 'Whiteboards', icon: PenTool },
  { label: 'Write with AI', icon: Sparkles },
  { label: 'Publish & Share', icon: Share2 },
];

const ingredients = [
  '500g Bread Flour',
  '350g Lukewarm Water',
  '100g Active Sourdough Starter',
  '10g Sea Salt',
];

export default function WriteSection() {
  return (
    <section id="write" className="bg-white py-14 md:py-20 px-4 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-[1040px] mx-auto rounded-[30px] texture-write p-6 sm:p-10 md:p-12 card-soft-shadow overflow-hidden relative"
      >
        <div className="grid grid-cols-1 lg:grid-cols-[1.12fr_0.88fr] gap-10 lg:gap-12 items-center">
          {/* Left: High-craft overlapping Craft document mockups */}
          <div className="relative min-h-[390px] sm:min-h-[430px] flex items-center justify-center">
            {/* Back macOS Craft List Window */}
            <div className="absolute top-1 left-0 w-[86%] sm:w-[84%] bg-white rounded-[18px] border border-black/[0.08] shadow-[0_22px_50px_-18px_rgba(30,58,138,0.34)] overflow-hidden">
              {/* Thin macOS Window Chrome */}
              <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-black/[0.05] bg-[#fafafa]">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                </div>
                <div className="flex items-center gap-2 text-[#9ca3af]">
                  <ChevronLeft size={12} />
                  <ChevronRight size={12} />
                </div>
                <div className="flex items-center gap-2 text-[10px] text-[#71717a] bg-black/[0.04] rounded-md px-2.5 py-0.5">
                  <Search size={10} />
                  <span>Search</span>
                </div>
              </div>

              {/* Document rows matching the reference screenshot */}
              <div className="p-4 sm:p-5 space-y-2.5">
                <div className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg bg-[#f4f7ff] border border-[#dbe7ff]">
                  <span className="w-4 h-4 rounded-[5px] bg-[#2563eb] text-white flex items-center justify-center shrink-0">
                    <Check size={10} strokeWidth={3} />
                  </span>
                  <span className="text-[12px] font-semibold text-[#111827] truncate">
                    Perfect Bread Recipe
                  </span>
                  <span className="ml-auto text-[10px] font-medium px-2 py-0.5 rounded-full bg-white text-[#475569] border border-black/[0.06]">
                    Cooking
                  </span>
                </div>

                <div className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg">
                  <span className="w-4 h-4 rounded-[5px] border border-black/20 shrink-0" />
                  <span className="text-[12px] font-medium text-[#374151]">Read Ulysses</span>
                  <span className="ml-auto text-[10px] text-[#9ca3af]">Books</span>
                </div>

                <div className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg">
                  <span className="w-4 h-4 rounded-[5px] border border-black/20 shrink-0" />
                  <span className="text-[12px] font-medium text-[#374151]">Book Tickets to Barcelona</span>
                  <span className="ml-auto text-[10px] text-[#9ca3af]">Travel</span>
                </div>

                <div className="pt-2 border-t border-black/[0.05] space-y-2">
                  <div className="h-2.5 w-4/5 rounded-full bg-[#f1f5f9]" />
                  <div className="h-2.5 w-3/5 rounded-full bg-[#f1f5f9]" />
                </div>
              </div>
            </div>

            {/* Floating white pill badge between cards */}
            <div className="absolute top-[118px] left-[42%] sm:left-[40%] z-30 inline-flex items-center gap-1.5 bg-white rounded-full px-3.5 py-1.5 border border-black/[0.08] shadow-[0_8px_24px_-6px_rgba(17,17,19,0.18)] text-[11px] font-semibold text-[#1f2937] whitespace-nowrap">
              <Wand2 size={12} className="text-[#4f46e5]" />
              <span>My Sourdough Bread</span>
            </div>

            {/* Front Warm Cream Sourdough Editor Card */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3 }}
              className="relative z-20 mt-28 sm:mt-32 ml-5 sm:ml-8 w-[84%] sm:w-[80%] bg-[#fff8ee] rounded-[20px] border border-[#e7d6be] shadow-[0_28px_56px_-18px_rgba(30,58,138,0.38),0_2px_6px_rgba(120,53,15,0.08)] p-5 sm:p-6"
            >
              {/* Subtle card header chrome */}
              <div className="flex items-center justify-between mb-3.5">
                <div className="inline-flex items-center gap-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#9a7b52] bg-[#f5e9d6] px-2 py-0.5 rounded-md">
                    Recipe
                  </span>
                </div>
                <div className="flex items-center gap-1 text-[#a89070]">
                  <span className="w-6 h-6 rounded-md bg-black/[0.04] flex items-center justify-center text-[10px] font-bold">
                    Aa
                  </span>
                  <span className="w-6 h-6 rounded-md bg-black/[0.04] flex items-center justify-center">
                    <Plus size={12} />
                  </span>
                </div>
              </div>

              <h4 className="font-editorial text-[24px] font-medium text-[#1c1917] leading-tight mb-3.5 tracking-tight">
                My Sourdough Bread
              </h4>

              <div className="space-y-2 mb-4 pb-3.5 border-b border-[#ebdecb]">
                {ingredients.map((item) => (
                  <div key={item} className="flex items-center gap-2.5 text-[12px] text-[#44403c]">
                    <span className="w-3.5 h-3.5 rounded-[4px] border border-[#b59f84] bg-white shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <p className="text-[11.2px] leading-[1.6] text-[#57534e]">
                Start in the morning. Grab a big bowl and toss in 500g of bread flour (all-purpose works too!). Warm up 350g of lukewarm water, mix into a shaggy mass. You&apos;re not kneading, just mixing. Cover the bowl and walk away for 30–45 minutes while the flour absorbs the water.
              </p>
            </motion.div>
          </div>

          {/* Right: Editorial Copy & Features */}
          <div className="text-[#111827] max-w-md">
            <span className="inline-block text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#1e3a8a]/70 mb-3">
              Write
            </span>

            <h3 className="font-editorial text-[36px] sm:text-[44px] leading-[1.06] tracking-[-0.025em] font-medium mb-4">
              From first thought to final form
            </h3>

            <p className="text-[13.5px] leading-[1.6] text-[#1e293b]/85 mb-7">
              In Craft, your writing never holds you back — capture ideas instantly across all your devices, then refine them when you&apos;re ready. Transform quick iPhone notes into documents you&apos;re proud to share.
            </p>

            <div className="grid grid-cols-2 gap-x-6 gap-y-4 mb-8">
              {features.map(({ label, icon: Icon }) => (
                <div key={label} className="flex items-center gap-2.5 text-[12.5px] font-semibold text-[#111827]">
                  <Icon size={17} strokeWidth={1.7} className="text-[#1e293b]" />
                  <span>{label}</span>
                </div>
              ))}
            </div>

            <a
              href="#cta"
              className="inline-flex items-center justify-center rounded-full bg-white hover:bg-[#f8fafc] text-[#111113] text-[12.5px] font-semibold px-5 py-2.5 shadow-sm border border-black/[0.06] transition-transform hover:-translate-y-0.5"
            >
              Learn more
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
