import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Code2, Layers, Cpu } from 'lucide-react';
import { SiteSettings } from '../types';

interface StudioSectionProps {
  settings: SiteSettings;
}

export const StudioSection: React.FC<StudioSectionProps> = ({ settings }) => {
  const pillars = [
    {
      icon: Layers,
      title: 'CREATIVE THINKING',
      description: 'Challenging standard tropes to conceive original visual ideas, brand narratives, and distinctive design systems that immediately set your venture apart.'
    },
    {
      icon: Sparkles,
      title: 'PREMIUM DESIGN',
      description: 'Crafting every pixel with mathematical typographic rhythm, balanced negative space, and refined color theory suited for high-tier brands.'
    },
    {
      icon: Code2,
      title: 'ROBUST ENGINEERING',
      description: 'Building snappy, accessible, and scalable digital web products leveraging modern frontend frameworks, strict TypeScript, and high-performance hosting.'
    },
    {
      icon: Cpu,
      title: 'AI & INTELLIGENCE',
      description: 'Deploying structured prompt pipelines, automations, and generative models to multiply creative output and automate business bottlenecks.'
    }
  ];

  return (
    <section id="studio" className="py-24 sm:py-32 border-t border-zinc-900 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 sm:mb-24">
          <div className="font-mono text-xs uppercase tracking-widest text-blue-500 mb-3">
            03 / THE STUDIO & PHILOSOPHY
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight leading-tight mb-8">
            WHERE CREATIVE VISION CONVERGES WITH INTELLIGENT TECH.
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg leading-relaxed">
            Matsya AI was founded by {settings.founder_name} as an independent studio dedicated to bridging the gap between bespoke visual craft and modern technological capabilities. We don't use generic templates or commoditized agency shortcuts. Every project is an intentional piece of work.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-20">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-8 rounded-xl bg-zinc-900/30 border border-zinc-800/80 hover:border-zinc-700/80 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-zinc-800/80 border border-zinc-700/50 flex items-center justify-center text-blue-400 mb-6">
                  <Icon size={20} />
                </div>
                <h3 className="font-display font-bold text-base text-white mb-3">
                  {pillar.title}
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Studio Editorial Quote Box */}
        <div className="p-8 sm:p-12 rounded-2xl bg-gradient-to-r from-zinc-900/80 via-zinc-900/40 to-zinc-900/80 border border-zinc-800">
          <div className="max-w-3xl">
            <p className="text-xl sm:text-2xl font-display font-medium text-zinc-200 leading-relaxed mb-6">
              "Great work happens when deep aesthetic taste meets rigorous execution. We engineer digital assets that don't just look good in a mockup, but drive actual engagement, memorability, and commercial value."
            </p>
            <div className="flex items-center gap-4">
              <div>
                <div className="font-display font-bold text-white text-base">
                  {settings.founder_name}
                </div>
                <div className="text-xs text-zinc-500 font-mono">
                  Founder & Creative Technologist, Matsya AI
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
