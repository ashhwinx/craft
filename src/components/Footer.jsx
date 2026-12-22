import React from 'react';
import { Globe } from 'lucide-react';

const columns = [
  {
    title: 'PRODUCT',
    links: [
      'Liquid Glass Release',
      'Product Releases',
      'Features',
      'Write',
      'Plan',
      'Organize',
      'Customize',
      'Pricing',
      'Education Plan',
    ],
  },
  {
    title: 'COMMUNITY',
    links: [
      'Slack',
      'Reddit Community',
      'X / Twitter',
      'Getting Started Guide',
      'Template Gallery',
    ],
  },
  {
    title: 'SUPPORT',
    links: ['Help Center', 'Contact Support'],
  },
  {
    title: 'COMPANY',
    links: [
      'About us',
      'Blog',
      'Careers',
      'Affiliate Program',
      'Media',
      'Terms',
      'Privacy Policy',
      'Security',
      'EULA',
      'Responsible Disclosure',
    ],
  },
  {
    title: 'DOWNLOAD',
    links: [
      'Folio for iPhone',
      'Folio for iPad',
      'Folio for Mac',
      'Folio for Windows',
      'Folio for Vision Pro',
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#070709] text-white pt-16 pb-10 px-6">
      <div className="max-w-[1040px] mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-10 pb-16 border-b border-white/[0.08]">
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-white/45 mb-4">
                {col.title}
              </h4>
              <ul className="space-y-2.5 text-[12px] text-white/75">
                {col.links.map((item) => (
                  <li key={item}>
                    <a href="#top" className="hover:text-white transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-white/45">
          <div>© 2025 Folio Docs Limited, Inc. All rights reserved.</div>
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5 text-white/65">
              <Globe size={13} />
              <span>English</span>
            </span>
            <div className="flex items-center gap-3.5 text-white/65">
              <a href="#community" className="hover:text-white transition-colors">IG</a>
              <a href="#community" className="hover:text-white transition-colors">YT</a>
              <a href="#community" className="hover:text-white transition-colors">𝕏</a>
              <a href="#community" className="hover:text-white transition-colors">in</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

