import React, { useRef, useState, useEffect } from 'react';
import { Award, Download, Printer, CheckCircle2, ShieldCheck, Calendar, Sparkles, X, User, Check, Flame, Image as ImageIcon, Palette, CheckCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { toPng } from 'html-to-image';
import { ExamResult } from '../../types';

interface CertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  result: ExamResult;
}

export type CertificateTheme = 'ivory-gold' | 'obsidian-dark';

export const CertificateModal: React.FC<CertificateModalProps> = ({
  isOpen,
  onClose,
  result,
}) => {
  const [certTheme, setCertTheme] = useState<CertificateTheme>('ivory-gold');
  const [isDownloadingPNG, setIsDownloadingPNG] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const certificateRef = useRef<HTMLDivElement>(null);

  // Trigger celebration confetti when modal opens
  useEffect(() => {
    if (!isOpen) return;

    // Multi-stage celebratory confetti explosion
    const count = 200;
    const defaults = {
      origin: { y: 0.7 },
      zIndex: 9999,
    };

    function fire(particleRatio: number, opts: confetti.Options) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio),
      });
    }

    fire(0.25, {
      spread: 26,
      startVelocity: 55,
      colors: ['#10B981', '#34D399', '#FBBF24', '#F59E0B'],
    });
    fire(0.2, {
      spread: 60,
      colors: ['#10B981', '#6EE7B7', '#FCD34D', '#FFFFFF'],
    });
    fire(0.35, {
      spread: 100,
      decay: 0.91,
      scalar: 0.8,
      colors: ['#059669', '#34D399', '#D97706', '#E5E7EB'],
    });
    fire(0.1, {
      spread: 120,
      startVelocity: 25,
      decay: 0.92,
      scalar: 1.2,
      colors: ['#FBBF24', '#10B981', '#3B82F6'],
    });
    fire(0.1, {
      spread: 120,
      startVelocity: 45,
      colors: ['#10B981', '#F59E0B', '#FFFFFF'],
    });
  }, [isOpen]);

  if (!isOpen) return null;

  const isDistinction = result.percentage >= 80;
  const issueDate = new Date(result.submittedAt || Date.now()).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const sanitizedStudentName = result.studentName.replace(/[^a-zA-Z0-9_-]/g, '_') || 'Student';
  const fileName = `Sami_Gabol_Certificate_${sanitizedStudentName}_${result.attemptId.slice(0, 8)}.png`;

  // Print Certificate handler with cross-device color preservation
  const handlePrintCertificate = () => {
    window.print();
  };

  // High-Resolution 2x PNG Generation and Instant Download
  const handleDownloadPNG = async () => {
    if (!certificateRef.current || isDownloadingPNG) return;
    setIsDownloadingPNG(true);
    setDownloadSuccess(false);

    try {
      // Small pause to ensure rendering stability
      await new Promise((resolve) => setTimeout(resolve, 150));

      const dataUrl = await toPng(certificateRef.current, {
        cacheBust: true,
        pixelRatio: 2.5, // 2.5x retina crisp resolution
        quality: 1.0,
        backgroundColor: certTheme === 'ivory-gold' ? '#FCFBF7' : '#070E0A',
        style: {
          transform: 'none',
          boxShadow: 'none',
        },
      });

      const link = document.createElement('a');
      link.download = fileName;
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 4000);
    } catch (err) {
      console.error('PNG export failed:', err);
      // Fallback to print
      window.print();
    } finally {
      setIsDownloadingPNG(false);
    }
  };

  const isIvory = certTheme === 'ivory-gold';

  return (
    <div className="certificate-modal-overlay fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/85 backdrop-blur-md overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 25 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 25 }}
        transition={{ type: 'spring', damping: 24, stiffness: 280 }}
        className="certificate-modal-card relative w-full max-w-4xl rounded-3xl border border-[#2B4033] bg-[#0A110D] p-3 sm:p-6 md:p-8 shadow-2xl shadow-black/90 my-auto"
      >
        {/* Top Control Bar (Hidden during Print) */}
        <div className="no-print flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 pb-4 mb-4 border-b border-[#1C2C22]">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              <Award className="h-4 w-4" />
            </div>
            <div>
              <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-100 block">
                Official Certificate of Achievement
              </span>
              <span className="text-[11px] text-slate-400">
                Verified Candidate Transcript • {result.attemptId}
              </span>
            </div>
          </div>

          {/* Actions: Theme Switcher + PNG Download + Print + Close */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Theme Toggle Button */}
            <div className="flex items-center rounded-xl bg-[#060D09] p-1 border border-[#1B2B21]">
              <button
                type="button"
                onClick={() => setCertTheme('ivory-gold')}
                title="Parchment Ivory & Gold Paper Theme (Best for printing on white paper)"
                className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-bold transition-all cursor-pointer ${
                  isIvory
                    ? 'bg-amber-100 text-amber-950 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <div className="h-2.5 w-2.5 rounded-full bg-amber-400 border border-amber-600" />
                <span>Parchment Gold (Print)</span>
              </button>

              <button
                type="button"
                onClick={() => setCertTheme('obsidian-dark')}
                title="Obsidian Dark Emerald Theme (Best for digital screens & dark mode)"
                className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-bold transition-all cursor-pointer ${
                  !isIvory
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <div className="h-2.5 w-2.5 rounded-full bg-emerald-400 border border-emerald-200" />
                <span>Obsidian Dark</span>
              </button>
            </div>

            {/* PNG Download Button */}
            <button
              type="button"
              id="download-cert-png-btn"
              onClick={handleDownloadPNG}
              disabled={isDownloadingPNG}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#06120B] px-3.5 py-2 text-xs font-bold transition-all shadow-md shadow-emerald-500/20 active:scale-95 cursor-pointer disabled:opacity-50"
            >
              {isDownloadingPNG ? (
                <>
                  <div className="h-3.5 w-3.5 border-2 border-emerald-950 border-t-transparent rounded-full animate-spin" />
                  <span>Saving PNG...</span>
                </>
              ) : downloadSuccess ? (
                <>
                  <CheckCheck className="h-3.5 w-3.5 text-emerald-950" />
                  <span>Saved!</span>
                </>
              ) : (
                <>
                  <Download className="h-3.5 w-3.5" />
                  <span>Download PNG</span>
                </>
              )}
            </button>

            {/* Print / Save PDF Button */}
            <button
              type="button"
              id="print-cert-btn"
              onClick={handlePrintCertificate}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-500/40 bg-[#121E17] px-3.5 py-2 text-xs font-bold text-emerald-300 hover:bg-emerald-500/20 transition-all cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / PDF</span>
            </button>

            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[#23352B] bg-[#0E1612] p-2 text-slate-400 hover:text-white hover:bg-[#18261F] transition-all cursor-pointer ml-auto md:ml-0"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* =========================================================================
            THE ACTUAL HIGH-DEFINITION PRINTABLE / EXPORTABLE CERTIFICATE
            ========================================================================= */}
        <div
          ref={certificateRef}
          id="official-award-certificate"
          style={{
            backgroundColor: isIvory ? '#FCFBF7' : '#060D09',
            color: isIvory ? '#0F1E16' : '#F1F5F9',
            borderColor: isIvory ? '#C59B27' : '#1E3E2B',
            printColorAdjust: 'exact',
            WebkitPrintColorAdjust: 'exact',
          }}
          className={`relative p-5 sm:p-8 md:p-12 rounded-2xl border-4 shadow-2xl overflow-hidden transition-colors duration-200 ${
            isIvory
              ? 'bg-[#FCFBF7] text-[#0F1E16] border-[#C59B27]'
              : 'bg-gradient-to-br from-[#060D09] via-[#0A1610] to-[#040906] text-slate-100 border-[#1E3E2B]'
          }`}
        >
          {/* Holographic Gold Shimmer Sweep Overlay (Trending Animation Effect) */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl no-print">
            <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-20 animate-shimmer-sweep" />
          </div>

          {/* Corner Ornaments */}
          <div
            className={`absolute top-2.5 left-2.5 w-8 h-8 border-t-2 border-l-2 pointer-events-none ${
              isIvory ? 'border-[#C59B27]' : 'border-emerald-500/70'
            }`}
          />
          <div
            className={`absolute top-2.5 right-2.5 w-8 h-8 border-t-2 border-r-2 pointer-events-none ${
              isIvory ? 'border-[#C59B27]' : 'border-emerald-500/70'
            }`}
          />
          <div
            className={`absolute bottom-2.5 left-2.5 w-8 h-8 border-b-2 border-l-2 pointer-events-none ${
              isIvory ? 'border-[#C59B27]' : 'border-emerald-500/70'
            }`}
          />
          <div
            className={`absolute bottom-2.5 right-2.5 w-8 h-8 border-b-2 border-r-2 pointer-events-none ${
              isIvory ? 'border-[#C59B27]' : 'border-emerald-500/70'
            }`}
          />

          {/* Background Ambient Seal Watermark */}
          <div className="absolute inset-0 flex items-center justify-center opacity-[0.035] pointer-events-none font-black text-6xl sm:text-8xl tracking-widest uppercase select-none">
            SAMI GABOL
          </div>

          {/* Inner Border Frame */}
          <div
            style={{
              borderColor: isIvory ? 'rgba(197, 155, 39, 0.4)' : 'rgba(16, 185, 129, 0.3)',
            }}
            className="border p-4 sm:p-8 md:p-10 rounded-xl relative"
          >
            {/* Top Organization Header */}
            <div className="text-center space-y-2">
              <div
                style={{
                  backgroundColor: isIvory ? '#F4EDE0' : 'rgba(16, 185, 129, 0.12)',
                  borderColor: isIvory ? '#C59B27' : 'rgba(16, 185, 129, 0.4)',
                  color: isIvory ? '#78350F' : '#34D399',
                }}
                className="inline-flex items-center gap-2 rounded-full border px-4 py-1 text-xs font-extrabold uppercase tracking-widest"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>
                  {result.track === 'advanced'
                    ? 'ADVANCED MASTER TRACK • 2026'
                    : 'FINAL SKILLS ASSESSMENT • 2026'}
                </span>
              </div>

              <h1
                style={{
                  color: isIvory ? '#0D2818' : '#F8FAFC',
                }}
                className="text-2xl sm:text-4xl md:text-5xl font-black uppercase tracking-wider font-serif"
              >
                {result.track === 'advanced'
                  ? 'MASTER CERTIFICATE OF ACHIEVEMENT'
                  : 'CERTIFICATE OF ACHIEVEMENT'}
              </h1>
              <p
                style={{
                  color: isIvory ? '#854D0E' : '#34D399',
                }}
                className="text-xs sm:text-sm uppercase tracking-widest font-semibold"
              >
                This verified credential is proud to certify that
              </p>
            </div>

            {/* Candidate Name in Grand Typography */}
            <div className="my-5 sm:my-8 text-center">
              <div className="inline-block relative">
                <h2
                  style={{
                    color: isIvory ? '#063A1E' : '#E2E8F0',
                    borderBottomColor: isIvory ? '#C59B27' : '#10B981',
                  }}
                  className="text-2xl sm:text-4xl md:text-5xl font-black font-serif tracking-wide border-b-2 pb-2 px-6"
                >
                  {result.studentName}
                </h2>
              </div>
            </div>

            {/* Achievement Paragraph */}
            <div
              style={{
                color: isIvory ? '#273C30' : '#CBD5E1',
              }}
              className="text-center max-w-2xl mx-auto space-y-2 text-xs sm:text-sm leading-relaxed"
            >
              <p>
                has successfully passed and completed the rigorous {result.track === 'advanced' ? 'Advanced Master Tier' : 'comprehensive'} 60-question technical examination in{' '}
                <strong style={{ color: isIvory ? '#0A4A28' : '#6EE7B7' }} className="font-bold">
                  HTML5, CSS3, and Microsoft Excel
                </strong>{' '}
                with an overall score of{' '}
                <strong style={{ color: isIvory ? '#000000' : '#FFFFFF' }} className="font-bold">
                  {result.totalScore} / {result.maxScore}
                </strong>{' '}
                (
                <span
                  style={{ color: isIvory ? '#0A5C2F' : '#34D399' }}
                  className="font-bold font-mono"
                >
                  {result.percentage.toFixed(2)}%
                </span>
                ).
              </p>

              {isDistinction && (
                <div
                  style={{
                    backgroundColor: isIvory ? '#FEF3C7' : 'rgba(245, 158, 11, 0.12)',
                    borderColor: isIvory ? '#F59E0B' : 'rgba(245, 158, 11, 0.35)',
                    color: isIvory ? '#92400E' : '#FCD34D',
                  }}
                  className="inline-flex items-center gap-1.5 font-bold text-xs border px-3.5 py-1 rounded-full mt-2"
                >
                  <Flame className="h-3.5 w-3.5 text-amber-500" />
                  <span>Awarded with High Distinction Honor (Grade A+)</span>
                </div>
              )}
            </div>

            {/* Subject Module Breakdown Badges */}
            <div className="mt-6 sm:mt-8 grid grid-cols-3 gap-2 sm:gap-4 max-w-xl mx-auto text-center">
              <div
                style={{
                  backgroundColor: isIvory ? '#F7F4EC' : '#080E0B',
                  borderColor: isIvory ? 'rgba(197, 155, 39, 0.3)' : 'rgba(16, 185, 129, 0.25)',
                }}
                className="rounded-xl border p-2 sm:p-3"
              >
                <span
                  style={{ color: isIvory ? '#57534E' : '#94A3B8' }}
                  className="block text-[10px] sm:text-xs font-bold uppercase"
                >
                  HTML Module
                </span>
                <span
                  style={{ color: isIvory ? '#B45309' : '#FBBF24' }}
                  className="block text-sm sm:text-base font-extrabold font-mono"
                >
                  {result.subjectBreakdown.HTML.score} / 20
                </span>
              </div>

              <div
                style={{
                  backgroundColor: isIvory ? '#F7F4EC' : '#080E0B',
                  borderColor: isIvory ? 'rgba(197, 155, 39, 0.3)' : 'rgba(16, 185, 129, 0.25)',
                }}
                className="rounded-xl border p-2 sm:p-3"
              >
                <span
                  style={{ color: isIvory ? '#57534E' : '#94A3B8' }}
                  className="block text-[10px] sm:text-xs font-bold uppercase"
                >
                  CSS Module
                </span>
                <span
                  style={{ color: isIvory ? '#0369A1' : '#38BDF8' }}
                  className="block text-sm sm:text-base font-extrabold font-mono"
                >
                  {result.subjectBreakdown.CSS.score} / 20
                </span>
              </div>

              <div
                style={{
                  backgroundColor: isIvory ? '#F7F4EC' : '#080E0B',
                  borderColor: isIvory ? 'rgba(197, 155, 39, 0.3)' : 'rgba(16, 185, 129, 0.25)',
                }}
                className="rounded-xl border p-2 sm:p-3"
              >
                <span
                  style={{ color: isIvory ? '#57534E' : '#94A3B8' }}
                  className="block text-[10px] sm:text-xs font-bold uppercase"
                >
                  Excel Module
                </span>
                <span
                  style={{ color: isIvory ? '#047857' : '#34D399' }}
                  className="block text-sm sm:text-base font-extrabold font-mono"
                >
                  {result.subjectBreakdown.Excel.score} / 20
                </span>
              </div>
            </div>

            {/* Bottom Signatures & Official Verification Seal */}
            <div
              style={{
                borderTopColor: isIvory ? 'rgba(197, 155, 39, 0.4)' : 'rgba(16, 185, 129, 0.3)',
              }}
              className="mt-8 sm:mt-10 pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-5 sm:gap-6"
            >
              {/* Left: Issue Date & Verification */}
              <div className="text-center sm:text-left space-y-1">
                <div
                  style={{ color: isIvory ? '#4B5563' : '#94A3B8' }}
                  className="flex items-center justify-center sm:justify-start gap-1.5 text-xs"
                >
                  <Calendar className="h-3.5 w-3.5 text-emerald-600" />
                  <span>
                    Issue Date:{' '}
                    <strong style={{ color: isIvory ? '#111827' : '#F1F5F9' }}>{issueDate}</strong>
                  </span>
                </div>
                <div
                  style={{ color: isIvory ? '#6B7280' : '#64748B' }}
                  className="flex items-center justify-center sm:justify-start gap-1.5 text-[11px] font-mono"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                  <span>Verification ID: {result.attemptId}</span>
                </div>
              </div>

              {/* Center: Official Metallic Seal */}
              <div className="flex flex-col items-center">
                <div
                  style={{
                    backgroundColor: isIvory ? '#FDF6E2' : 'rgba(16, 185, 129, 0.12)',
                    borderColor: isIvory ? '#C59B27' : '#34D399',
                    color: isIvory ? '#A16207' : '#34D399',
                  }}
                  className="h-14 w-14 rounded-full border-2 flex items-center justify-center shadow-md relative"
                >
                  <Award className="h-7 w-7" />
                  {/* Subtle golden ring */}
                  <div className="absolute inset-1 rounded-full border border-dashed border-amber-500/50 pointer-events-none" />
                </div>
                <span
                  style={{ color: isIvory ? '#854D0E' : '#34D399' }}
                  className="text-[9px] font-extrabold uppercase tracking-widest mt-1"
                >
                  OFFICIAL SEAL
                </span>
              </div>

              {/* Right: Signature of Instructor */}
              <div className="text-center sm:text-right space-y-1">
                <div
                  style={{
                    borderBottomColor: isIvory ? '#C59B27' : '#64748B',
                  }}
                  className="inline-block border-b pb-1 px-4"
                >
                  <span
                    style={{
                      color: isIvory ? '#064E2E' : '#6EE7B7',
                    }}
                    className="font-serif italic font-bold text-base sm:text-lg tracking-wider"
                  >
                    Sami Gabol
                  </span>
                </div>
                <div
                  style={{ color: isIvory ? '#374151' : '#CBD5E1' }}
                  className="text-[11px] font-bold uppercase tracking-wider"
                >
                  Lead Instructor & Examiner
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Helper Bar (Hidden during Print) */}
        <div className="no-print mt-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            <span>
              <strong>100% Verified Certificate:</strong> Colors are locked for exact PNG download & printer reproduction.
            </span>
          </div>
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
