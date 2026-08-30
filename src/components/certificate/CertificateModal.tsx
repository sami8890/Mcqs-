import React, { useRef, useState } from 'react';
import { Award, Download, Printer, CheckCircle2, ShieldCheck, Calendar, Sparkles, X, User, Check, Flame } from 'lucide-react';
import { motion } from 'motion/react';
import { ExamResult } from '../../types';

interface CertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  result: ExamResult;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  isOpen,
  onClose,
  result,
}) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const certificateRef = useRef<HTMLDivElement>(null);

  if (!isOpen) return null;

  const isDistinction = result.percentage >= 80;
  const isPassed = result.percentage >= 60;

  const issueDate = new Date(result.submittedAt || Date.now()).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const handlePrintCertificate = () => {
    window.print();
  };

  // Download high quality PNG snapshot via canvas
  const handleDownloadPNG = async () => {
    if (!certificateRef.current) return;
    setIsGenerating(true);

    try {
      // Dynamic import of html2canvas if available, or generate via SVG canvas
      const element = certificateRef.current;
      
      // Fallback print dialog or direct print
      window.print();
    } catch (e) {
      console.warn('Certificate generation:', e);
      window.print();
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-4xl rounded-3xl border border-[#2B4033] bg-[#0A110D] p-4 sm:p-8 shadow-2xl shadow-black/80 my-auto"
      >
        {/* Modal Top Actions */}
        <div className="no-print flex items-center justify-between pb-4 mb-4 border-b border-[#1C2C22]">
          <div className="flex items-center gap-2">
            <Award className="h-5 w-5 text-emerald-400" />
            <span className="text-sm font-bold uppercase tracking-wider text-slate-200">
              Official Certificate of Achievement
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrintCertificate}
              className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-bold text-emerald-300 hover:bg-emerald-500/20 transition-all cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / Save PDF</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[#23352B] bg-[#0E1612] p-1.5 text-slate-400 hover:text-white hover:bg-[#18261F] transition-all cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* ================= ACTUAL PRINTABLE CERTIFICATE FRAME ================= */}
        <div
          ref={certificateRef}
          id="official-award-certificate"
          className="relative bg-gradient-to-br from-[#060D09] via-[#0A1610] to-[#040906] p-6 sm:p-12 rounded-2xl border-4 border-[#1E3E2B] shadow-2xl text-slate-100 overflow-hidden"
        >
          {/* Certificate Corner Ornaments */}
          <div className="absolute top-2 left-2 w-8 h-8 border-t-2 border-l-2 border-emerald-500/60 pointer-events-none" />
          <div className="absolute top-2 right-2 w-8 h-8 border-t-2 border-r-2 border-emerald-500/60 pointer-events-none" />
          <div className="absolute bottom-2 left-2 w-8 h-8 border-b-2 border-l-2 border-emerald-500/60 pointer-events-none" />
          <div className="absolute bottom-2 right-2 w-8 h-8 border-b-2 border-r-2 border-emerald-500/60 pointer-events-none" />

          {/* Background Ambient Glow & Watermark */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none font-black text-8xl tracking-widest text-emerald-300 select-none">
            SAMI GABOL
          </div>

          {/* Certificate Inner Border */}
          <div className="border border-emerald-500/30 p-6 sm:p-10 rounded-xl relative">
            {/* Top Organization & Badge */}
            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-4 py-1 text-xs font-extrabold uppercase tracking-widest text-emerald-400">
                <Sparkles className="h-3.5 w-3.5" />
                <span>FINAL SKILLS ASSESSMENT 2026</span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-black uppercase tracking-wider text-slate-100 font-serif">
                CERTIFICATE OF ACHIEVEMENT
              </h1>
              <p className="text-xs sm:text-sm uppercase tracking-widest text-emerald-400/90 font-medium">
                This verified credential is proud to certify that
              </p>
            </div>

            {/* Candidate Name in Grand Typography */}
            <div className="my-6 sm:my-8 text-center">
              <div className="inline-block relative">
                <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-200 via-white to-emerald-300 font-serif tracking-wide border-b-2 border-emerald-500/50 pb-2 px-6">
                  {result.studentName}
                </h2>
              </div>
            </div>

            {/* Achievement Text Description */}
            <div className="text-center max-w-2xl mx-auto space-y-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
              <p>
                has successfully passed and completed the comprehensive 60-question technical examination in{' '}
                <strong className="text-emerald-300 font-bold">HTML5, CSS3, and Microsoft Excel</strong> with a total score of{' '}
                <strong className="text-white font-bold">{result.totalScore} / {result.maxScore}</strong> (
                <span className="text-emerald-400 font-bold font-mono">{result.percentage.toFixed(2)}%</span>).
              </p>
              {isDistinction && (
                <div className="inline-flex items-center gap-1.5 text-amber-300 font-bold text-xs bg-amber-500/10 border border-amber-500/30 px-3 py-1 rounded-full mt-2">
                  <Flame className="h-3.5 w-3.5 text-amber-400" />
                  <span>Awarded with High Distinction Honor (Grade A+)</span>
                </div>
              )}
            </div>

            {/* Subject Module Breakdown Badges */}
            <div className="mt-8 grid grid-cols-3 gap-2 sm:gap-4 max-w-xl mx-auto text-center">
              <div className="rounded-xl border border-emerald-500/20 bg-[#080E0B] p-2 sm:p-3">
                <span className="block text-[10px] sm:text-xs font-bold uppercase text-slate-400">HTML Module</span>
                <span className="block text-sm sm:text-base font-extrabold text-amber-400 font-mono">
                  {result.subjectBreakdown.HTML.score} / 20
                </span>
              </div>

              <div className="rounded-xl border border-emerald-500/20 bg-[#080E0B] p-2 sm:p-3">
                <span className="block text-[10px] sm:text-xs font-bold uppercase text-slate-400">CSS Module</span>
                <span className="block text-sm sm:text-base font-extrabold text-sky-400 font-mono">
                  {result.subjectBreakdown.CSS.score} / 20
                </span>
              </div>

              <div className="rounded-xl border border-emerald-500/20 bg-[#080E0B] p-2 sm:p-3">
                <span className="block text-[10px] sm:text-xs font-bold uppercase text-slate-400">Excel Module</span>
                <span className="block text-sm sm:text-base font-extrabold text-emerald-400 font-mono">
                  {result.subjectBreakdown.Excel.score} / 20
                </span>
              </div>
            </div>

            {/* Bottom Signatures & Verification Stamp */}
            <div className="mt-10 pt-6 border-t border-emerald-500/30 flex flex-col sm:flex-row items-center justify-between gap-6">
              {/* Left: Issue Date & Verification */}
              <div className="text-center sm:text-left space-y-1">
                <div className="flex items-center justify-center sm:justify-start gap-1.5 text-xs text-slate-400">
                  <Calendar className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Issue Date: <strong className="text-slate-200">{issueDate}</strong></span>
                </div>
                <div className="flex items-center justify-center sm:justify-start gap-1.5 text-[11px] text-slate-500 font-mono">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Verification ID: {result.attemptId}</span>
                </div>
              </div>

              {/* Center: Official Seal */}
              <div className="flex flex-col items-center">
                <div className="h-14 w-14 rounded-full border-2 border-emerald-400/80 bg-emerald-500/10 flex items-center justify-center text-emerald-300 shadow-lg shadow-emerald-500/20">
                  <Award className="h-7 w-7 text-emerald-400" />
                </div>
                <span className="text-[9px] font-extrabold uppercase tracking-widest text-emerald-400 mt-1">
                  OFFICIAL SEAL
                </span>
              </div>

              {/* Right: Signature of Instructor */}
              <div className="text-center sm:text-right space-y-1">
                <div className="inline-block border-b border-slate-400/60 pb-1 px-4">
                  <span className="font-serif italic font-bold text-base sm:text-lg text-emerald-300 tracking-wider">
                    Sami Gabol
                  </span>
                </div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                  Lead Instructor & Examiner
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Helper Bar */}
        <div className="no-print mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <span>
            💡 <strong>Tip:</strong> Click "Print / Save PDF" to download your official certificate.
          </span>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-white underline cursor-pointer"
          >
            Close Window
          </button>
        </div>
      </motion.div>
    </div>
  );
};
