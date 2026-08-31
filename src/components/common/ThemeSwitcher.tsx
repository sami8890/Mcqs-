import React, { useState, useRef, useEffect } from 'react';
import { Palette, Check, Sun, Moon, Sparkles } from 'lucide-react';
import { useTheme, AppTheme } from '../../context/ThemeContext';

export const ThemeSwitcher: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const themeOptions: { id: AppTheme; label: string; icon: React.ReactNode; badge: string }[] = [
    {
      id: 'emerald',
      label: 'Emerald Green',
      icon: <span className="h-3 w-3 rounded-full bg-emerald-400 border border-emerald-300" />,
      badge: 'Classic',
    },
    {
      id: 'bw-dark',
      label: 'Black & White (Dark)',
      icon: <Moon className="h-3.5 w-3.5 text-slate-100" />,
      badge: 'OLED Monochrome',
    },
    {
      id: 'bw-light',
      label: 'Black & White (Light)',
      icon: <Sun className="h-3.5 w-3.5 text-amber-500" />,
      badge: 'Paper High-Contrast',
    },
  ];

  const currentOption = themeOptions.find((t) => t.id === theme) || themeOptions[0];

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        id="theme-switcher-toggle"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle,#1A2620)] bg-[var(--card-bg,#121A16)] px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-[var(--text-main,#e2e8f0)] hover:border-[var(--border-highlight,#10b981)] transition-all cursor-pointer"
        title="Change Visual Theme"
      >
        <Palette className="h-3.5 w-3.5 text-[var(--accent-color,#10b981)]" />
        <span className="hidden sm:inline">{currentOption.label}</span>
        <span className="inline sm:hidden">{theme === 'emerald' ? '🌿' : theme === 'bw-dark' ? '⚫' : '⚪'}</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-[var(--border-subtle,#22352B)] bg-[var(--card-bg,#0D1410)] p-1.5 shadow-2xl z-50 animate-in fade-in zoom-in-95 duration-150">
          <div className="px-3 py-2 border-b border-[var(--border-subtle,#1A2620)] text-[10px] font-extrabold uppercase tracking-wider text-[var(--text-muted,#94a3b8)]">
            Select Portal Theme
          </div>

          <div className="mt-1 space-y-1">
            {themeOptions.map((opt) => {
              const isSelected = theme === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setTheme(opt.id);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 text-xs rounded-xl text-left transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[var(--accent-soft,rgba(16,185,129,0.15))] text-[var(--accent-text,#34d399)] font-bold'
                      : 'text-[var(--text-main,#cbd5e1)] hover:bg-[var(--item-hover,rgba(255,255,255,0.05))] font-medium'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    {opt.icon}
                    <span>{opt.label}</span>
                  </div>
                  {isSelected && <Check className="h-3.5 w-3.5 text-[var(--accent-color,#10b981)]" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
