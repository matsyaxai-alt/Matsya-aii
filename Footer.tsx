import React from 'react';
import { MatsyaLogo } from './MatsyaLogo';
import { Instagram, Mail, MessageSquare, Star, ArrowUpRight } from 'lucide-react';
import { SiteSettings } from '../types';

interface FooterProps {
  settings: SiteSettings;
  onStartProject: () => void;
}

export const Footer: React.FC<FooterProps> = ({ settings, onStartProject }) => {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#070709] border-t border-zinc-900 pt-20 pb-12 text-zinc-400">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-zinc-900">
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-6">
            <MatsyaLogo size="lg" />
            <p className="text-zinc-400 text-sm sm:text-base max-w-sm leading-relaxed">
              {settings.footer_tagline || 'Creative technology for businesses and creators.'}
            </p>
            <div className="pt-2">
              <button
                onClick={onStartProject}
                className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white bg-blue-600 hover:bg-blue-500 rounded-full transition-colors shadow-sm"
              >
                <span>START A PROJECT</span>
                <span>→</span>
              </button>
            </div>
          </div>

          {/* Navigation Links Col */}
          <div className="md:col-span-3 space-y-4">
            <div className="font-mono text-xs uppercase tracking-widest text-zinc-300 font-semibold">
              INDEX
            </div>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="#work"
                  onClick={(e) => scrollToSection(e, '#work')}
                  className="hover:text-white transition-colors"
                >
                  Work & Portfolio
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={(e) => scrollToSection(e, '#services')}
                  className="hover:text-white transition-colors"
                >
                  Services & Pricing
                </a>
              </li>
              <li>
                <a
                  href="#studio"
                  onClick={(e) => scrollToSection(e, '#studio')}
                  className="hover:text-white transition-colors"
                >
                  Studio & Philosophy
                </a>
              </li>
              <li>
                <a
                  href="#process"
                  onClick={(e) => scrollToSection(e, '#process')}
                  className="hover:text-white transition-colors"
                >
                  Methodology & Process
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Channels Col */}
          <div className="md:col-span-4 space-y-4">
            <div className="font-mono text-xs uppercase tracking-widest text-zinc-300 font-semibold">
              DIRECT CHANNELS
            </div>
            <div className="space-y-3 text-sm">
              <div>
                <a
                  href={settings.instagram_url || 'https://www.instagram.com/matsya.ai'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-zinc-300 hover:text-white transition-colors group"
                >
                  <Instagram size={16} className="text-zinc-500 group-hover:text-pink-400 transition-colors" />
                  <span>{settings.instagram_handle || '@matsya.ai'}</span>
                  <ArrowUpRight size={12} className="text-zinc-600 group-hover:text-white" />
                </a>
              </div>

              <div>
                <a
                  href={`mailto:${settings.email || 'matsyaxai@gmail.com'}`}
                  className="inline-flex items-center gap-2 text-zinc-300 hover:text-white transition-colors group"
                >
                  <Mail size={16} className="text-zinc-500 group-hover:text-blue-400 transition-colors" />
                  <span>{settings.email || 'matsyaxai@gmail.com'}</span>
                </a>
              </div>

              <div>
                <a
                  href={`https://wa.me/919519676003`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-zinc-300 hover:text-white transition-colors group"
                >
                  <MessageSquare size={16} className="text-zinc-500 group-hover:text-emerald-400 transition-colors" />
                  <span>{settings.whatsapp_number || '+91 9519676003'}</span>
                  <ArrowUpRight size={12} className="text-zinc-600 group-hover:text-white" />
                </a>
              </div>

              {/* Optional Google Review Button if URL provided in settings */}
              {settings.google_review_url && settings.google_review_url.trim() !== '' && (
                <div className="pt-2">
                  <a
                    href={settings.google_review_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-mono font-medium text-amber-300 bg-amber-950/30 border border-amber-800/50 rounded-lg hover:bg-amber-950/50 transition-colors"
                  >
                    <Star size={13} fill="currentColor" />
                    <span>LEAVE A GOOGLE REVIEW →</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom copyright row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-600">
          <div>
            © {new Date().getFullYear()} {settings.brand_name || 'Matsya AI'}. All rights reserved.
          </div>
          <div>
            Founded by {settings.founder_name || 'Satyam Pandey'}
          </div>
        </div>
      </div>
    </footer>
  );
};
