import React from 'react';
import { motion } from 'framer-motion';
import CraftLogo from './CraftLogo';

export default function PricingSection() {
  return (
    <section id="pricing" className="bg-white py-20 md:py-24 px-4 sm:px-6">
      <div className="max-w-[740px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55 }}
          className="text-center mb-12"
        >
          <span className="inline-block text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#71717a] mb-3">
            Pricing
          </span>
          <h2 className="font-editorial text-[36px] sm:text-[44px] leading-[1.08] tracking-[-0.02em] text-[#111113] mb-3">
            Your pace, your plan
          </h2>
          <p className="text-[13px] sm:text-[14px] text-[#52525b]">
            Use it now and then, or integrate it into your daily flow.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Free Tier */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="rounded-[24px] bg-white border border-black/[0.08] p-8 flex flex-col justify-between min-h-[290px] card-soft-shadow"
          >
            <div>
              <h3 className="font-editorial text-[28px] text-[#111113] mb-2">Free</h3>
              <p className="text-[13px] text-[#52525b] leading-relaxed">
                Full access, great if you use it occasionally each week.
              </p>
            </div>

            <div className="mt-8">
              <div className="flex items-baseline gap-1.5 mb-5">
                <span className="font-editorial text-[38px] font-medium text-[#111113] leading-none">
                  €0
                </span>
                <span className="text-[12.5px] text-[#71717a]">/month</span>
              </div>
              <a
                href="#cta"
                className="inline-flex items-center justify-center rounded-full bg-[#111113] hover:bg-[#27272a] text-white text-[12.5px] font-semibold px-5 py-2.5 transition-colors"
              >
                Get Started
              </a>
            </div>
          </motion.div>

          {/* Folio Plus Tier */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="rounded-[24px] bg-[#09090b] text-white p-8 flex flex-col justify-between min-h-[290px] shadow-[0_24px_50px_-18px_rgba(9,9,11,0.45)]"
          >
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <CraftLogo light size="sm" />
                <span className="text-[10px] font-bold uppercase tracking-[0.12em] bg-white text-[#09090b] px-2 py-0.5 rounded-full">
                  Plus
                </span>
              </div>
              <p className="text-[13px] text-white/70 leading-relaxed">
                Designed to effortlessly fit into your everyday flow.
              </p>
            </div>

            <div className="mt-8">
              <div className="text-[12px] text-white/45 line-through mb-1">€6.00</div>
              <div className="flex items-baseline gap-1.5 mb-5">
                <span className="font-editorial text-[38px] font-medium text-white leading-none">
                  €4.80
                </span>
                <span className="text-[12.5px] text-white/60">/month</span>
              </div>
              <a
                href="#cta"
                className="inline-flex items-center justify-center rounded-full bg-white hover:bg-[#f4f4f5] text-[#09090b] text-[12.5px] font-semibold px-5 py-2.5 transition-colors"
              >
                Upgrade to Plus
              </a>
            </div>
          </motion.div>
        </div>

        <div className="text-center mt-8">
          <a
            href="#cta"
            className="text-[12px] font-medium text-[#52525b] hover:text-[#111113] transition-colors"
          >
            Learn more about group discounts →
          </a>
        </div>
      </div>
    </section>
  );
}

