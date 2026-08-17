import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { SiteSettings } from '../types';

interface HeroProps {
  settings: SiteSettings;
  onStartProject: () => void;
}

export const Hero: React.FC<HeroProps> = ({ settings, onStartProject }) => {
  const scrollToWork = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.querySelector('#work');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero-section"
      className="relative min-h-[92vh] pt-32 pb-20 flex flex-col justify-between overflow-hidden"
    >
      {/* Background subtle atmospheric grid / gradient strictly without excessive glow */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-blue-600/10 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 w-full relative z-10 my-auto">
        {/* Availability Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-zinc-800 bg-zinc-900/60 mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-[11px] font-mono font-medium uppercase tracking-widest text-zinc-300">
            {settings.availability_status || 'AVAILABLE FOR SELECT PROJECTS'}
          </span>
        </motion.div>

        {/* Hero Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-5xl"
        >
          <h1
            id="hero-headline"
            className="text-5xl sm:text-7xl lg:text-8xl font-display font-extrabold tracking-tight text-white leading-[1.04] mb-8"
          >
            BUILD WHAT<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-zinc-500">
              COMES NEXT.
            </span>
          </h1>
        </motion.div>

        {/* Supporting Editorial Paragraph */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-2xl mb-12"
        >
          <p
            id="hero-subheadline"
            className="text-lg sm:text-xl text-zinc-400 font-normal leading-relaxed"
          >
            {settings.hero_subheadline ||
              'Matsya AI combines design, digital experiences and intelligent technology to help businesses and creators turn ideas into useful, memorable experiences.'}
          </p>
        </motion.div>

        {/* Action Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-6"
        >
          <button
            id="hero-primary-cta"
            onClick={onStartProject}
            className="group inline-flex items-center justify-center gap-3 px-8 py-4 text-sm font-semibold uppercase tracking-wider text-white bg-blue-600 hover:bg-blue-500 rounded-full transition-all duration-200 shadow-lg shadow-blue-600/20"
          >
            <span>{settings.hero_cta_text || 'START A PROJECT'}</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>

          <a
            id="hero-secondary-cta"
            href="#work"
            onClick={scrollToWork}
            className="inline-flex items-center justify-center gap-2 px-6 py-4 text-sm font-medium tracking-wide text-zinc-400 hover:text-white transition-colors border border-zinc-800/80 hover:border-zinc-700 bg-zinc-900/30 rounded-full"
          >
            <span>EXPLORE THE WORK</span>
            <ArrowDown size={14} className="text-zinc-500" />
          </a>
        </motion.div>
      </div>

      {/* Hero Bottom Meta Bar */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 w-full pt-12 border-t border-zinc-900/80">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-xs text-zinc-500">
          <div>
            <div className="font-mono uppercase text-zinc-400 mb-1">DISCIPLINE</div>
            <div>Creative Technology Studio</div>
          </div>
          <div>
            <div className="font-mono uppercase text-zinc-400 mb-1">FOUNDER & DIRECTION</div>
            <div>{settings.founder_name}</div>
          </div>
          <div>
            <div className="font-mono uppercase text-zinc-400 mb-1">PRIMARY DOMAINS</div>
            <div>Design, Web, AI Workflows</div>
          </div>
          <div>
            <div className="font-mono uppercase text-zinc-400 mb-1">DIRECT INQUIRIES</div>
            <div className="text-zinc-300 font-mono">{settings.email}</div>
          </div>
        </div>
      </div>
    </section>
  );
};
