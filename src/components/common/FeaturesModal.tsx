import React, { useState } from 'react';
import {
  X,
  Code2,
  Palette,
  FileSpreadsheet,
  Award,
  Sparkles,
  ShieldCheck,
  Clock,
  CheckCircle2,
  FileText,
  Zap,
  ArrowRight,
  Flame,
  Layers,
  Lock,
  Download,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ExamTrack } from '../../types';

interface FeaturesModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedTrack: ExamTrack;
  onSelectTrack: (track: ExamTrack) => void;
  onStartExam: () => void;
}

export const FeaturesModal: React.FC<FeaturesModalProps> = ({
  isOpen,
  onClose,
  selectedTrack,
  onSelectTrack,
  onStartExam,
}) => {
  const [activeTab, setActiveTab] = useState<'syllabus' | 'features' | 'certification'>('syllabus');

  if (!isOpen) return null;

  const standardSubjects = [
    {
      id: 'html',
      title: 'HTML5 Foundations',
      category: 'Module 1 • Markup & Semantics',
      range: 'Q 1 – 20',
      marks: '20 Marks',
      desc: 'Elements, document hierarchy, forms, semantic layouts, tables, and hyperlinks.',
      topics: ['Document Hierarchy', 'Forms & Inputs', 'Semantic HTML5', 'Tables & Hyperlinks'],
      icon: Code2,
      accent: 'text-amber-400',
      badge: 'bg-amber-500/10 text-amber-300 border-amber-500/20',
    },
    {
      id: 'css',
      title: 'CSS3 Core Styling',
      category: 'Module 2 • Styling & Layout',
      range: 'Q 21 – 40',
      marks: '20 Marks',
      desc: 'Selectors, specificity, color systems, typography, box model, margins, and borders.',
      topics: ['Class & ID Selectors', 'Box Model & Padding', 'Flex & Spacing Basics', 'Colors & Fonts'],
      icon: Palette,
      accent: 'text-sky-400',
      badge: 'bg-sky-500/10 text-sky-300 border-sky-500/20',
    },
    {
      id: 'excel',
      title: 'Microsoft Excel',
      category: 'Module 3 • Formulas & Data',
      range: 'Q 41 – 60',
      marks: '20 Marks',
      desc: 'Workbooks, cells, formulas (=SUM, =IF, =AVERAGE), data sorting, filtering, and referencing.',
      topics: ['Core Formulas', 'Logical Functions', 'Sorting & Filters', 'Cell References'],
      icon: FileSpreadsheet,
      accent: 'text-emerald-400',
      badge: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20',
    },
  ];

  const advancedSubjects = [
    {
      id: 'html-adv',
      title: 'Advanced HTML5 & APIs',
      category: 'Module 1 • Architecture & Accessibility',
      range: 'Q 1 – 20',
      marks: '20 Marks',
      desc: 'Canvas & SVG APIs, event propagation, Web Storage, ARIA trees, and client-side validation.',
      topics: ['Canvas & SVG APIs', 'Event Delegation', 'ARIA & Accessibility', 'Storage & Web APIs'],
      icon: Code2,
      accent: 'text-amber-400',
      badge: 'bg-amber-500/10 text-amber-300 border-amber-500/20',
    },
    {
      id: 'css-adv',
      title: 'Advanced CSS3 Architecture',
      category: 'Module 2 • Grid, Transforms & Variables',
      range: 'Q 21 – 40',
      marks: '20 Marks',
      desc: 'CSS Grid auto-fill/fit, 3D transforms, BEM methodology, animations, and CSS variables.',
      topics: ['CSS Grid & Subgrid', '3D Transforms & Keyframes', 'BEM & Specificity', 'CSS Variables & Themes'],
      icon: Palette,
      accent: 'text-sky-400',
      badge: 'bg-sky-500/10 text-sky-300 border-sky-500/20',
    },
    {
      id: 'excel-adv',
      title: 'Advanced Excel Analytics',
      category: 'Module 3 • Dynamic Arrays & Modeling',
      range: 'Q 41 – 60',
      marks: '20 Marks',
      desc: 'INDEX/MATCH, dynamic array formulas (FILTER, UNIQUE), XLOOKUP, and Pivot Table calculated fields.',
      topics: ['INDEX & MATCH Arrays', 'XLOOKUP & Nested IFs', 'FILTER / UNIQUE Formulas', 'Pivot Calculated Fields'],
      icon: FileSpreadsheet,
      accent: 'text-emerald-400',
      badge: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20',
    },
  ];

  const currentSubjects = selectedTrack === 'advanced' ? advancedSubjects : standardSubjects;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="relative z-10 w-full max-w-3xl max-h-[90vh] flex flex-col rounded-2xl bg-[#09120D] border border-emerald-900/40 shadow-2xl overflow-hidden text-slate-200"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 sm:p-5 border-b border-[#18281F] bg-[#070E0A]/90">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                <Layers className="h-4 w-4" />
              </div>
              <div>
                <h2 className="text-sm sm:text-base font-bold text-white uppercase tracking-wider">
                  Features & Curriculum Hub
                </h2>
                <p className="text-[11px] text-slate-400">
                  Comprehensive breakdown of portal capabilities, syllabus & certification.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Track Selector Bar & Navigation Tabs */}
          <div className="px-4 sm:px-5 pt-3 pb-2 border-b border-[#142219] bg-[#0A140E] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            {/* Track Switcher */}
            <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#060D09] border border-[#16271D]">
              <button
                type="button"
                onClick={() => onSelectTrack('standard')}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  selectedTrack === 'standard'
                    ? 'bg-emerald-500 text-black shadow-sm font-bold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Award className="h-3.5 w-3.5" />
                <span>Standard Track</span>
              </button>

              <button
                type="button"
                onClick={() => onSelectTrack('advanced')}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  selectedTrack === 'advanced'
                    ? 'bg-sky-400 text-black shadow-sm font-bold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Advanced Track</span>
              </button>
            </div>

            {/* Sub-tabs */}
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setActiveTab('syllabus')}
                className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  activeTab === 'syllabus'
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Syllabus
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('features')}
                className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  activeTab === 'features'
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Portal Features
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('certification')}
                className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  activeTab === 'certification'
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Certification
              </button>
            </div>
          </div>

          {/* Scrollable Content Body */}
          <div className="p-4 sm:p-6 overflow-y-auto max-h-[60vh] space-y-4">
            {/* TAB 1: SYLLABUS */}
            {activeTab === 'syllabus' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between pb-1">
                  <span className="text-xs text-slate-400 font-medium">
                    Showing syllabus for:{' '}
                    <strong className="text-white font-semibold uppercase">
                      {selectedTrack === 'advanced' ? 'Advanced Track (60 MCQs)' : 'Standard Track (60 MCQs)'}
                    </strong>
                  </span>
                  <span className="text-[11px] text-emerald-400 font-mono font-bold">20 MCQs Each</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {currentSubjects.map((sub) => {
                    const Icon = sub.icon;
                    return (
                      <div
                        key={sub.id}
                        className="rounded-xl border border-[#18281F] bg-[#0C1711] p-4 flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between mb-2.5">
                            <div className="p-2 rounded-lg bg-[#122018] border border-[#1E3225]">
                              <Icon className={`h-4 w-4 ${sub.accent}`} />
                            </div>
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${sub.badge}`}>
                              {sub.range}
                            </span>
                          </div>

                          <h3 className="text-sm font-bold text-white">{sub.title}</h3>
                          <p className="text-[11px] text-slate-300 mt-1 leading-relaxed">{sub.desc}</p>

                          <div className="mt-3 pt-2 border-t border-[#16271D] flex flex-wrap gap-1">
                            {sub.topics.map((t, idx) => (
                              <span
                                key={idx}
                                className="text-[9px] bg-[#111F17] text-slate-300 px-1.5 py-0.5 rounded border border-[#1C3023]"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="mt-3 pt-2 border-t border-[#16271D] flex items-center justify-between text-[11px]">
                          <span className="text-slate-400 font-medium">20 Questions</span>
                          <span className="text-emerald-400 font-mono font-bold">{sub.marks}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TAB 2: PORTAL FEATURES */}
            {activeTab === 'features' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-4 rounded-xl bg-[#0C1711] border border-[#18281F] flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 shrink-0">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase">2.5 Mins Per Question</h4>
                    <p className="text-[11px] text-slate-300 mt-0.5 leading-relaxed">
                      Fair pacing timer allocated per question with automatic submission upon expiration.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#0C1711] border border-[#18281F] flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 shrink-0">
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase">Passcode Protected</h4>
                    <p className="text-[11px] text-slate-300 mt-0.5 leading-relaxed">
                      Official student PIN verification prevents unauthorized attempt submissions.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#0C1711] border border-[#18281F] flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 shrink-0">
                    <Zap className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase">Instant Auto-Grading</h4>
                    <p className="text-[11px] text-slate-300 mt-0.5 leading-relaxed">
                      Zero wait time. Detailed mistake breakdown, topic percentages, and answers review.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#0C1711] border border-[#18281F] flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 shrink-0">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase">Session Auto-Recovery</h4>
                    <p className="text-[11px] text-slate-300 mt-0.5 leading-relaxed">
                      Accidental tab closes or refreshes can be restored seamlessly with your answers saved.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: CERTIFICATION */}
            {activeTab === 'certification' && (
              <div className="space-y-3">
                <div className="p-4 rounded-xl bg-[#0C1711] border border-[#18281F] flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400">
                      <Award className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white uppercase">Verified Certificate of Achievement</h4>
                      <p className="text-xs text-slate-300 mt-0.5">
                        Issued upon scoring 50% or higher, verified by Sir Sami Gabol.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-bold">
                    <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      PNG Export
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-sky-500/20 text-sky-300 border border-sky-500/30">
                      PDF Ready
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="p-3 rounded-xl bg-[#0A140F] border border-[#18281F]">
                    <span className="block font-black text-amber-400 text-sm">85% – 100%</span>
                    <span className="text-[11px] text-slate-300 font-semibold mt-0.5 block">Pass with Distinction</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#0A140F] border border-[#18281F]">
                    <span className="block font-black text-sky-400 text-sm">70% – 84%</span>
                    <span className="text-[11px] text-slate-300 font-semibold mt-0.5 block">Pass with Merit</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#0A140F] border border-[#18281F]">
                    <span className="block font-black text-emerald-400 text-sm">50% – 69%</span>
                    <span className="text-[11px] text-slate-300 font-semibold mt-0.5 block">Standard Pass</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Footer Action */}
          <div className="p-3 sm:p-4 border-t border-[#18281F] bg-[#070E0A] flex items-center justify-between gap-3">
            <div className="text-xs text-slate-400">
              Selected:{' '}
              <strong className="text-white font-semibold uppercase">
                {selectedTrack === 'advanced' ? 'Advanced Track' : 'Standard Track'}
              </strong>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-3 py-1.5 rounded-xl bg-[#121E17] hover:bg-[#182A20] text-xs font-semibold text-slate-300 transition-colors cursor-pointer"
              >
                Close
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onStartExam();
                }}
                className={`flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  selectedTrack === 'advanced'
                    ? 'bg-sky-400 hover:bg-sky-300 text-black shadow-md shadow-sky-500/20'
                    : 'bg-emerald-500 hover:bg-emerald-400 text-black shadow-md shadow-emerald-500/20'
                }`}
              >
                <span>Start {selectedTrack === 'advanced' ? 'Advanced Track' : 'Standard Track'}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
