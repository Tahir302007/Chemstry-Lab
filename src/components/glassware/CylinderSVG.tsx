import React from 'react';
import { LabItem } from '../../types';

interface CylinderSVGProps {
  item: LabItem;
  isSelected: boolean;
}

export const CylinderSVG: React.FC<CylinderSVGProps> = ({ item, isSelected }) => {
  const totalVol = item.contents.reduce((acc, c) => acc + c.volumeMl, 0);
  const fillRatio = Math.min(1.0, totalVol / item.capacityMl);

  const maxLiquidHeight = 120;
  const liquidHeight = fillRatio * maxLiquidHeight;
  const liquidY = 150 - liquidHeight;

  return (
    <div
      id={`cylinder-${item.id}`}
      className={`relative w-28 h-52 select-none transition-all duration-200 cursor-pointer ${
        isSelected ? 'drop-shadow-[0_0_12px_rgba(56,189,248,0.6)]' : ''
      }`}
    >
      <svg
        viewBox="0 0 100 200"
        className="w-full h-full filter drop-shadow-md overflow-visible"
      >
        {/* Hexagonal Base */}
        <path
          d="M 20 170 L 80 170 L 90 185 L 10 185 Z"
          fill="rgba(51, 65, 85, 0.9)"
          stroke="rgba(100, 116, 139, 0.8)"
          strokeWidth="1.5"
        />

        {/* Tall Cylinder Glass Body */}
        <path
          d="M 40 20 L 35 25 L 40 25 L 40 170 L 60 170 L 60 25 L 65 25 L 60 20 Z"
          fill="rgba(255, 255, 255, 0.05)"
          stroke={isSelected ? '#38bdf8' : 'rgba(255, 255, 255, 0.45)'}
          strokeWidth={isSelected ? '2.5' : '1.5'}
        />

        {/* Liquid Column */}
        {fillRatio > 0 && (
          <g className="transition-all duration-500 ease-out">
            <rect
              x="41"
              y={liquidY}
              width="18"
              height={liquidHeight}
              fill={item.currentLiquidColor}
            />
            <ellipse
              cx="50"
              cy={liquidY}
              rx="9"
              ry="2.5"
              fill={item.currentLiquidColor}
              stroke="rgba(255,255,255,0.7)"
              strokeWidth="0.8"
            />
          </g>
        )}

        {/* Precise Tick Marks */}
        <g stroke="rgba(255, 255, 255, 0.5)" strokeWidth="0.8">
          {[20, 40, 60, 80, 100, 120, 140].map((y, idx) => (
            <g key={y}>
              <line x1="40" y1={y} x2="46" y2={y} />
              <text x="48" y={y + 2.5} fill="rgba(255,255,255,0.6)" fontSize="6">
                {(7 - idx) * 15}
              </text>
            </g>
          ))}
        </g>
      </svg>

      {/* Floating Specs Badge */}
      <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-slate-900/90 border border-slate-700/80 px-2 py-0.5 rounded-full text-[10px] font-mono text-cyan-300 shadow-md whitespace-nowrap z-10">
        {Math.round(totalVol)} / {item.capacityMl} mL
      </div>
    </div>
  );
};
