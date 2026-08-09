import React from 'react';
import { LabItem } from '../../types';
import { calculateMixturePH } from '../../utils/chemistryUtils';

interface RoundBottomSVGProps {
  item: LabItem;
  isSelected: boolean;
}

export const RoundBottomSVG: React.FC<RoundBottomSVGProps> = ({ item, isSelected }) => {
  const totalVol = item.contents.reduce((acc, c) => acc + c.volumeMl, 0);
  const fillRatio = Math.min(1.0, totalVol / item.capacityMl);

  const currentPH = calculateMixturePH(item.contents);

  return (
    <div
      id={`roundbottom-${item.id}`}
      className={`relative w-44 h-52 select-none transition-all duration-200 cursor-pointer ${
        isSelected ? 'drop-shadow-[0_0_12px_rgba(56,189,248,0.6)]' : ''
      }`}
    >
      <svg
        viewBox="0 0 160 190"
        className="w-full h-full filter drop-shadow-lg overflow-visible"
      >
        {/* Metal Tripod Stand */}
        <path
          d="M 30 165 L 50 110 M 130 165 L 110 110 M 80 165 L 80 120"
          stroke="rgba(148, 163, 184, 0.8)"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <circle cx="80" cy="115" r="45" fill="none" stroke="rgba(148, 163, 184, 0.9)" strokeWidth="3" />

        {/* Round Bottom Flask Neck & Sphere */}
        <path
          d="M 72 20 L 68 24 L 72 24 L 72 70 A 42 42 0 1 0 88 70 L 88 24 L 92 24 L 88 20 Z"
          fill="rgba(255, 255, 255, 0.05)"
          stroke={isSelected ? '#38bdf8' : 'rgba(255, 255, 255, 0.45)'}
          strokeWidth={isSelected ? '2.5' : '1.5'}
        />

        {/* Spherical Liquid Contents */}
        {fillRatio > 0 && (
          <g className="transition-all duration-500 ease-out">
            <path
              d={`M ${80 - fillRatio * 38} ${112 - fillRatio * 15} A 40 40 0 0 0 ${80 + fillRatio * 38} ${112 - fillRatio * 15} Z`}
              fill={item.currentLiquidColor}
            />

            {/* Bubbles */}
            {(item.gasAmount > 0 || item.temperature >= 85) && (
              <g className="animate-bounce">
                <circle cx="70" cy="120" r="3" fill="rgba(255,255,255,0.8)" />
                <circle cx="90" cy="130" r="3.5" fill="rgba(255,255,255,0.75)" />
              </g>
            )}
          </g>
        )}
      </svg>

      {/* Floating Specs Badge */}
      <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-slate-900/90 border border-slate-700/80 px-2.5 py-0.5 rounded-full text-[10px] font-mono text-cyan-300 shadow-md whitespace-nowrap z-10">
        <span>{Math.round(totalVol)} mL</span>
        <span className="text-slate-500">•</span>
        <span className={item.temperature > 40 ? 'text-amber-400 font-bold' : 'text-slate-300'}>
          {Math.round(item.temperature)}°C
        </span>
        {totalVol > 0 && (
          <>
            <span className="text-slate-500">•</span>
            <span className="text-emerald-400">pH {currentPH}</span>
          </>
        )}
      </div>
    </div>
  );
};
