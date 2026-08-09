import React from 'react';
import { LabItem } from '../../types';
import { calculateMixturePH } from '../../utils/chemistryUtils';

interface ErlenmeyerSVGProps {
  item: LabItem;
  isSelected: boolean;
}

export const ErlenmeyerSVG: React.FC<ErlenmeyerSVGProps> = ({ item, isSelected }) => {
  const totalVol = item.contents.reduce((acc, c) => acc + c.volumeMl, 0);
  const fillRatio = Math.min(1.0, totalVol / item.capacityMl);

  const maxLiquidHeight = 80;
  const liquidHeight = fillRatio * maxLiquidHeight;
  const liquidY = 145 - liquidHeight;

  const currentPH = calculateMixturePH(item.contents);

  return (
    <div
      id={`erlenmeyer-${item.id}`}
      className={`relative w-44 h-48 select-none transition-all duration-200 cursor-pointer ${
        isSelected ? 'drop-shadow-[0_0_12px_rgba(56,189,248,0.6)]' : ''
      }`}
    >
      <svg
        viewBox="0 0 160 180"
        className="w-full h-full filter drop-shadow-lg overflow-visible"
      >
        {/* Erlenmeyer Glass Conical Body */}
        <path
          d="M 65 20 L 60 25 L 65 25 L 65 60 L 25 140 C 20 152 28 155 35 155 L 125 155 C 132 155 140 152 135 140 L 95 60 L 95 25 L 100 25 L 95 20 L 65 20 Z"
          fill="rgba(255, 255, 255, 0.05)"
          stroke={isSelected ? '#38bdf8' : 'rgba(255, 255, 255, 0.45)'}
          strokeWidth={isSelected ? '2.5' : '1.5'}
        />

        {/* Liquid Contents inside Conical Body */}
        {fillRatio > 0 && (
          <g className="transition-all duration-500 ease-out">
            <path
              d={`M ${65 - fillRatio * 35} ${liquidY} L ${26} 142 C 24 153 32 153 38 153 L 122 153 C 128 153 136 153 134 142 L ${95 + fillRatio * 35} ${liquidY} Z`}
              fill={item.currentLiquidColor}
            />

            {/* Meniscus */}
            <ellipse
              cx="80"
              cy={liquidY}
              rx={15 + fillRatio * 35}
              ry="5"
              fill={item.currentLiquidColor}
              stroke="rgba(255,255,255,0.6)"
              strokeWidth="0.8"
            />

            {/* Precipitate layer */}
            {item.precipitateAmount > 0 && (
              <path
                d={`M 28 145 C 35 143 125 143 132 145 C 132 151 125 153 80 153 C 35 153 28 151 28 145 Z`}
                fill={item.activeReaction?.effects?.precipitateColor || '#ffffff'}
                style={{ opacity: item.precipitateAmount / 100 }}
              />
            )}

            {/* Bubbles */}
            {(item.gasAmount > 0 || item.temperature >= 85) && (
              <g className="animate-bounce">
                <circle cx="60" cy={liquidY + 20} r="3" fill="rgba(255,255,255,0.8)" />
                <circle cx="85" cy={liquidY + 10} r="4" fill="rgba(255,255,255,0.75)" />
                <circle cx="105" cy={liquidY + 25} r="2.5" fill="rgba(255,255,255,0.85)" />
              </g>
            )}
          </g>
        )}

        {/* Graduated Volume Markings */}
        <g stroke="rgba(255, 255, 255, 0.4)" strokeWidth="1">
          <line x1="38" y1="130" x2="50" y2="130" />
          <line x1="48" y1="105" x2="58" y2="105" />
          <line x1="58" y1="80" x2="66" y2="80" />
          <text x="70" y="83" fill="rgba(255,255,255,0.7)" fontSize="8" fontWeight="bold">250mL</text>
        </g>

        {/* Boiling Steam / Gas Rising */}
        {(item.temperature > 70 || item.gasAmount > 30) && (
          <g className="animate-pulse">
            <path
              d="M 75 15 Q 70 0 80 -10"
              fill="none"
              stroke="rgba(255,255,255,0.4)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M 85 15 Q 90 0 80 -12"
              fill="none"
              stroke="rgba(255,255,255,0.35)"
              strokeWidth="2"
              strokeLinecap="round"
            />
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
