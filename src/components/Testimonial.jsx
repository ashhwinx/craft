import React from 'react';
import { motion } from 'framer-motion';

export default function Testimonial({
  quote,
  author,
  location,
  avatar,
  align = 'left',
}) {
  const isRight = align === 'right';

  return (
    <section className="bg-white py-12 md:py-16 px-6">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6 }}
        className={`max-w-[960px] mx-auto flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-10 ${
          isRight ? 'md:flex-row-reverse' : ''
        }`}
      >
        <blockquote
          className={`font-editorial italic text-[22px] sm:text-[26px] leading-[1.35] text-[#27272a] max-w-[490px] ${
            isRight ? 'md:text-left' : 'text-left'
          }`}
        >
          &ldquo;{quote}&rdquo;
        </blockquote>

        <div className="hidden md:block flex-1 h-[1px] bg-[#e4e4e7]" />

        <div className="flex items-center gap-3 shrink-0">
          <img
            src={avatar}
            alt={author}
            className="w-10 h-10 rounded-full object-cover border border-black/10 shadow-xs"
          />
          <div className="leading-tight">
            <div className="text-[12px] font-semibold text-[#111113]">{author}</div>
            {location && (
              <div className="text-[11px] text-[#71717a]">{location}</div>
            )}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

