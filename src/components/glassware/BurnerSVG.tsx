import React from 'react';
import { LabItem } from '../../types';

interface BurnerSVGProps {
  item: LabItem;
  isSelected: boolean;
  onToggleFlame?: () => void;
}

export const BurnerSVG: React.FC<BurnerSVGProps> = ({
  item,
  isSelected,
  onToggleFlame,
}) => {
  return (
    <div
      id={`burner-${item.id}`}
      className={`relative w-28 h-40 select-none transition-all duration-200 cursor-pointer ${
        isSelected ? 'drop-shadow-[0_0_12px_rgba(56,189,248,0.6)]' : ''
      }`}
      onClick={onToggleFlame}
    >
      <svg
        viewBox="0 0 100 140"
        className="w-full h-full filter drop-shadow-md overflow-visible"
      >
        <defs>
          <radialGradient id="flame-core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="40%" stopColor="#38bdf8" />
            <stop offset="80%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>

        {/* Heavy Cast Iron Heavy Base */}
        <path
          d="M 20 120 L 80 120 L 85 135 L 15 135 Z"
          fill="rgba(30, 41, 59, 0.95)"
          stroke="rgba(71, 85, 105, 0.8)"
          strokeWidth="2"
        />

        {/* Metal Gas Inlet Valve Tube */}
        <rect x="44" y="60" width="12" height="60" fill="#94a3b8" stroke="#475569" strokeWidth="1.5" />
        <rect x="40" y="52" width="20" height="8" fill="#64748b" stroke="#334155" strokeWidth="1" />

        {/* Animated Blue Flame when active */}
        {item.isHeating && (
          <g className="animate-pulse">
            {/* Outer Blue Heat Halo */}
            <path
              d="M 50 10 C 35 30 40 52 50 52 C 60 52 65 30 50 10 Z"
              fill="url(#flame-core)"
              className="animate-bounce"
            />
            {/* Inner White Hot Cone */}
            <path
              d="M 50 22 C 43 36 45 52 50 52 C 55 52 57 36 50 22 Z"
              fill="#ffffff"
            />
          </g>
        )}
      </svg>

      {/* Flame Toggle Switch Button */}
      <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 z-10">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFlame?.();
          }}
          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider transition-colors shadow-md border ${
            item.isHeating
              ? 'bg-amber-500 text-slate-950 border-amber-300 animate-pulse'
              : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
          }`}
        >
          {item.isHeating ? '🔥 Burning' : 'Off'}
        </button>
      </div>
    </div>
  );
};
