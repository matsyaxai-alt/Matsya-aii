import React from 'react';
import { motion } from 'motion/react';

export const ProcessSection: React.FC = () => {
  const steps = [
    {
      number: '01',
      title: 'DISCOVERY & SCOPE',
      description: 'We dissect your brand objectives, core audience, references, and technical parameters to establish unambiguous project deliverables and timelines.'
    },
    {
      number: '02',
      title: 'CREATIVE DIRECTION',
      description: 'We define the design language, structural hierarchy, layout principles, and technological architecture before committing to production.'
    },
    {
      number: '03',
      title: 'PRODUCTION & BUILD',
      description: 'Iterative design execution, meticulous asset generation, clean component engineering, and automation scripting with constant quality checkpoints.'
    },
    {
      number: '04',
      title: 'POLISH & HANDOFF',
      description: 'Rigorous responsive testing, asset packaging in all required production formats, deployment, and seamless knowledge transfer for smooth launch.'
    }
  ];

  return (
    <section id="process" className="py-24 sm:py-32 border-t border-zinc-900 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 sm:mb-24 gap-6">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-blue-500 mb-3">
              04 / METHODOLOGY & PROCESS
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
              HOW WE DELIVER
            </h2>
          </div>
          <p className="text-zinc-400 max-w-md text-sm sm:text-base leading-relaxed">
            A transparent four-phase framework that eliminates ambiguity, maintains velocity, and guarantees high-standard results.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative p-8 rounded-xl bg-zinc-900/30 border border-zinc-800/80 flex flex-col justify-between"
            >
              <div>
                <div className="font-mono text-2xl font-bold text-blue-500 mb-6">
                  {step.number}
                </div>
                <h3 className="font-display font-bold text-lg text-white mb-3 tracking-wide">
                  {step.title}
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
