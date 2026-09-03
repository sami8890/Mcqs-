import React from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  Award,
  Lock,
  Database,
  Terminal,
  Sparkles,
  Layers,
  FileSpreadsheet,
  Code2,
} from 'lucide-react';

interface FooterProps {
  onOpenAdmin?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAdmin }) => {
  return (
    <footer className="no-print w-full border-t border-[#18281F] bg-[#050907] text-slate-400">
      {/* Top Banner Feature Ribbon */}
      <div className="border-b border-[#121E17] bg-[#08100C]/70 py-3">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-slate-300 font-medium text-[11px] sm:text-xs">
              Live Cloud Evaluation & Instant Certificate Verification Active
            </span>
          </div>

          <div className="flex items-center gap-4 text-[11px] text-slate-400">
            <span className="flex items-center gap-1">
              <Database className="h-3 w-3 text-emerald-400" />
              Firebase Firestore Encrypted
            </span>
            <span className="hidden sm:inline text-slate-600">•</span>
            <span className="hidden sm:flex items-center gap-1">
              <Lock className="h-3 w-3 text-emerald-400" />
              Passcode Protected Assessment
            </span>
          </div>
        </div>
      </div>

      {/* Main Footer Body */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Column 1: Brand & Instructor Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-900/90 to-emerald-950 border border-emerald-500/30 text-emerald-400 font-black text-sm shadow-lg shadow-emerald-950/60">
                SG
              </div>
              <div>
                <h3 className="text-sm font-bold text-white tracking-wider uppercase">
                  Sami Gabol Skills Assessment Portal
                </h3>
                <p className="text-xs text-emerald-400 font-medium">
                  Official Technical Evaluation & Certification Platform
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-md">
              A comprehensive competency assessment created by <strong className="text-slate-200 font-semibold">Sir Sami Gabol</strong> to rigorously evaluate student mastery across modern semantic HTML, responsive CSS styling, and professional Microsoft Excel data operations.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-950/40 border border-emerald-500/20 text-[11px] text-emerald-300">
                <Code2 className="h-3.5 w-3.5 text-emerald-400" />
                HTML5 & CSS3
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-950/40 border border-emerald-500/20 text-[11px] text-emerald-300">
                <FileSpreadsheet className="h-3.5 w-3.5 text-emerald-400" />
                Microsoft Excel
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-950/40 border border-emerald-500/20 text-[11px] text-emerald-300">
                <Award className="h-3.5 w-3.5 text-emerald-400" />
                Verified Certificate
              </div>
            </div>
          </div>

          {/* Column 2: Assessment Tracks */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
              <Layers className="h-3.5 w-3.5 text-emerald-400" />
              Assessment Tracks
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 mt-0.5 shrink-0" />
                <div>
                  <span className="text-slate-200 font-medium">Standard Foundation</span>
                  <p className="text-[11px] text-slate-500">60 Questions • HTML, Basic CSS & Core Excel</p>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Sparkles className="h-3.5 w-3.5 text-sky-400 mt-0.5 shrink-0" />
                <div>
                  <span className="text-sky-300 font-medium">Advanced Master Track</span>
                  <p className="text-[11px] text-slate-500">60 Complex MCQs • Deep logic & Formulas</p>
                </div>
              </li>
              <li className="text-[11px] text-slate-500 pt-1">
                2.5 Minutes Allocated Per Question with Review Panel.
              </li>
            </ul>
          </div>

          {/* Column 3: Administration & Security */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              Instructor & Storage
            </h4>
            <p className="text-xs text-slate-400">
              Candidate test submissions are saved securely to Google Cloud Firestore with tamper-proof certificate hashes.
            </p>

            {onOpenAdmin && (
              <button
                onClick={onOpenAdmin}
                className="w-full mt-2 px-3 py-2 rounded-xl bg-emerald-950/60 hover:bg-emerald-900/60 border border-emerald-500/30 text-emerald-300 hover:text-white text-xs font-semibold flex items-center justify-center gap-1.5 shadow transition-all active:scale-[0.98]"
              >
                <Terminal className="h-3.5 w-3.5 text-emerald-400" />
                Instructor Admin Hub
              </button>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-6 border-t border-[#121E17] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Sami Gabol. All rights reserved.</p>
          <div className="flex items-center gap-4 text-[11px]">
            <span>Language: Roman Urdu / Technical Terms: English</span>
            <span>•</span>
            <span className="text-emerald-500">Passing Threshold: 60%</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

