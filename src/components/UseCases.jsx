import React from 'react';
import { motion } from 'framer-motion';
import { FileText, CheckCircle2, CalendarDays, PenTool, NotebookPen } from 'lucide-react';

const pillars = [
  { label: 'Docs', icon: FileText },
  { label: 'Tasks', icon: CheckCircle2 },
  { label: 'Calendar', icon: CalendarDays },
  { label: 'Whiteboards', icon: PenTool },
  { label: 'Daily Notes', icon: NotebookPen },
];

const people = [
  {
    name: 'ANIL, PRODUCER AND PHOTOGRAPHER',
    desc: 'Shoot plans, scripts, timelines, wardrobe notes',
    image: '/images/person-anil.jpg',
    bg: 'bg-[#e66742]',
  },
  {
    name: 'SAGAR, PRODUCT MANAGER',
    desc: 'Notes, tasks, travel plans, big drafts',
    image: '/images/person-sagar.jpg',
    bg: 'bg-[#fce1be]',
  },
  {
    name: 'AARON, WRITER AND PODCASTER',
    desc: 'Show notes, book outlines, daily tasks',
    image: '/images/person-aaron-writer.jpg',
    bg: 'bg-[#fde78a]',
  },
  {
    name: 'AMITY, CREATOR AND EDUCATOR',
    desc: 'Lessons, scripts, projects, daily sparks',
    image: '/images/person-amity.jpg',
    bg: 'bg-[#b7dbc1]',
  },
  {
    name: 'AARON, STUDENT',
    desc: 'Course notes, project outlines, daily tasks',
    image: '/images/person-aaron-student.jpg',
    bg: 'bg-[#d4c4f7]',
  },
];

export default function UseCases() {
  return (
    <section className="bg-white pt-20 md:pt-28 pb-16 overflow-x-clip">
      {/* Intro Heading + 5 Icon Pillars */}
      <div className="max-w-3xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="font-editorial text-[34px] sm:text-[44px] leading-[1.12] tracking-[-0.02em] text-[#111113] mb-10"
        >
          Folio isn&apos;t just for one thing,
          <br />
          it&apos;s for <em className="italic font-normal">your</em> things.
        </motion.h2>

        <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 mb-20 md:mb-24">
          {pillars.map(({ label, icon: Icon }) => (
            <button
              key={label}
              type="button"
              className="group flex flex-col items-center gap-2.5 text-[#27272a] hover:text-[#111113] transition-colors cursor-pointer"
            >
              <span className="w-10 h-10 rounded-xl flex items-center justify-center group-hover:bg-[#f4f4f5] transition-colors">
                <Icon size={24} strokeWidth={1.6} />
              </span>
              <span className="text-[11.5px] font-medium text-[#52525b] group-hover:text-[#111113]">
                {label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* How People Use Folio */}
      <div className="max-w-[1160px] mx-auto px-6">
        <motion.h3
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.55 }}
          className="font-editorial text-[30px] sm:text-[38px] text-center text-[#111113] tracking-[-0.02em] mb-10"
        >
          How people use Folio
        </motion.h3>
      </div>

      <div className="max-w-[1380px] mx-auto px-6">
        <div className="flex gap-5 overflow-x-auto no-scrollbar pb-4 snap-x snap-mandatory">
          {people.map((person, idx) => (
            <motion.article
              key={person.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: idx * 0.06 }}
              className="snap-start shrink-0 w-[235px] sm:w-[250px] lg:w-[260px] group"
            >
              <div
                className={`aspect-[1/1.04] rounded-[22px] overflow-hidden ${person.bg} mb-4 paper-shadow relative`}
              >
                <img
                  src={person.image}
                  alt={person.name}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="text-center px-2">
                <p className="text-[10.5px] font-bold uppercase tracking-[0.09em] text-[#52525b] mb-1.5 leading-snug">
                  {person.name}
                </p>
                <p className="font-editorial italic text-[14.5px] text-[#3f3f46] leading-snug">
                  {person.desc}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

