import React from 'react';
import { motion } from 'framer-motion';

const socials = [
  {
    name: 'r/foliodocs',
    desc: 'Stories, ideas, and tips',
    bg: 'bg-[#ff4500] text-white',
    descColor: 'text-white/85',
    badge: (
      <div className="w-11 h-11 rounded-full bg-white text-[#ff4500] flex items-center justify-center font-extrabold text-xl">
        r/
      </div>
    ),
  },
  {
    name: 'Slack',
    desc: 'See the latest and share feedback',
    bg: 'bg-white text-[#111113] border border-black/[0.06]',
    descColor: 'text-[#71717a]',
    badge: (
      <svg viewBox="0 0 36 36" className="w-10 h-10" aria-hidden="true">
        <rect x="6" y="14" width="11" height="5" rx="2.5" fill="#36C5F0" />
        <rect x="14" y="6" width="5" height="11" rx="2.5" fill="#2EB67D" />
        <rect x="19" y="17" width="11" height="5" rx="2.5" fill="#ECB22E" />
        <rect x="17" y="19" width="5" height="11" rx="2.5" fill="#E01E5A" />
      </svg>
    ),
  },
  {
    name: '@foliodocsapp',
    desc: 'Stay up to date on our latest releases',
    bg: 'bg-[#111113] text-white',
    descColor: 'text-white/70',
    badge: (
      <span className="text-[32px] font-bold leading-none select-none">𝕏</span>
    ),
  },
  {
    name: '@foliodocs',
    desc: 'Tips, tutorials, and feature deep dives',
    bg: 'bg-white text-[#111113] border border-black/[0.06]',
    descColor: 'text-[#71717a]',
    badge: (
      <div className="w-12 h-8 rounded-lg bg-[#ff0000] text-white flex items-center justify-center">
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M8 5v14l11-7z" />
        </svg>
      </div>
    ),
  },
];

export default function CommunitySection() {
  return (
    <section id="community" className="relative bg-white py-20 md:py-24 px-4 sm:px-6 overflow-x-clip cloud-wash">
      <div className="max-w-[920px] mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55 }}
          className="mb-12"
        >
          <h2 className="font-editorial text-[36px] sm:text-[44px] leading-[1.08] tracking-[-0.02em] text-[#111113] mb-3">
            Stay in the loop
          </h2>
          <p className="text-[13px] sm:text-[14px] text-[#52525b]">
            Join the community and learn how other people get the most out of Folio.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {socials.map((s, idx) => (
            <motion.a
              key={s.name}
              href="#cta"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className={`rounded-[22px] p-6 aspect-square flex flex-col items-center justify-between ${s.bg} card-soft-shadow hover:-translate-y-1.5 transition-transform`}
            >
              <div className="flex-1 flex items-center justify-center">{s.badge}</div>
              <div className="text-center">
                <div className="text-[11px] font-bold uppercase tracking-[0.08em] mb-1">
                  {s.name}
                </div>
                <div className={`text-[11px] leading-snug ${s.descColor}`}>{s.desc}</div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

