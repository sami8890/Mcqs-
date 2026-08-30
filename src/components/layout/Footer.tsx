import React from 'react';
import { ShieldCheck, CheckCircle2, Award } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="no-print w-full border-t border-[#16221B] bg-[#070B09] py-8 text-slate-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-950/80 border border-emerald-500/20 text-emerald-400 font-bold text-xs">
              SG
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-200 uppercase tracking-wider">
                SAMI GABOL — FINAL SKILLS ASSESSMENT
              </p>
              <p className="text-[11px] text-slate-500">
                HTML (20) • Basic CSS (20) • Microsoft Excel (20) • Total 60 Marks
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
              Verified Syllabus
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              Secure Evaluation
            </span>
            <span className="flex items-center gap-1.5">
              <Award className="h-3.5 w-3.5 text-emerald-400" />
              Official Certification
            </span>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-[#131D17] flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-500">
          <p>© {new Date().getFullYear()} Sami Gabol. All rights reserved.</p>
          <p>Language: Roman Urdu / Technical Terms: English</p>
        </div>
      </div>
    </footer>
  );
};
