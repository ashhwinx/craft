import React from 'react';
import { motion } from 'framer-motion';

export default function CtaSection() {
  return (
    <section id="cta" className="bg-white pt-6 pb-20 px-4 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-[1040px] mx-auto rounded-[28px] texture-mint py-20 sm:py-24 px-6 text-center card-soft-shadow"
      >
        <h2 className="font-editorial italic text-[42px] sm:text-[54px] leading-[1.06] tracking-[-0.025em] text-[#111827] mb-3">
          Let&apos;s get started
        </h2>
        <p className="text-[15px] text-[#1f2937]/80 mb-8">
          Start for free. No credit card required.
        </p>

        <div className="flex flex-col items-center gap-3">
          <a
            href="#top"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#09090b] hover:bg-[#27272a] text-white text-[13px] font-semibold px-6 py-2.5 shadow-sm transition-transform hover:-translate-y-0.5"
          >
            <span className="text-[15px] leading-none"></span>
            <span>Download on the App Store</span>
          </a>
          <a
            href="#top"
            className="inline-flex items-center justify-center rounded-full bg-white/85 hover:bg-white text-[#111113] text-[12.5px] font-semibold px-5 py-2 border border-black/[0.06] transition-colors"
          >
            Continue on web
          </a>
        </div>
      </motion.div>
    </section>
  );
}

