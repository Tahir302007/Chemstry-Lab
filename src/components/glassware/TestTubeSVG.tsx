import React from 'react';
import { LabItem } from '../../types';
import { calculateMixturePH } from '../../utils/chemistryUtils';

interface TestTubeSVGProps {
  item: LabItem;
  isSelected: boolean;
}

export const TestTubeSVG: React.FC<TestTubeSVGProps> = ({ item, isSelected }) => {
  const totalVol = item.contents.reduce((acc, c) => acc + c.volumeMl, 0);
  const fillRatio = Math.min(1.0, totalVol / item.capacityMl);

  const maxLiquidHeight = 115;
  const liquidHeight = fillRatio * maxLiquidHeight;
  const liquidY = 145 - liquidHeight;

  const currentPH = calculateMixturePH(item.contents);

  return (
    <div
      id={`testtube-${item.id}`}
      className={`relative w-28 h-52 select-none transition-all duration-200 cursor-pointer flex flex-col items-center justify-center ${
        isSelected ? 'drop-shadow-[0_0_12px_rgba(56,189,248,0.6)]' : ''
      }`}
    >
      <svg
        viewBox="0 0 100 200"
        className="w-full h-full filter drop-shadow-md overflow-visible"
      >
        {/* Test Tube Rack Wooden/Acrylic Base */}
        <path
          d="M 10 170 L 90 170 L 85 190 L 15 190 Z"
          fill="rgba(30, 41, 59, 0.85)"
          stroke="rgba(71, 85, 105, 0.6)"
          strokeWidth="1.5"
        />

        {/* Test Tube Glass Outline */}
        <path
          d="M 35 15 L 30 20 L 35 20 L 35 150 C 35 168 65 168 65 150 L 65 20 L 70 20 L 65 15 Z"
          fill="rgba(255, 255, 255, 0.06)"
          stroke={isSelected ? '#38bdf8' : 'rgba(255, 255, 255, 0.45)'}
          strokeWidth={isSelected ? '2.5' : '1.5'}
        />

        {/* Liquid Contents */}
        {fillRatio > 0 && (
          <g className="transition-all duration-500 ease-out">
            <rect
              x="36"
              y={liquidY}
              width="28"
              height={liquidHeight - 8}
              fill={item.currentLiquidColor}
            />
            {/* Curved bottom fill */}
            <path
              d={`M 36 142 C 36 162 64 162 64 142 Z`}
              fill={item.currentLiquidColor}
            />

            {/* Meniscus */}
            <ellipse
              cx="50"
              cy={liquidY}
              rx="14"
              ry="3"
              fill={item.currentLiquidColor}
              stroke="rgba(255,255,255,0.6)"
              strokeWidth="0.8"
            />

            {/* Precipitate sediment at curved base */}
            {item.precipitateAmount > 0 && (
              <path
                d={`M 38 150 C 42 163 58 163 62 150 Z`}
                fill={item.activeReaction?.effects?.precipitateColor || '#ffffff'}
                style={{ opacity: item.precipitateAmount / 100 }}
              />
            )}

            {/* Gas Bubbles */}
            {(item.gasAmount > 0 || item.temperature >= 85) && (
              <g className="animate-bounce">
                <circle cx="45" cy={liquidY + 15} r="2" fill="rgba(255,255,255,0.8)" />
                <circle cx="53" cy={liquidY + 30} r="2.5" fill="rgba(255,255,255,0.7)" />
              </g>
            )}
          </g>
        )}

        {/* Graduation Tick Marks */}
        <g stroke="rgba(255, 255, 255, 0.4)" strokeWidth="1">
          <line x1="37" y1="120" x2="44" y2="120" />
          <line x1="37" y1="90" x2="44" y2="90" />
          <line x1="37" y1="60" x2="44" y2="60" />
          <line x1="37" y1="30" x2="46" y2="30" />
          <text x="48" y="33" fill="rgba(255,255,255,0.6)" fontSize="7">50mL</text>
        </g>
      </svg>

      {/* Floating Specs Badge */}
      <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-slate-900/90 border border-slate-700/80 px-2 py-0.5 rounded-full text-[10px] font-mono text-cyan-300 shadow-md whitespace-nowrap z-10">
        <span>{Math.round(totalVol)} mL</span>
        <span className="text-slate-500">•</span>
        <span className="text-emerald-400">pH {currentPH}</span>
      </div>
    </div>
  );
};
