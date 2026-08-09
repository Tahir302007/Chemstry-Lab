import React from 'react';
import { LabItem } from '../../types';
import { calculateMixturePH, getPHCategory } from '../../utils/chemistryUtils';

interface PHMeterSVGProps {
  item: LabItem;
  isSelected: boolean;
}

export const PHMeterSVG: React.FC<PHMeterSVGProps> = ({ item, isSelected }) => {
  const ph = calculateMixturePH(item.contents);
  const category = getPHCategory(ph);

  return (
    <div
      id={`phmeter-${item.id}`}
      className={`relative w-36 h-48 select-none transition-all duration-200 cursor-pointer flex flex-col items-center ${
        isSelected ? 'drop-shadow-[0_0_12px_rgba(56,189,248,0.6)]' : ''
      }`}
    >
      <svg
        viewBox="0 0 100 160"
        className="w-full h-full filter drop-shadow-md overflow-visible"
      >
        {/* Handheld Digital pH Meter Body */}
        <rect
          x="15"
          y="10"
          width="70"
          height="85"
          rx="10"
          fill="rgba(15, 23, 42, 0.95)"
          stroke={isSelected ? '#38bdf8' : 'rgba(51, 65, 85, 0.9)'}
          strokeWidth="2"
        />

        {/* LED Digital Display Screen */}
        <rect x="23" y="20" width="54" height="32" rx="4" fill="#022c22" stroke="#059669" strokeWidth="1" />
        
        {/* Digital Readout Text */}
        <text
          x="50"
          y="42"
          fill="#34d399"
          fontSize="18"
          fontWeight="bold"
          fontFamily="monospace"
          textAnchor="middle"
        >
          {ph.toFixed(1)}
        </text>

        {/* Indicator Color Strip */}
        <rect x="23" y="58" width="54" height="6" rx="2" fill={category.color} />

        {/* Category Label */}
        <text
          x="50"
          y="78"
          fill="#94a3b8"
          fontSize="7"
          fontWeight="600"
          textAnchor="middle"
        >
          {category.label}
        </text>

        {/* Flexible Cable Wire & Glass Sensor Electrode Probe */}
        <path d="M 50 95 L 50 145" stroke="#475569" strokeWidth="4" />
        <circle cx="50" cy="148" r="6" fill="#38bdf8" opacity="0.8" />
      </svg>
    </div>
  );
};
