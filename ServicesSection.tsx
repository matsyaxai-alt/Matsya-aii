import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, CheckCircle2, Clock } from 'lucide-react';
import { ServiceItem } from '../types';

interface ServicesSectionProps {
  services: ServiceItem[];
  onSelectService: (serviceName: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  services,
  onSelectService
}) => {
  return (
    <section id="services" className="py-24 sm:py-32 border-t border-zinc-900 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 sm:mb-24 gap-6">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-blue-500 mb-3">
              02 / CAPABILITIES & SERVICES
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
              SPECIALIZED DISCIPLINES
            </h2>
          </div>
          <p className="text-zinc-400 max-w-md text-sm sm:text-base leading-relaxed">
            Every engagement is engineered with precision, from high-converting visual assets to robust web platforms and autonomous AI pipelines.
          </p>
        </div>

        {/* Services Editorial List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id || service.slug || index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group relative flex flex-col justify-between p-8 rounded-xl bg-zinc-900/40 border border-zinc-800/80 hover:border-zinc-700 transition-all duration-300 hover:bg-zinc-900/70"
            >
              <div>
                {/* Number & Pricing Row */}
                <div className="flex items-center justify-between pb-6 mb-6 border-b border-zinc-800/60">
                  <span className="font-mono text-xs text-zinc-500 font-semibold tracking-wider">
                    {service.category_number || `0${index + 1}`}
                  </span>
                  <div className="text-right">
                    <span className="text-[11px] font-mono text-zinc-500 block uppercase tracking-wider">
                      {service.pricing_type || 'Starting from'}
                    </span>
                    <span className="text-sm font-semibold font-mono text-blue-400">
                      {service.starting_price}
                    </span>
                  </div>
                </div>

                {/* Service Name */}
                <h3 className="text-xl font-display font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                  {service.name}
                </h3>

                {/* Description */}
                <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Sub-services / Scope Chips */}
                {service.sub_services && service.sub_services.length > 0 && (
                  <div className="mb-6">
                    <div className="text-[11px] font-mono uppercase text-zinc-500 mb-2.5">
                      Scope Deliverables
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {service.sub_services.map((sub, sIdx) => (
                        <span
                          key={sIdx}
                          className="px-2.5 py-1 text-xs font-medium text-zinc-300 bg-zinc-800/60 border border-zinc-700/50 rounded-md"
                        >
                          {sub}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Key Features */}
                {service.features && service.features.length > 0 && (
                  <div className="space-y-2 mb-8">
                    {service.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2 text-xs text-zinc-400">
                        <CheckCircle2 size={13} className="text-zinc-500 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Card Footer: Timeline & Action */}
              <div className="pt-6 border-t border-zinc-800/60 flex items-center justify-between mt-auto">
                <div className="flex items-center gap-1.5 text-xs text-zinc-500 font-mono">
                  <Clock size={13} />
                  <span>{service.timeline || 'Custom timeline'}</span>
                </div>

                <button
                  id={`service-select-btn-${service.slug}`}
                  onClick={() => onSelectService(service.name)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-300 group-hover:text-white transition-colors"
                >
                  <span>Select Scope</span>
                  <ArrowUpRight size={14} className="text-blue-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
