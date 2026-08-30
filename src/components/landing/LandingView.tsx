import React from 'react';
import { ArrowRight, Code2, Palette, FileSpreadsheet, CheckCircle, ShieldCheck, Award, Sparkles, BookOpen } from 'lucide-react';
import { motion } from 'motion/react';

interface LandingViewProps {
  onStartExam: () => void;
}

export const LandingView: React.FC<LandingViewProps> = ({ onStartExam }) => {
  const subjects = [
    {
      id: 'html',
      title: 'HTML',
      questions: '20 Questions',
      marks: '20 Marks',
      desc: 'Elements, Document Structure, Attributes, Tags, Forms & Tables',
      icon: Code2,
      codePreview: '<!DOCTYPE html>\n<html>\n  <head><title>Page</title></head>\n  <body><h1>Heading</h1></body>\n</html>',
      badge: 'Questions 1–20',
      badgeColor: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
      borderAccent: 'hover:border-amber-500/40',
    },
    {
      id: 'css',
      title: 'Basic CSS',
      questions: '20 Questions',
      marks: '20 Marks',
      desc: 'Selectors, Properties, Colors, Typography, Spacing, Classes & IDs',
      icon: Palette,
      codePreview: '/* Basic Styling */\n.header {\n  color: #10b981;\n  text-align: center;\n  margin: 16px 0;\n}',
      badge: 'Questions 21–40',
      badgeColor: 'text-sky-400 bg-sky-500/10 border-sky-500/20',
      borderAccent: 'hover:border-sky-500/40',
    },
    {
      id: 'excel',
      title: 'Microsoft Excel',
      questions: '20 Questions',
      marks: '20 Marks',
      desc: 'Workbooks, Cells, Formulas, Functions (=SUM, =IF), Sorting & Filters',
      icon: FileSpreadsheet,
      codePreview: '=SUM(A1:A5)\n=IF(B2>=40, "Pass", "Fail")\n=F3/K3*100\n[Sort A to Z | Filter Data]',
      badge: 'Questions 41–60',
      badgeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
      borderAccent: 'hover:border-emerald-500/40',
    },
  ];

  return (
    <div className="relative min-h-[calc(100vh-4rem)] flex flex-col justify-between overflow-hidden">
      {/* Background Subtle Grid & Ambient Glow */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#10b98108_1px,transparent_1px),linear-gradient(to_bottom,#10b98108_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      <main className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-10 pb-16">
        {/* Brand Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex justify-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-[#0E1712] px-3.5 py-1 text-xs font-semibold tracking-wider text-emerald-400 uppercase">
            <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
            <span>Sami Gabol • Examination Portal</span>
          </div>
        </motion.div>

        {/* Hero Title */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-6 text-center"
        >
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-100 uppercase">
            Final Skills Assessment
          </h1>
          <p className="mt-3 text-base sm:text-lg font-medium text-emerald-400/90 tracking-wide">
            HTML • Basic CSS • Microsoft Excel
          </p>
          <p className="mt-4 mx-auto max-w-2xl text-sm sm:text-base text-slate-400 leading-relaxed">
            Test your knowledge across HTML, Basic CSS, and Microsoft Excel with this 60-question final assessment.
          </p>
        </motion.div>

        {/* 3 Strong Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-10 grid grid-cols-3 gap-3 sm:gap-6 max-w-xl mx-auto"
        >
          <div className="rounded-xl border border-[#1C2B22] bg-[#0E1612]/90 p-4 sm:p-5 text-center transition-all hover:border-emerald-500/30 shadow-sm">
            <span className="block text-2xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
              60
            </span>
            <span className="mt-1 block text-xs sm:text-sm font-medium text-slate-400 uppercase tracking-wide">
              Questions
            </span>
          </div>

          <div className="rounded-xl border border-[#1C2B22] bg-[#0E1612]/90 p-4 sm:p-5 text-center transition-all hover:border-emerald-500/30 shadow-sm">
            <span className="block text-2xl sm:text-4xl font-extrabold text-emerald-400 tracking-tight">
              3
            </span>
            <span className="mt-1 block text-xs sm:text-sm font-medium text-slate-400 uppercase tracking-wide">
              Subjects
            </span>
          </div>

          <div className="rounded-xl border border-[#1C2B22] bg-[#0E1612]/90 p-4 sm:p-5 text-center transition-all hover:border-emerald-500/30 shadow-sm">
            <span className="block text-2xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
              60
            </span>
            <span className="mt-1 block text-xs sm:text-sm font-medium text-slate-400 uppercase tracking-wide">
              Marks
            </span>
          </div>
        </motion.div>

        {/* Primary CTA */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-8 flex flex-col items-center gap-2.5"
        >
          <button
            id="start-exam-hero-btn"
            onClick={onStartExam}
            className="group relative inline-flex items-center gap-3 rounded-xl bg-emerald-500 px-8 py-4 text-sm sm:text-base font-bold text-[#06120B] shadow-lg shadow-emerald-500/20 hover:bg-emerald-400 active:scale-[0.98] transition-all focus:outline-none focus:ring-4 focus:ring-emerald-500/30 cursor-pointer"
          >
            <span>START FINAL EXAM</span>
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </button>
          <span className="text-[11px] font-medium text-slate-400 flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>Passcode Protected • Requires Instructor Access Key</span>
          </span>
        </motion.div>

        {/* Subject Modules Representation */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-14 sm:mt-18"
        >
          <div className="flex items-center justify-between mb-5 px-1">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Exam Curriculum & Modules
            </h2>
            <span className="text-xs text-slate-500">1 Mark Per Question • Single Correct Answer</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {subjects.map((sub) => {
              const Icon = sub.icon;
              return (
                <div
                  key={sub.id}
                  className={`rounded-2xl border border-[#1A261F] bg-[#0C130F]/90 p-5 flex flex-col justify-between transition-all duration-300 ${sub.borderAccent} shadow-sm`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#142018] border border-[#233529]">
                        <Icon className="h-5 w-5 text-emerald-400" />
                      </div>
                      <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${sub.badgeColor}`}>
                        {sub.badge}
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-bold text-slate-100">{sub.title}</h3>
                    <p className="mt-1 text-xs text-slate-400 leading-relaxed">{sub.desc}</p>
                  </div>

                  <div className="mt-5">
                    {/* Safe Code Snippet Window */}
                    <div className="rounded-lg bg-[#070B09] border border-[#16211A] p-3 text-[11px] font-mono text-emerald-400/90 overflow-x-auto select-none">
                      <pre className="leading-5 whitespace-pre-wrap">{sub.codePreview}</pre>
                    </div>

                    <div className="mt-3 flex items-center justify-between text-xs text-slate-400 pt-3 border-t border-[#16211A]">
                      <span className="font-semibold text-slate-300">{sub.questions}</span>
                      <span className="text-emerald-400 font-semibold">{sub.marks}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Assessment Integrity Notice */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-12 rounded-xl border border-[#17231C] bg-[#0A100D] p-4 text-xs text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-3"
        >
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
            <span>Questions are written in <strong>Roman Urdu</strong> with technical syntax in <strong>English</strong>.</span>
          </div>
          <div className="flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-slate-400" />
            <span className="text-slate-400">Total duration recommended: 45–60 mins</span>
          </div>
        </motion.div>
      </main>
    </div>
  );
};
