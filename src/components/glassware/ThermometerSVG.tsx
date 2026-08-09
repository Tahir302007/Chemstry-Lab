import React from 'react';
import { LabItem } from '../../types';

interface ThermometerSVGProps {
  item: LabItem;
  isSelected: boolean;
}

export const ThermometerSVG: React.FC<ThermometerSVGProps> = ({ item, isSelected }) => {
  const temp = Math.round(item.temperature);
  const fillRatio = Math.min(1.0, Math.max(0, temp / 100));
  const fillHeight = fillRatio * 100;

  return (
    <div
      id={`thermometer-${item.id}`}
      className={`relative w-24 h-48 select-none transition-all duration-200 cursor-pointer ${
        isSelected ? 'drop-shadow-[0_0_12px_rgba(56,189,248,0.6)]' : ''
      }`}
    >
      <svg
        viewBox="0 0 60 170"
        className="w-full h-full filter drop-shadow-md overflow-visible"
      >
        {/* Glass Outer Stem */}
        <rect
          x="25"
          y="15"
          width="10"
          height="120"
          rx="5"
          fill="rgba(255, 255, 255, 0.1)"
          stroke={isSelected ? '#38bdf8' : 'rgba(255, 255, 255, 0.5)'}
          strokeWidth="1.5"
        />

        {/* Red Mercury Bulb */}
        <circle cx="30" cy="142" r="10" fill="#ef4444" stroke="#991b1b" strokeWidth="1" />

        {/* Rising Red Fluid Column */}
        <rect
          x="28"
          y={130 - fillHeight}
          width="4"
          height={fillHeight + 10}
          fill="#ef4444"
        />

        {/* Temperature Tick Marks */}
        <g stroke="rgba(255,255,255,0.4)" strokeWidth="0.8">
          <line x1="36" y1="30" x2="42" y2="30" />
          <text x="44" y="32" fill="rgba(255,255,255,0.7)" fontSize="6">100°C</text>

          <line x1="36" y1="80" x2="42" y2="80" />
          <text x="44" y="82" fill="rgba(255,255,255,0.7)" fontSize="6">50°C</text>

          <line x1="36" y1="130" x2="42" y2="130" />
          <text x="44" y="132" fill="rgba(255,255,255,0.7)" fontSize="6">0°C</text>
        </g>
      </svg>

      {/* Digital Readout */}
      <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 bg-slate-900/90 border border-slate-700/80 px-2 py-0.5 rounded-full text-[10px] font-mono text-amber-400 font-bold shadow-md whitespace-nowrap z-10">
        {temp}°C
      </div>
    </div>
  );
};
