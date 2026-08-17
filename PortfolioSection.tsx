import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, FolderGit2 } from 'lucide-react';
import { Project } from '../types';

interface PortfolioSectionProps {
  projects: Project[];
  onStartProject: () => void;
  onSelectProject: (project: Project) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  projects,
  onStartProject,
  onSelectProject
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  // Filter only published projects
  const publishedProjects = projects.filter((p) => p.published);

  const categories = ['ALL', ...Array.from(new Set(publishedProjects.map((p) => p.category)))];

  const filteredProjects =
    selectedCategory === 'ALL'
      ? publishedProjects
      : publishedProjects.filter((p) => p.category === selectedCategory);

  return (
    <section id="work" className="py-24 sm:py-32 border-t border-zinc-900 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 sm:mb-20 gap-6">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-blue-500 mb-3">
              01 / SELECTED WORK & ARCHIVE
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
              PORTFOLIO
            </h2>
          </div>

          {/* Category Filter Pills (if projects exist) */}
          {publishedProjects.length > 0 && categories.length > 2 && (
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-1.5 text-xs font-mono uppercase tracking-wider rounded-full transition-all ${
                    selectedCategory === category
                      ? 'bg-blue-600 text-white font-medium shadow-sm'
                      : 'bg-zinc-900/60 text-zinc-400 hover:text-white border border-zinc-800'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Empty State vs Real Projects Grid */}
        {publishedProjects.length === 0 ? (
          /* Intentional Empty State as instructed */
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-12 sm:p-20 rounded-2xl bg-zinc-900/20 border border-zinc-800/80 text-center max-w-3xl mx-auto"
          >
            <div className="w-12 h-12 rounded-full bg-zinc-800/80 border border-zinc-700/50 flex items-center justify-center text-zinc-400 mx-auto mb-6">
              <FolderGit2 size={22} />
            </div>

            <div className="font-mono text-xs uppercase tracking-widest text-zinc-500 mb-3">
              SELECTED WORK
            </div>

            <h3 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight mb-4">
              THE COLLECTION IS CURRENTLY IN PROGRESS.
            </h3>

            <p className="text-zinc-400 text-sm sm:text-base max-w-lg mx-auto mb-8 leading-relaxed">
              Real Matsya AI projects will appear here as they are completed. We maintain strict authenticity and never display mock entries.
            </p>

            <button
              id="portfolio-empty-start-project-btn"
              onClick={onStartProject}
              className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white bg-blue-600 hover:bg-blue-500 rounded-full transition-colors shadow-sm"
            >
              <span>START A PROJECT</span>
              <span>→</span>
            </button>
          </motion.div>
        ) : (
          /* Real Published Projects Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id || index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                onClick={() => onSelectProject(project)}
                className="group cursor-pointer flex flex-col justify-between"
              >
                {/* Project Cover Container */}
                <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-zinc-900 border border-zinc-800 mb-6">
                  {project.cover_image ? (
                    <img
                      src={project.cover_image}
                      alt={project.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-900 p-8 text-center">
                      <span className="font-display font-bold text-2xl text-zinc-700 group-hover:text-zinc-500 transition-colors">
                        {project.title}
                      </span>
                      <span className="text-xs font-mono uppercase text-zinc-600 mt-2">
                        {project.category}
                      </span>
                    </div>
                  )}

                  {/* Top Badge */}
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="px-3 py-1 text-[11px] font-mono uppercase tracking-wider font-semibold text-white bg-black/70 backdrop-blur-md rounded-md border border-white/10">
                      {project.category}
                    </span>
                    {project.year && (
                      <span className="px-3 py-1 text-[11px] font-mono text-zinc-300 bg-black/60 backdrop-blur-md rounded-md border border-white/10">
                        {project.year}
                      </span>
                    )}
                  </div>
                </div>

                {/* Info */}
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-display font-bold text-white group-hover:text-blue-400 transition-colors mb-2">
                      {project.title}
                    </h3>
                    <p className="text-zinc-400 text-sm line-clamp-2 max-w-xl">
                      {project.description}
                    </p>
                  </div>

                  <div className="w-10 h-10 rounded-full border border-zinc-800 group-hover:border-blue-500 flex items-center justify-center text-zinc-400 group-hover:text-blue-400 transition-colors shrink-0 mt-1">
                    <ArrowUpRight size={18} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
