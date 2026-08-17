import React, { useEffect } from 'react';
import { X, Calendar, User, Tag, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Project } from '../types';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
  onStartProject: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
  onStartProject
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#0d0d11] border border-zinc-800 rounded-2xl shadow-2xl z-10 my-auto"
        >
          {/* Header Bar */}
          <div className="sticky top-0 z-20 flex items-center justify-between px-6 sm:px-8 py-5 bg-[#0d0d11]/90 backdrop-blur-md border-b border-zinc-800">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 text-xs font-mono font-semibold uppercase tracking-wider text-blue-400 bg-blue-950/60 border border-blue-800/60 rounded-md">
                {project.category}
              </span>
              {project.year && (
                <span className="text-xs font-mono text-zinc-500">
                  {project.year}
                </span>
              )}
            </div>

            <button
              onClick={onClose}
              className="p-2 text-zinc-400 hover:text-white rounded-lg bg-zinc-900 border border-zinc-800 transition-colors"
              aria-label="Close project modal"
            >
              <X size={18} />
            </button>
          </div>

          {/* Body Content */}
          <div className="p-6 sm:p-10 space-y-10">
            {/* Title & Description */}
            <div>
              <h2 className="text-3xl sm:text-5xl font-display font-bold text-white mb-4 leading-tight">
                {project.title}
              </h2>
              <p className="text-lg text-zinc-300 leading-relaxed max-w-3xl">
                {project.description}
              </p>
            </div>

            {/* Meta Attributes Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 p-6 rounded-xl bg-zinc-900/50 border border-zinc-800/80 text-xs">
              {project.client_name && (
                <div>
                  <div className="font-mono text-zinc-500 uppercase mb-1">Client</div>
                  <div className="text-zinc-200 font-medium">{project.client_name}</div>
                </div>
              )}
              {project.year && (
                <div>
                  <div className="font-mono text-zinc-500 uppercase mb-1">Year</div>
                  <div className="text-zinc-200 font-medium">{project.year}</div>
                </div>
              )}
              {project.category && (
                <div>
                  <div className="font-mono text-zinc-500 uppercase mb-1">Category</div>
                  <div className="text-zinc-200 font-medium">{project.category}</div>
                </div>
              )}
            </div>

            {/* Cover Image */}
            {project.cover_image && (
              <div className="aspect-[16/9] rounded-xl overflow-hidden bg-zinc-900 border border-zinc-800">
                <img
                  src={project.cover_image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            )}

            {/* Case Study Sections */}
            <div className="space-y-8">
              {project.overview && (
                <div>
                  <h3 className="font-display font-bold text-lg text-white mb-2">
                    Project Overview
                  </h3>
                  <p className="text-zinc-400 text-sm sm:text-base leading-relaxed whitespace-pre-line">
                    {project.overview}
                  </p>
                </div>
              )}

              {project.challenge && (
                <div>
                  <h3 className="font-display font-bold text-lg text-white mb-2">
                    The Challenge
                  </h3>
                  <p className="text-zinc-400 text-sm sm:text-base leading-relaxed whitespace-pre-line">
                    {project.challenge}
                  </p>
                </div>
              )}

              {project.approach && (
                <div>
                  <h3 className="font-display font-bold text-lg text-white mb-2">
                    Our Approach
                  </h3>
                  <p className="text-zinc-400 text-sm sm:text-base leading-relaxed whitespace-pre-line">
                    {project.approach}
                  </p>
                </div>
              )}

              {project.solution && (
                <div>
                  <h3 className="font-display font-bold text-lg text-white mb-2">
                    Solution & Execution
                  </h3>
                  <p className="text-zinc-400 text-sm sm:text-base leading-relaxed whitespace-pre-line">
                    {project.solution}
                  </p>
                </div>
              )}

              {/* Only show results if explicitly provided */}
              {project.results && (
                <div className="p-6 rounded-xl bg-blue-950/20 border border-blue-900/40">
                  <h3 className="font-display font-bold text-base text-blue-400 mb-2">
                    Outcomes & Results
                  </h3>
                  <p className="text-zinc-300 text-sm leading-relaxed whitespace-pre-line">
                    {project.results}
                  </p>
                </div>
              )}
            </div>

            {/* Gallery images if present */}
            {project.gallery && project.gallery.length > 0 && (
              <div className="space-y-4">
                <h3 className="font-display font-bold text-lg text-white">
                  Visual Gallery
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.gallery.map((imgUrl, gIdx) => (
                    <div key={gIdx} className="rounded-lg overflow-hidden border border-zinc-800 bg-zinc-900 aspect-video">
                      <img
                        src={imgUrl}
                        alt={`${project.title} gallery ${gIdx + 1}`}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Modal Bottom Action */}
            <div className="pt-8 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-zinc-500 font-mono">
                Ready to build something similar?
              </div>
              <button
                onClick={() => {
                  onClose();
                  onStartProject();
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white bg-blue-600 hover:bg-blue-500 rounded-full transition-colors"
              >
                <span>START YOUR PROJECT</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
