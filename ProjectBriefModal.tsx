import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowRight, ArrowLeft, Check, Send, MessageSquare } from 'lucide-react';
import { submitProjectInquiry } from '../services/supabase/inquiries';

interface ProjectBriefModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
}

const SERVICE_OPTIONS = [
  'Website',
  'Brand Identity',
  'Graphic Design',
  'Social Media',
  'Thumbnail Design',
  'AI & Automation',
  'Multiple Services',
  'Something Else'
];

const BUDGET_OPTIONS = [
  'Under ₹10,000',
  '₹10,000 – ₹25,000',
  '₹25,000 – ₹50,000',
  '₹50,000 – ₹1,00,000',
  '₹1,00,000+',
  "Let's discuss"
];

const TIMELINE_OPTIONS = [
  'Urgent — 1–2 Weeks',
  'Standard — 2–4 Weeks',
  'Planned — 1–2 Months',
  'Flexible'
];

export const ProjectBriefModal: React.FC<ProjectBriefModalProps> = ({
  isOpen,
  onClose,
  initialService
}) => {
  const [step, setStep] = useState<number>(1);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [projectDescription, setProjectDescription] = useState<string>('');
  const [customRequirement, setCustomRequirement] = useState<string>('');
  const [budget, setBudget] = useState<string>('');
  const [timeline, setTimeline] = useState<string>('');
  const [fullName, setFullName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [whatsapp, setWhatsapp] = useState<string>('');
  const [company, setCompany] = useState<string>('');

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');

  // Handle initial service preselection if provided
  useEffect(() => {
    if (initialService) {
      // Map service name if necessary
      const matched = SERVICE_OPTIONS.find(opt => 
        initialService.toLowerCase().includes(opt.toLowerCase()) || 
        opt.toLowerCase().includes(initialService.toLowerCase())
      );
      if (matched) {
        setSelectedServices([matched]);
      } else {
        setSelectedServices([initialService]);
      }
    }
  }, [initialService]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isSubmitting) onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, isSubmitting, onClose]);

  if (!isOpen) return null;

  const toggleService = (service: string) => {
    if (selectedServices.includes(service)) {
      setSelectedServices(selectedServices.filter((s) => s !== service));
    } else {
      setSelectedServices([...selectedServices, service]);
    }
  };

  const handleNext = () => {
    setErrorMessage('');
    if (step === 1 && selectedServices.length === 0) {
      setErrorMessage('Please select at least one option to proceed.');
      return;
    }
    if (step === 2 && !projectDescription.trim()) {
      setErrorMessage('Please provide a brief description of what you want to build.');
      return;
    }
    if (step === 4 && !budget) {
      setErrorMessage('Please select a budget range.');
      return;
    }
    if (step === 5 && !timeline) {
      setErrorMessage('Please select a preferred timeline.');
      return;
    }
    setStep((prev) => Math.min(prev + 1, 6));
  };

  const handleBack = () => {
    setErrorMessage('');
    setStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!fullName.trim() || !email.trim() || !whatsapp.trim()) {
      setErrorMessage('Please fill in your Full Name, Email, and WhatsApp number.');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await submitProjectInquiry({
        name: fullName.trim(),
        email: email.trim(),
        whatsapp: whatsapp.trim(),
        company: company.trim(),
        services: selectedServices,
        project_description: projectDescription.trim(),
        custom_requirement: customRequirement.trim(),
        budget,
        timeline
      });

      if (response.success) {
        setIsSuccess(true);
      } else {
        setErrorMessage(response.error || 'Failed to submit project brief. Please retry.');
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'An error occurred.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Generate URL encoded WhatsApp text for the continuation button
  const generateWhatsAppUrl = () => {
    const message = [
      `*New Project Brief — Matsya AI*`,
      `*Client:* ${fullName}`,
      company ? `*Company:* ${company}` : '',
      `*Email:* ${email}`,
      `*WhatsApp:* ${whatsapp}`,
      `*Services:* ${selectedServices.join(', ')}`,
      `*Budget:* ${budget}`,
      `*Timeline:* ${timeline}`,
      `\n*Project Overview:*`,
      projectDescription,
      customRequirement ? `\n*Custom Requirement:* ${customRequirement}` : ''
    ]
      .filter(Boolean)
      .join('\n');

    return `https://wa.me/919519676003?text=${encodeURIComponent(message)}`;
  };

  const resetForm = () => {
    setStep(1);
    setSelectedServices([]);
    setProjectDescription('');
    setCustomRequirement('');
    setBudget('');
    setTimeline('');
    setFullName('');
    setEmail('');
    setWhatsapp('');
    setCompany('');
    setIsSuccess(false);
    setErrorMessage('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => !isSubmitting && onClose()}
        className="fixed inset-0 bg-black/85 backdrop-blur-md"
      />

      {/* Modal Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 20 }}
        className="relative w-full max-w-2xl bg-[#0e0e12] border border-zinc-800 rounded-2xl shadow-2xl z-10 overflow-hidden my-auto"
      >
        {/* Top Navigation / Progress */}
        <div className="flex items-center justify-between px-6 sm:px-8 py-5 border-b border-zinc-800/80 bg-zinc-900/40">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono font-semibold uppercase tracking-widest text-blue-500">
              {isSuccess ? 'CONFIRMATION' : `STEP 0${step} / 06`}
            </span>
          </div>

          <button
            onClick={resetForm}
            className="p-1.5 text-zinc-400 hover:text-white rounded-md bg-zinc-800/50 border border-zinc-700/50 transition-colors"
            aria-label="Close project brief modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Progress bar */}
        {!isSuccess && (
          <div className="w-full bg-zinc-800/50 h-1">
            <div
              className="bg-blue-600 h-1 transition-all duration-300"
              style={{ width: `${(step / 6) * 100}%` }}
            />
          </div>
        )}

        {/* Content Container */}
        <div className="p-6 sm:p-10">
          {errorMessage && (
            <div className="mb-6 p-4 rounded-lg bg-red-950/40 border border-red-800/60 text-red-300 text-xs sm:text-sm">
              {errorMessage}
            </div>
          )}

          {/* SUCCESS SCREEN */}
          {isSuccess ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-6"
            >
              <div className="w-16 h-16 rounded-full bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-blue-400 mx-auto mb-6">
                <Check size={32} />
              </div>

              <h3 className="text-3xl font-display font-bold text-white mb-3 tracking-tight">
                BRIEF RECEIVED.
              </h3>

              <p className="text-zinc-300 text-base max-w-md mx-auto mb-8 leading-relaxed">
                I'll review your project requirements and get back to you shortly.
              </p>

              <div className="space-y-3 max-w-md mx-auto">
                <a
                  id="brief-continue-whatsapp-btn"
                  href={generateWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 text-sm font-semibold uppercase tracking-wider text-white bg-emerald-600 hover:bg-emerald-500 rounded-xl transition-all shadow-lg shadow-emerald-950/50"
                >
                  <MessageSquare size={18} />
                  <span>CONTINUE ON WHATSAPP →</span>
                </a>

                <button
                  onClick={resetForm}
                  className="w-full text-xs font-mono text-zinc-400 hover:text-white py-3 transition-colors"
                >
                  Back to website
                </button>
              </div>
            </motion.div>
          ) : (
            /* MULTI-STEP FORM */
            <div>
              {/* STEP 01: WHAT DO YOU NEED? */}
              {step === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-display font-bold text-white mb-2">
                      WHAT DO YOU NEED?
                    </h3>
                    <p className="text-zinc-400 text-sm">
                      Select one or multiple capabilities for this engagement.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {SERVICE_OPTIONS.map((option) => {
                      const isSelected = selectedServices.includes(option);
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => toggleService(option)}
                          className={`flex items-center justify-between p-4 rounded-xl text-left text-sm font-medium transition-all ${
                            isSelected
                              ? 'bg-blue-950/40 border border-blue-500 text-white shadow-sm'
                              : 'bg-zinc-900/50 border border-zinc-800 text-zinc-300 hover:border-zinc-700 hover:text-white'
                          }`}
                        >
                          <span>{option}</span>
                          <div
                            className={`w-5 h-5 rounded flex items-center justify-center border transition-colors ${
                              isSelected
                                ? 'bg-blue-600 border-blue-500 text-white'
                                : 'border-zinc-700 bg-zinc-800'
                            }`}
                          >
                            {isSelected && <Check size={13} />}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* STEP 02: TELL ME ABOUT THE PROJECT */}
              {step === 2 && (
                <motion.div
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-display font-bold text-white mb-2">
                      TELL ME ABOUT THE PROJECT.
                    </h3>
                    <p className="text-zinc-400 text-sm">
                      Brief overview of your vision, objectives, or problems to solve.
                    </p>
                  </div>

                  <div className="pt-2">
                    <textarea
                      id="brief-project-description"
                      rows={5}
                      value={projectDescription}
                      onChange={(e) => setProjectDescription(e.target.value)}
                      placeholder="Tell me what you're trying to build, improve or solve."
                      className="w-full p-4 rounded-xl bg-zinc-900/70 border border-zinc-800 text-white placeholder:text-zinc-600 focus:outline-none focus:border-blue-500 text-sm leading-relaxed"
                    />
                  </div>
                </motion.div>
              )}

              {/* STEP 03: CUSTOM REQUIREMENT */}
              {step === 3 && (
                <motion.div
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-display font-bold text-white mb-2">
                      IS THERE ANYTHING SPECIFIC YOU WANT BUILT?
                    </h3>
                    <p className="text-zinc-400 text-sm">
                      Open field for any specific features, technical constraints, or reference ideas. (Optional)
                    </p>
                  </div>

                  <div className="pt-2">
                    <textarea
                      id="brief-custom-requirement"
                      rows={5}
                      value={customRequirement}
                      onChange={(e) => setCustomRequirement(e.target.value)}
                      placeholder="Describe exactly what you need. You can mention features, references, problems, ideas or anything else."
                      className="w-full p-4 rounded-xl bg-zinc-900/70 border border-zinc-800 text-white placeholder:text-zinc-600 focus:outline-none focus:border-blue-500 text-sm leading-relaxed"
                    />
                  </div>
                </motion.div>
              )}

              {/* STEP 04: BUDGET */}
              {step === 4 && (
                <motion.div
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-display font-bold text-white mb-2">
                      ESTIMATED BUDGET
                    </h3>
                    <p className="text-zinc-400 text-sm">
                      Helps us calibrate scope and technical depth accurately.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {BUDGET_OPTIONS.map((opt) => {
                      const isSelected = budget === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setBudget(opt)}
                          className={`p-4 rounded-xl text-left text-sm font-medium font-mono transition-all ${
                            isSelected
                              ? 'bg-blue-950/40 border border-blue-500 text-white shadow-sm'
                              : 'bg-zinc-900/50 border border-zinc-800 text-zinc-300 hover:border-zinc-700 hover:text-white'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* STEP 05: TIMELINE */}
              {step === 5 && (
                <motion.div
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-display font-bold text-white mb-2">
                      DESIRED TIMELINE
                    </h3>
                    <p className="text-zinc-400 text-sm">
                      When do you need this delivered or deployed?
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {TIMELINE_OPTIONS.map((opt) => {
                      const isSelected = timeline === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setTimeline(opt)}
                          className={`p-4 rounded-xl text-left text-sm font-medium transition-all ${
                            isSelected
                              ? 'bg-blue-950/40 border border-blue-500 text-white shadow-sm'
                              : 'bg-zinc-900/50 border border-zinc-800 text-zinc-300 hover:border-zinc-700 hover:text-white'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* STEP 06: CONTACT */}
              {step === 6 && (
                <motion.div
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-display font-bold text-white mb-2">
                      YOUR CONTACT DETAILS
                    </h3>
                    <p className="text-zinc-400 text-sm">
                      We'll follow up directly to review your project brief.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4 pt-2">
                    <div>
                      <label className="block text-xs font-mono uppercase text-zinc-400 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="brief-contact-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Satyam Pandey"
                        className="w-full px-4 py-3 rounded-lg bg-zinc-900/80 border border-zinc-800 text-white placeholder:text-zinc-600 focus:outline-none focus:border-blue-500 text-sm"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-mono uppercase text-zinc-400 mb-1.5">
                          Email *
                        </label>
                        <input
                          id="brief-contact-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="client@brand.com"
                          className="w-full px-4 py-3 rounded-lg bg-zinc-900/80 border border-zinc-800 text-white placeholder:text-zinc-600 focus:outline-none focus:border-blue-500 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-mono uppercase text-zinc-400 mb-1.5">
                          WhatsApp Number *
                        </label>
                        <input
                          id="brief-contact-whatsapp"
                          type="tel"
                          required
                          value={whatsapp}
                          onChange={(e) => setWhatsapp(e.target.value)}
                          placeholder="+91 9876543210"
                          className="w-full px-4 py-3 rounded-lg bg-zinc-900/80 border border-zinc-800 text-white placeholder:text-zinc-600 focus:outline-none focus:border-blue-500 text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-mono uppercase text-zinc-400 mb-1.5">
                        Company / Brand (Optional)
                      </label>
                      <input
                        id="brief-contact-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Venture or Studio Name"
                        className="w-full px-4 py-3 rounded-lg bg-zinc-900/80 border border-zinc-800 text-white placeholder:text-zinc-600 focus:outline-none focus:border-blue-500 text-sm"
                      />
                    </div>
                  </form>
                </motion.div>
              )}

              {/* Bottom Step Controls */}
              <div className="pt-8 mt-8 border-t border-zinc-800/80 flex items-center justify-between">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={handleBack}
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-400 hover:text-white px-4 py-2.5 rounded-lg transition-colors"
                  >
                    <ArrowLeft size={14} />
                    <span>Back</span>
                  </button>
                ) : (
                  <div />
                )}

                {step < 6 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white bg-blue-600 hover:bg-blue-500 rounded-full transition-colors"
                  >
                    <span>Continue</span>
                    <ArrowRight size={14} />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2 px-8 py-3.5 text-xs font-semibold uppercase tracking-wider text-white bg-blue-600 hover:bg-blue-500 rounded-full transition-colors disabled:opacity-50 shadow-lg shadow-blue-600/20"
                  >
                    {isSubmitting ? (
                      <span>TRANSMITTING BRIEF...</span>
                    ) : (
                      <>
                        <span>SEND PROJECT BRIEF</span>
                        <Send size={14} />
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
