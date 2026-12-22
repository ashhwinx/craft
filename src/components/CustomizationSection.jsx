import React from 'react';

const covers = [
  {
    title: 'Hopefully\nSweet',
    frame: 'bg-[#e16025]',
    inner: 'bg-[#fff7ec]',
    titleColor: 'text-[#8c2d0c]',
    accentLine: '#1c1917',
    type: 'sweet',
    meta: '12 notes · Recipe Book',
  },
  {
    title: 'Little World',
    frame: 'bg-[#ebbdd2]',
    inner: 'bg-[#fdf6b8]',
    titleColor: 'text-[#7c1d4c]',
    accentLine: '#a855f7',
    type: 'world',
    meta: '28 notes · Journal',
  },
  {
    title: 'Blurry\nBloom',
    frame: 'bg-[#d96250]',
    image: '/images/cover-bloom.jpg',
    titleColor: 'text-white',
    type: 'photo',
    meta: '19 notes · Moodboard',
  },
  {
    title: 'Harbor\nWalk',
    frame: 'bg-[#d9d4cb]',
    image: '/images/cover-harbor.jpg',
    titleColor: 'text-[#1c1917]',
    type: 'photo-light',
    meta: '8 notes · Travel',
  },
  {
    title: 'Stars of\nthe Bay',
    frame: 'bg-[#8eaab8]',
    image: '/images/cover-stars.jpg',
    titleColor: 'text-white',
    type: 'photo',
    meta: '14 notes · Essays',
  },
  {
    title: 'Infinity\nVoid',
    frame: 'bg-[#232327]',
    inner: 'bg-[#09090b]',
    titleColor: 'text-white',
    type: 'dark',
    meta: '42 notes · Archive',
  },
];

function CoverCard({ item }) {
  return (
    <div
      className={`shrink-0 w-[184px] sm:w-[198px] h-[258px] rounded-[22px] p-3 ${item.frame} shadow-[0_18px_38px_-14px_rgba(17,17,19,0.22),inset_0_1px_1px_rgba(255,255,255,0.35)] hover:-translate-y-2.5 hover:scale-[1.02] transition-all duration-300 cursor-pointer`}
    >
      <div
        className={`relative w-full h-full rounded-[14px] overflow-hidden ${
          item.inner || 'bg-white'
        } p-4 flex flex-col justify-between ring-1 ring-black/[0.06]`}
      >
        {item.image && (
          <img
            src={item.image}
            alt={item.title.replace('\n', ' ')}
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}

        {item.type === 'photo' && (
          <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/5 to-black/40" />
        )}
        {item.type === 'photo-light' && (
          <div className="absolute inset-0 bg-gradient-to-b from-white/82 via-white/15 to-black/20" />
        )}
        {item.type === 'sweet' && (
          <div className="absolute inset-0 opacity-45 bg-[radial-gradient(circle_at_80%_20%,#fed7aa_0%,transparent_55%)]" />
        )}
        {item.type === 'world' && (
          <div className="absolute inset-0 opacity-50 bg-[radial-gradient(circle_at_25%_85%,#fbcfe8_0%,transparent_60%)]" />
        )}
        {item.type === 'dark' && (
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(255,255,255,0.09)_0%,transparent_52%)]" />
        )}

        {/* Top header */}
        <div className="relative z-10">
          <div
            className={`font-editorial text-[21px] leading-[1.06] whitespace-pre-line font-medium tracking-tight ${item.titleColor}`}
          >
            {item.title}
          </div>
          <div
            className={`mt-2 h-[1.5px] w-7 rounded-full ${
              item.type === 'dark' || item.type === 'photo' ? 'bg-white/45' : 'bg-black/20'
            }`}
          />
        </div>

        {/* Center delicate flourish artwork */}
        {item.type === 'sweet' && (
          <svg viewBox="0 0 140 60" fill="none" className="relative z-10 w-full h-14 mt-auto">
            <path d="M-4 48 C28 10, 62 56, 98 22 C116 6, 130 14, 144 20" stroke="#1c1917" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="96" cy="24" r="3" fill="#e16025" />
          </svg>
        )}
        {item.type === 'world' && (
          <svg viewBox="0 0 140 60" fill="none" className="relative z-10 w-full h-14 mt-auto">
            <path d="M4 44 C36 6, 76 52, 136 16" stroke="#9d174d" strokeWidth="1.35" strokeLinecap="round" opacity="0.65" />
            <circle cx="62" cy="28" r="14" stroke="#db2777" strokeOpacity="0.22" strokeWidth="1.2" />
          </svg>
        )}

        {/* Bottom tiny metadata caption */}
        <div
          className={`relative z-10 flex items-center justify-between text-[9.5px] font-medium pt-2 ${
            item.type === 'dark' || item.type === 'photo' ? 'text-white/75' : 'text-[#27272a]/70'
          }`}
        >
          <span>{item.meta}</span>
          <span className="w-1.5 h-1.5 rounded-full bg-current opacity-60" />
        </div>
      </div>
    </div>
  );
}

export default function CustomizationSection() {
  const track = [...covers, ...covers];

  return (
    <section id="customization" className="relative bg-white py-22 md:py-26 overflow-x-clip">
      {/* Independent floating organic painted collage shapes — zero box borders */}
      <div aria-hidden="true" className="pointer-events-none select-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[14%] top-[18%] w-[340px] h-[240px] rounded-[58%_42%_60%_40%/46%_54%_46%_54%] bg-[#b7d1fb]/55 blur-[1px] -rotate-12" />
        <div className="absolute left-[38%] bottom-[8%] w-[300px] h-[220px] rounded-[44%_56%_38%_62%/52%_44%_56%_48%] bg-[#fde88e]/60 rotate-6" />
        <div className="absolute right-[16%] top-[24%] w-[280px] h-[210px] rounded-[60%_40%_45%_55%/40%_62%_38%_60%] bg-[#f5c7d7]/48 rotate-12" />
        <div className="absolute left-[26%] bottom-[16%] w-[200px] h-[150px] rounded-[50%_50%_40%_60%/60%_40%_60%_40%] bg-[#c3e8cb]/55 -rotate-6" />
        <img
          src="/images/collage-splash.jpg"
          alt=""
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[920px] max-w-[95vw] h-auto opacity-75 mix-blend-multiply collage-mask"
        />
      </div>

      {/* Heading */}
      <div className="relative z-10 max-w-2xl mx-auto px-6 text-center mb-12">
        <span className="inline-block text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#71717a] mb-3">
          Customization
        </span>
        <h2 className="font-editorial text-[36px] sm:text-[46px] leading-[1.08] tracking-[-0.025em] text-[#111113] mb-5">
          Make it unmistakably yours
        </h2>
        <a
          href="#cta"
          className="inline-flex items-center justify-center rounded-full bg-white/95 hover:bg-white text-[#111113] text-[12.5px] font-semibold px-5 py-2 border border-black/10 shadow-sm transition-transform hover:-translate-y-0.5"
        >
          Learn more
        </a>
      </div>

      {/* Continuous Slow Infinite Marquee (enters from right, exits left, pauses on hover) */}
      <div className="relative z-10 covers-marquee-wrap overflow-hidden py-5">
        {/* Soft white edge fade masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-white to-transparent z-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-white to-transparent z-20"
        />

        <div className="animate-covers-marquee">
          {track.map((item, idx) => (
            <div key={`${item.title}-${idx}`} className="pr-5">
              <CoverCard item={item} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
