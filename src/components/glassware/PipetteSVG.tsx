import React from 'react';
import { LabItem } from '../../types';

interface PipetteSVGProps {
  item: LabItem;
  isSelected: boolean;
}

export const PipetteSVG: React.FC<PipetteSVGProps> = ({ item, isSelected }) => {
  const totalVol = item.contents.reduce((acc, c) => acc + c.volumeMl, 0);

  return (
    <div
      id={`pipette-${item.id}`}
      className={`relative w-20 h-48 select-none transition-all duration-200 cursor-pointer flex flex-col items-center ${
        isSelected ? 'drop-shadow-[0_0_12px_rgba(56,189,248,0.6)]' : ''
      }`}
    >
      <svg
        viewBox="0 0 60 180"
        className="w-full h-full filter drop-shadow-md overflow-visible"
      >
        {/* Rubber Squeeze Bulb */}
        <ellipse cx="30" cy="25" rx="14" ry="20" fill="#dc2626" stroke="#991b1b" strokeWidth="1.5" />

        {/* Glass Pipette Tube */}
        <path
          d="M 26 45 L 24 130 L 28 170 L 32 170 L 36 130 L 34 45 Z"
          fill="rgba(255, 255, 255, 0.1)"
          stroke={isSelected ? '#38bdf8' : 'rgba(255, 255, 255, 0.5)'}
          strokeWidth={isSelected ? '2' : '1'}
        />

        {/* Liquid Aspiration Column */}
        {totalVol > 0 && (
          <path
            d="M 25 90 L 28 168 L 32 168 L 35 90 Z"
            fill={item.currentLiquidColor}
          />
        )}
      </svg>

      <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 bg-slate-900/90 border border-slate-700/80 px-2 py-0.5 rounded-full text-[10px] font-mono text-cyan-300 shadow-md whitespace-nowrap z-10">
        {Math.round(totalVol)} mL
      </div>
    </div>
  );
};
