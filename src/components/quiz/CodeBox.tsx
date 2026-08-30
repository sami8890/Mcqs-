import React from 'react';

interface CodeBoxProps {
  code: string;
  subject?: string;
}

export const CodeBox: React.FC<CodeBoxProps> = ({ code, subject }) => {
  if (!code) return null;

  return (
    <div className="my-3 overflow-hidden rounded-xl border border-[#1F3025] bg-[#070B09] shadow-inner">
      <div className="flex items-center justify-between border-b border-[#16221A] bg-[#0B120E] px-3 py-1.5 text-[11px]">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-rose-500/80" />
          <span className="h-2 w-2 rounded-full bg-amber-500/80" />
          <span className="h-2 w-2 rounded-full bg-emerald-500/80" />
          <span className="ml-2 font-mono text-slate-400 text-[10px]">
            {subject ? `${subject} Code Snippet` : 'Syntax'}
          </span>
        </div>
        <span className="font-mono text-[10px] text-slate-500">Read-Only</span>
      </div>
      <div className="p-3.5 overflow-x-auto text-xs sm:text-sm font-mono text-emerald-300 select-text leading-relaxed">
        <code>{code}</code>
      </div>
    </div>
  );
};
