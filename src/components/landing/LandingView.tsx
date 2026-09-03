import React from 'react';
import {
  ArrowRight,
  Award,
  Zap,
  Clock,
  Lock,
  Sparkles,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useAuth } from '../../context/AuthContext';
import { AsteroidField } from './AsteroidField';
import { ExamTrack } from '../../types';

interface LandingViewProps {
  onStartExam: () => void;
  onOpenAuthModal?: () => void;
  onNavigateToDashboard?: () => void;
  selectedTrack?: ExamTrack;
  onSelectTrack?: (track: ExamTrack) => void;
  onOpenFeatures?: () => void;
}

export const LandingView: React.FC<LandingViewProps> = ({
  onStartExam,
  onOpenAuthModal,
  onNavigateToDashboard,
  selectedTrack = 'standard',
  onSelectTrack,
  onOpenFeatures,
}) => {
  const { user } = useAuth();
  const isAdvanced = selectedTrack === 'advanced';

  return (
    <div className="relative min-h-[calc(100vh-3.5rem)] flex flex-col justify-center items-center overflow-x-hidden bg-[#060B08] px-4 py-8 sm:py-12">
      {/* Dynamic Meteor Canvas Effects */}
      <AsteroidField />

      {/* Ambient Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-gradient-to-b from-emerald-500/12 via-emerald-600/4 to-transparent blur-3xl pointer-events-none rounded-full" />
      <div className="absolute inset-0 bg-[radial-gradient(#15261d_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-60 pointer-events-none" />

      {/* Main Centered Content */}
      <main className="relative z-10 w-full max-w-md flex flex-col items-center text-center">
        {/* Official Portal Pill */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-950/50 px-3.5 py-1 text-[11px] font-medium text-emerald-300 shadow-sm backdrop-blur-md"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span>Official Examination Portal • Sir Sami Gabol</span>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.05, ease: 'easeOut' }}
          className="mt-4 text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white uppercase"
        >
          Final Skills Assessment
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1, ease: 'easeOut' }}
          className="mt-2 text-xs sm:text-sm text-slate-400 max-w-sm leading-relaxed"
        >
          60 Technical MCQs • HTML5, CSS3 & Microsoft Excel • Instant Grading & Verified Certificate
        </motion.p>

        {/* =========================================================================
            CLEAN ASSESSMENT CARD
            ========================================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15, ease: 'easeOut' }}
          className="mt-6 w-full rounded-2xl bg-[#0A130E]/90 border border-[#182C20] shadow-2xl backdrop-blur-xl p-4 sm:p-5 relative overflow-hidden"
        >
          {/* Subtle Accent Glow */}
          <div
            className={`absolute top-0 right-0 w-36 h-36 rounded-full blur-2xl pointer-events-none transition-colors duration-300 ${
              isAdvanced ? 'bg-sky-500/10' : 'bg-emerald-500/10'
            }`}
          />

          {/* Track Switcher Segmented Toggle */}
          <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#050A07] border border-[#13231A]">
            <button
              type="button"
              onClick={() => onSelectTrack && onSelectTrack('standard')}
              className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                !isAdvanced
                  ? 'bg-emerald-500 text-black shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Award className="h-3.5 w-3.5" />
              <span>Standard Track</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectTrack && onSelectTrack('advanced')}
              className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                isAdvanced
                  ? 'bg-sky-400 text-black shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Advanced Track</span>
            </button>
          </div>

          {/* Subject Modules Strip */}
          <div className="mt-3.5 py-2 px-3 rounded-xl bg-[#0C1711] border border-[#16271D] flex items-center justify-between text-[11px] text-slate-300">
            <span className="font-semibold text-slate-200">HTML5 • CSS3 • MS Excel</span>
            <span className="text-[10px] font-mono text-emerald-400 font-bold bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-500/30">
              60 MCQs
            </span>
          </div>

          {/* Primary Action Button */}
          <div className="mt-3.5 flex items-center gap-2">
            <button
              id="start-exam-hero-btn"
              type="button"
              onClick={onStartExam}
              className={`flex-1 inline-flex items-center justify-center gap-2 rounded-xl h-11 px-4 text-xs sm:text-sm font-bold uppercase tracking-wide transition-all cursor-pointer active:scale-[0.98] ${
                isAdvanced
                  ? 'bg-sky-400 hover:bg-sky-300 text-black shadow-md shadow-sky-500/20'
                  : 'bg-emerald-500 hover:bg-emerald-400 text-black shadow-md shadow-emerald-500/20'
              }`}
            >
              <Zap className="h-4 w-4 fill-current" />
              <span>{isAdvanced ? 'Start Advanced Track' : 'Start Standard Track'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            {onOpenFeatures && (
              <button
                type="button"
                onClick={onOpenFeatures}
                title="View syllabus & rules"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl h-11 px-3.5 bg-[#111F17] hover:bg-[#16291F] border border-[#1F3526] text-slate-200 text-xs font-semibold transition-colors cursor-pointer shrink-0"
              >
                <Layers className="h-4 w-4 text-emerald-400" />
                <span className="hidden xs:inline">Details</span>
              </button>
            )}
          </div>
        </motion.div>

        {/* =========================================================================
            SPECS BADGES (3 Clean Micro Pills)
            ========================================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2, ease: 'easeOut' }}
          className="mt-5 w-full grid grid-cols-3 gap-2 text-center"
        >
          <div className="py-2 px-2 rounded-xl bg-[#09130E] border border-[#16271D] flex flex-col items-center justify-center">
            <Clock className="h-3.5 w-3.5 text-emerald-400 mb-0.5" />
            <span className="text-[10px] text-slate-400 font-medium">Time Limit</span>
            <span className="text-[11px] font-bold text-slate-200">2.5 Min / Q</span>
          </div>

          <div className="py-2 px-2 rounded-xl bg-[#09130E] border border-[#16271D] flex flex-col items-center justify-center">
            <Lock className="h-3.5 w-3.5 text-emerald-400 mb-0.5" />
            <span className="text-[10px] text-slate-400 font-medium">Protection</span>
            <span className="text-[11px] font-bold text-slate-200">PIN Passcode</span>
          </div>

          <div className="py-2 px-2 rounded-xl bg-[#09130E] border border-[#16271D] flex flex-col items-center justify-center">
            <Award className="h-3.5 w-3.5 text-amber-400 mb-0.5" />
            <span className="text-[10px] text-slate-400 font-medium">Certification</span>
            <span className="text-[11px] font-bold text-slate-200">Instant PNG</span>
          </div>
        </motion.div>
      </main>
    </div>
  );
};
