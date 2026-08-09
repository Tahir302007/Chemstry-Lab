import React from 'react';
import { LabItem } from '../../types';
import { calculateMixturePH } from '../../utils/chemistryUtils';

interface BeakerSVGProps {
  item: LabItem;
  isSelected: boolean;
}

export const BeakerSVG: React.FC<BeakerSVGProps> = ({ item, isSelected }) => {
  const totalVol = item.contents.reduce((acc, c) => acc + c.volumeMl, 0);
  const fillRatio = Math.min(1.0, totalVol / item.capacityMl);

  // Height calculations
  const maxLiquidHeight = 110;
  const liquidHeight = fillRatio * maxLiquidHeight;
  const liquidY = 140 - liquidHeight;

  const currentPH = calculateMixturePH(item.contents);

  return (
    <div
      id={`beaker-${item.id}`}
      className={`relative w-44 h-48 select-none transition-all duration-200 cursor-pointer ${
        isSelected ? 'drop-shadow-[0_0_12px_rgba(56,189,248,0.6)]' : ''
      }`}
    >
      <svg
        viewBox="0 0 160 180"
        className="w-full h-full filter drop-shadow-lg overflow-visible"
      >
        <defs>
          {/* Glass glare gradient */}
          <linearGradient id={`beaker-glare-${item.id}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(255,255,255,0.4)" />
            <stop offset="25%" stopColor="rgba(255,255,255,0.08)" />
            <stop offset="75%" stopColor="rgba(255,255,255,0.02)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.3)" />
          </linearGradient>

          {/* Liquid meniscus gradient */}
          <linearGradient id={`meniscus-${item.id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(255,255,255,0.6)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.0)" />
          </linearGradient>

          {/* Heat glow filter */}
          {item.isHeating && (
            <filter id={`heat-glow-${item.id}`}>
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComponentTransfer>
                <feFuncA type="linear" slope="0.8" />
              </feComponentTransfer>
              <feMerge>
                <feMergeNode />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          )}
        </defs>

        {/* Outer Beaker Glass Body */}
        <path
          d="M 25 20 L 20 25 L 25 25 L 25 145 C 25 152 32 155 40 155 L 120 155 C 128 155 135 152 135 145 L 135 25 L 140 25 L 135 20 L 25 20 Z"
          fill="rgba(255, 255, 255, 0.05)"
          stroke={isSelected ? '#38bdf8' : 'rgba(255, 255, 255, 0.4)'}
          strokeWidth={isSelected ? '2.5' : '1.5'}
        />

        {/* Beaker Spout details */}
        <path
          d="M 20 25 Q 15 22 25 20"
          fill="none"
          stroke="rgba(255, 255, 255, 0.5)"
          strokeWidth="1.5"
        />

        {/* Liquid Contents */}
        {fillRatio > 0 && (
          <g className="transition-all duration-500 ease-out">
            {/* Liquid Mass */}
            <rect
              x="27"
              y={liquidY}
              width="106"
              height={liquidHeight}
              fill={item.currentLiquidColor}
              rx="2"
            />

            {/* Top Liquid Surface Curve & Meniscus */}
            <ellipse
              cx="80"
              cy={liquidY}
              rx="53"
              ry="6"
              fill={item.currentLiquidColor}
              stroke="rgba(255,255,255,0.5)"
              strokeWidth="0.8"
            />

            {/* Precipitate Layer at bottom if present */}
            {item.precipitateAmount > 0 && (
              <path
                d={`M 28 145 C 35 143 125 143 132 145 C 132 151 125 153 80 153 C 35 153 28 151 28 145 Z`}
                fill={item.activeReaction?.effects?.precipitateColor || '#ffffff'}
                className="animate-pulse"
                style={{ opacity: item.precipitateAmount / 100 }}
              />
            )}

            {/* Gas Evolution Bubbles */}
            {(item.gasAmount > 0 || item.temperature >= 85) && (
              <g className="animate-bounce">
                <circle cx="50" cy={liquidY + 20} r="2.5" fill="rgba(255,255,255,0.8)" />
                <circle cx="75" cy={liquidY + 10} r="3.5" fill="rgba(255,255,255,0.7)" />
                <circle cx="110" cy={liquidY + 25} r="2.0" fill="rgba(255,255,255,0.9)" />
                <circle cx="90" cy={liquidY + 35} r="3.0" fill="rgba(255,255,255,0.75)" />
              </g>
            )}

            {/* Stirring Rod Effect */}
            {item.isStirring && (
              <line
                x1="60"
                y1="10"
                x2="100"
                y2="148"
                stroke="rgba(255,255,255,0.85)"
                strokeWidth="4"
                strokeLinecap="round"
                className="animate-spin origin-[80px_80px]"
              />
            )}
          </g>
        )}

        {/* Graduated Volume Markings */}
        <g stroke="rgba(255, 255, 255, 0.4)" strokeWidth="1">
          <line x1="30" y1="135" x2="42" y2="135" />
          <text x="46" y="138" fill="rgba(255,255,255,0.5)" fontSize="8">50</text>

          <line x1="30" y1="110" x2="42" y2="110" />
          <text x="46" y="113" fill="rgba(255,255,255,0.5)" fontSize="8">100</text>

          <line x1="30" y1="85" x2="42" y2="85" />
          <text x="46" y="88" fill="rgba(255,255,255,0.5)" fontSize="8">150</text>

          <line x1="30" y1="60" x2="42" y2="60" />
          <text x="46" y="63" fill="rgba(255,255,255,0.5)" fontSize="8">200</text>

          <line x1="30" y1="35" x2="45" y2="35" />
          <text x="49" y="38" fill="rgba(255,255,255,0.7)" fontSize="8" fontWeight="bold">250mL</text>
        </g>

        {/* Glass Reflection Highlight */}
        <rect
          x="28"
          y="23"
          width="10"
          height="125"
          fill={`url(#beaker-glare-${item.id})`}
        />

        {/* Steam particles when temperature > 70°C */}
        {item.temperature > 70 && (
          <g className="animate-pulse">
            <path
              d="M 50 15 Q 45 5 55 -5"
              fill="none"
              stroke="rgba(255,255,255,0.35)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M 80 15 Q 85 0 75 -10"
              fill="none"
              stroke="rgba(255,255,255,0.4)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M 110 15 Q 105 5 115 -5"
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
