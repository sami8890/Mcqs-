import React from 'react';
import { BookOpen, CheckCircle2, AlertTriangle, ArrowRight, ArrowLeft, ShieldAlert, Clock, Lock } from 'lucide-react';
import { motion } from 'motion/react';

interface InstructionsViewProps {
  studentName: string;
  onBeginExam: () => void;
  onChangeName: () => void;
}

export const InstructionsView: React.FC<InstructionsViewProps> = ({
  studentName,
  onBeginExam,
  onChangeName,
}) => {
  const urduInstructions = [
    'Har question ke liye 2.5 minutes (150 seconds) ka countdown timer hoga.',
    'Timer chalte waqt aap apna answer tick ya change kar sakte hain.',
    'Agar question samajhne ke liye waqt chahiye toh Stop Timer button (Secret Code required) se timer pause kar sakte hain.',
    '2.5 minutes khatam hone par question automatically lock ho jayega aur dobara tick ya change nahi hoga.',
    'Anti-Cheat Active: Exam ke dauran doosra browser tab kholna ya screen switch karna mana hai (Warning Strike record hogi).',
    'Har question ka sirf ek correct answer hai (1 Mark).',
    '60%+ marks hasil karne wale candidates ko Official Certificate of Achievement jari kiya jayega.',
    'Final submission se pehle apne answers summary screen par review kar sakte hain.',
  ];

  return (
    <div className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 sm:px-6 py-10">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="w-full max-w-2xl"
      >
        <button
          id="back-to-name-btn"
          onClick={onChangeName}
          className="mb-5 inline-flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          Edit Student Name ({studentName})
        </button>

        <div className="rounded-2xl border border-[#1E2E25] bg-[#0C130F] p-6 sm:p-8 shadow-2xl shadow-black/50">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#18261E]">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400">
                <BookOpen className="h-4 w-4" />
                <span>Assessment Guidelines</span>
              </div>
              <h2 className="mt-1 text-2xl font-extrabold text-slate-100 uppercase tracking-tight">
                Exam Instructions
              </h2>
            </div>

            <div className="rounded-xl bg-[#131D18] px-3.5 py-2 border border-[#213227] text-left sm:text-right">
              <span className="block text-[11px] text-slate-400 uppercase tracking-wide">Candidate</span>
              <span className="block text-sm font-bold text-slate-200">{studentName}</span>
            </div>
          </div>

          {/* Breakdown Grid */}
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-xl bg-[#080D0A] border border-[#18261E] p-3 text-center">
              <span className="block text-xl font-extrabold text-slate-100">60</span>
              <span className="block text-[11px] font-medium text-slate-400 uppercase tracking-wide">
                Total Questions
              </span>
            </div>
            <div className="rounded-xl bg-[#080D0A] border border-[#18261E] p-3 text-center">
              <span className="block text-xl font-extrabold text-emerald-400">60</span>
              <span className="block text-[11px] font-medium text-slate-400 uppercase tracking-wide">
                Total Marks
              </span>
            </div>
            <div className="rounded-xl bg-[#080D0A] border border-[#18261E] p-3 text-center">
              <span className="block text-lg sm:text-xl font-extrabold text-amber-400 flex items-center justify-center gap-1">
                <Clock className="h-4 w-4 inline" /> 2.5 min
              </span>
              <span className="block text-[11px] font-medium text-slate-400 uppercase tracking-wide">
                Per Question (150s)
              </span>
            </div>
            <div className="rounded-xl bg-[#080D0A] border border-[#18261E] p-3 text-center">
              <span className="block text-lg sm:text-xl font-extrabold text-sky-400">3 Modules</span>
              <span className="block text-[11px] font-medium text-slate-400 uppercase tracking-wide">
                HTML, CSS, Excel
              </span>
            </div>
          </div>

          {/* 2.5-Minute Timer Warning Card */}
          <div className="mt-6 flex items-start gap-3 rounded-xl bg-amber-500/10 p-3.5 border border-amber-500/30 text-amber-300 text-xs">
            <Clock className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold block text-amber-300 mb-0.5">
                Important Timer Rule: 2.5 Minutes (150 Seconds) Per Question
              </span>
              <span className="text-slate-300">
                Har question par 2.5 minutes (150s) ka countdown timer chalega. Agar timer 00:00 ho gaya toh question lock ho jayega. Agar question parh kar samajhne ke liye pause karna ho toh Stop Timer option (Secret Code se protect) istemal kar sakte hain.
              </span>
            </div>
          </div>

          {/* Module Breakdown List */}
          <div className="mt-6 rounded-xl bg-[#111914] border border-[#1B2B21] p-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-3">
              Subject Distribution
            </h3>
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between py-1.5 border-b border-[#18261E]">
                <div className="flex items-center gap-2">
                  <span className="inline-block h-2 w-2 rounded-full bg-amber-400" />
                  <span className="font-bold text-amber-400">1. HTML</span>
                </div>
                <span className="text-slate-300 font-mono">20 Questions (Marks: 20)</span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-[#18261E]">
                <div className="flex items-center gap-2">
                  <span className="inline-block h-2 w-2 rounded-full bg-sky-400" />
                  <span className="font-bold text-sky-400">2. Basic CSS</span>
                </div>
                <span className="text-slate-300 font-mono">20 Questions (Marks: 20)</span>
              </div>
              <div className="flex items-center justify-between py-1.5">
                <div className="flex items-center gap-2">
                  <span className="inline-block h-2 w-2 rounded-full bg-emerald-400" />
                  <span className="font-bold text-emerald-400">3. Microsoft Excel</span>
                </div>
                <span className="text-slate-300 font-mono">20 Questions (Marks: 20)</span>
              </div>
            </div>
          </div>

          {/* Roman Urdu Instructions List */}
          <div className="mt-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-3 flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4" />
              <span>Hidayat (Instructions in Roman Urdu)</span>
            </h3>

            <div className="space-y-2.5">
              {urduInstructions.map((instruction, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 rounded-xl bg-[#080D0A] p-3 border border-[#16221A] text-slate-200 text-xs sm:text-sm"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-[11px] font-bold text-emerald-400 border border-emerald-500/30">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed font-medium">{instruction}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="mt-8 pt-4 border-t border-[#18261E]">
            <button
              id="begin-exam-btn"
              onClick={onBeginExam}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 py-4 px-6 text-sm font-bold text-[#06120B] shadow-lg shadow-emerald-500/20 hover:bg-emerald-400 active:scale-[0.99] transition-all focus:outline-none focus:ring-4 focus:ring-emerald-500/30 cursor-pointer"
            >
              <span>START EXAM NOW</span>
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
