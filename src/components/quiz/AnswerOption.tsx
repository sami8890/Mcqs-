import React from 'react';
import { OptionKey } from '../../types';
import { isCodeSnippet } from '../../utils/formatters';

interface AnswerOptionProps {
  optionKey: OptionKey;
  text: string;
  isSelected: boolean;
  onSelect: (key: OptionKey) => void;
  disabled?: boolean;
}

export const AnswerOption: React.FC<AnswerOptionProps> = ({
  optionKey,
  text,
  isSelected,
  onSelect,
  disabled = false,
}) => {
  const isCode = isCodeSnippet(text);

  return (
    <button
      id={`option-${optionKey.toLowerCase()}-btn`}
      type="button"
      role="radio"
      aria-checked={isSelected}
      aria-disabled={disabled}
      disabled={disabled}
      onClick={() => !disabled && onSelect(optionKey)}
      className={`group relative w-full text-left rounded-xl border p-4 sm:p-4.5 transition-all duration-200 flex items-start gap-3.5 ${
        disabled
          ? isSelected
            ? 'border-emerald-500/70 bg-[#0E1913] text-emerald-200 cursor-not-allowed opacity-90'
            : 'border-[#152019] bg-[#070D0A] text-slate-500 cursor-not-allowed opacity-50'
          : isSelected
          ? 'border-emerald-500 bg-[#0F1C15] shadow-md shadow-emerald-950/40 text-slate-100 ring-1 ring-emerald-500/40 cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-400/50'
          : 'border-[#1B2920] bg-[#0A100D]/90 hover:border-[#2A4032] hover:bg-[#0E1712] text-slate-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-400/50'
      }`}
    >
      {/* Option Key Badge (A, B, C, D) */}
      <div
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border font-bold text-xs transition-colors ${
          disabled
            ? isSelected
              ? 'border-emerald-500/60 bg-emerald-500/20 text-emerald-300'
              : 'border-[#18231C] bg-[#0A110D] text-slate-600'
            : isSelected
            ? 'border-emerald-400 bg-emerald-500 text-[#051109]'
            : 'border-[#26382D] bg-[#111A15] text-slate-300 group-hover:border-emerald-500/40 group-hover:text-emerald-300'
        }`}
      >
        {optionKey}
      </div>

      {/* Option Text */}
      <div className="flex-1 pt-1 overflow-x-auto">
        {isCode ? (
          <span
            className={`font-mono text-xs sm:text-sm font-medium whitespace-pre-wrap break-words ${
              disabled && !isSelected ? 'text-slate-600' : 'text-emerald-300/90'
            }`}
          >
            {text}
          </span>
        ) : (
          <span
            className={`text-xs sm:text-sm font-medium leading-relaxed block break-words ${
              disabled && !isSelected ? 'text-slate-500' : 'text-slate-100'
            }`}
          >
            {text}
          </span>
        )}
      </div>

      {/* Radio Indicator */}
      <div className="pt-1.5 shrink-0">
        <div
          className={`h-4 w-4 rounded-full border flex items-center justify-center transition-colors ${
            isSelected
              ? disabled
                ? 'border-emerald-500 bg-emerald-500/40'
                : 'border-emerald-400 bg-emerald-400'
              : disabled
              ? 'border-[#1E2B23] bg-transparent'
              : 'border-[#2D4034] bg-transparent group-hover:border-slate-500'
          }`}
        >
          {isSelected && (
            <div className={`h-1.5 w-1.5 rounded-full ${disabled ? 'bg-emerald-200' : 'bg-[#06120B]'}`} />
          )}
        </div>
      </div>
    </button>
  );
};
