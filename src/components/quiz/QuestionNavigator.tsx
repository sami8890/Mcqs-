import React from 'react';
import { Lock, Bookmark } from 'lucide-react';
import { OptionKey, Subject } from '../../types';

interface QuestionNavigatorProps {
  totalQuestions: number;
  currentIndex: number;
  answers: Record<number, OptionKey>;
  lockedQuestions?: Record<number, boolean>;
  flaggedQuestions?: Record<number, boolean>;
  onSelectQuestion: (index: number) => void;
  onJumpToSubject?: (subject: Subject) => void;
}

export const QuestionNavigator: React.FC<QuestionNavigatorProps> = ({
  totalQuestions,
  currentIndex,
  answers,
  lockedQuestions = {},
  flaggedQuestions = {},
  onSelectQuestion,
}) => {
  const sections = [
    { name: 'HTML', range: [1, 20], color: 'text-amber-400 border-amber-500/30' },
    { name: 'CSS', range: [21, 40], color: 'text-sky-400 border-sky-500/30' },
    { name: 'Excel', range: [41, 60], color: 'text-emerald-400 border-emerald-500/30' },
  ];

  const totalFlagged = Object.values(flaggedQuestions).filter(Boolean).length;

  return (
    <div className="rounded-2xl border border-[#1A2820] bg-[#0A100D] p-3.5 sm:p-5 shadow-lg">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-[#142018] gap-2">
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">
            Question Navigator
          </h3>
          <p className="text-[10px] sm:text-[11px] text-slate-400">60 Questions (HTML, CSS, Excel)</p>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-2 text-[10px] sm:text-[11px]">
          <div className="flex items-center gap-1 text-emerald-400 font-medium">
            <span className="h-2 w-2 rounded-full bg-emerald-500 inline-block" />
            <span>Answered</span>
          </div>
          <div className="flex items-center gap-1 text-amber-400 font-medium">
            <Bookmark className="h-2.5 w-2.5 fill-amber-400 text-amber-400" />
            <span>Flagged ({totalFlagged})</span>
          </div>
          <div className="flex items-center gap-1 text-rose-400 font-medium">
            <Lock className="h-2.5 w-2.5 text-rose-400" />
            <span>Locked</span>
          </div>
        </div>
      </div>

      {/* Subject Jump Chips */}
      <div className="mt-2.5 flex items-center gap-1.5 overflow-x-auto pb-1">
        {sections.map((sec) => {
          const isCurrentSection =
            currentIndex + 1 >= sec.range[0] && currentIndex + 1 <= sec.range[1];
          return (
            <button
              key={sec.name}
              type="button"
              onClick={() => onSelectQuestion(sec.range[0] - 1)}
              className={`px-2 py-0.5 rounded-lg text-[10px] sm:text-[11px] font-semibold border transition-all whitespace-nowrap cursor-pointer ${
                isCurrentSection
                  ? 'bg-[#15231B] border-emerald-500/50 text-emerald-300 ring-1 ring-emerald-500/30'
                  : 'bg-[#0E1612] border-[#1C2C22] text-slate-400 hover:text-slate-200'
              }`}
            >
              {sec.name} ({sec.range[0]}–{sec.range[1]})
            </button>
          );
        })}
      </div>

      {/* Numbers Grid (1 to 60) */}
      <div className="mt-3 grid grid-cols-6 sm:grid-cols-10 gap-1.5" role="navigation" aria-label="Question Grid Navigation">
        {Array.from({ length: totalQuestions }, (_, i) => {
          const qNumber = i + 1;
          const isCurrent = i === currentIndex;
          const isAnswered = !!answers[qNumber];
          const isLocked = !!lockedQuestions[qNumber];
          const isFlagged = !!flaggedQuestions[qNumber];

          let stateLabel = `Question ${qNumber}`;
          if (isCurrent) stateLabel += ', Current';
          if (isFlagged) stateLabel += ', Flagged for Review';
          if (isLocked) stateLabel += ', Locked';
          if (isAnswered) stateLabel += `, Answered: ${answers[qNumber]}`;
          else stateLabel += ', Unanswered';

          return (
            <button
              key={qNumber}
              id={`nav-q-${qNumber}`}
              type="button"
              onClick={() => onSelectQuestion(i)}
              aria-label={stateLabel}
              className={`relative flex h-7 sm:h-8 items-center justify-center rounded-lg text-[11px] font-semibold transition-all cursor-pointer focus:outline-none focus:ring-1 focus:ring-emerald-400/60 ${
                isCurrent
                  ? 'bg-emerald-500 text-[#051108] font-extrabold ring-2 ring-emerald-400 ring-offset-1 ring-offset-[#0A100D] z-10 shadow-sm'
                  : isFlagged
                  ? 'bg-amber-500/20 border border-amber-500/60 text-amber-300 hover:bg-amber-500/30'
                  : isLocked
                  ? isAnswered
                    ? 'bg-[#132018] border border-rose-500/30 text-emerald-300/80 hover:bg-[#18281e]'
                    : 'bg-[#121113] border border-rose-500/20 text-slate-500 hover:border-rose-500/40 hover:text-slate-400'
                  : isAnswered
                  ? 'bg-[#112419] border border-emerald-500/40 text-emerald-300 hover:bg-[#163022]'
                  : 'bg-[#0E1511] border border-[#1C2A21] text-slate-400 hover:border-slate-500 hover:text-slate-200'
              }`}
            >
              <span>{qNumber}</span>
              {isFlagged && (
                <Bookmark className="absolute -top-0.5 right-0.5 h-2.5 w-2.5 fill-amber-400 text-amber-400" />
              )}
              {isLocked && !isCurrent && !isFlagged && (
                <Lock className="absolute top-0.5 right-0.5 h-2 w-2 text-rose-400/70" />
              )}
              {isAnswered && !isCurrent && !isLocked && !isFlagged && (
                <span className="absolute bottom-0.5 right-0.5 h-1.5 w-1.5 rounded-full bg-emerald-400" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
