import React from 'react';
import { LabItem } from '../../types';
import { calculateTotalMassGrams } from '../../utils/chemistryUtils';

interface DigitalScaleSVGProps {
  item: LabItem;
  isSelected: boolean;
}

export const DigitalScaleSVG: React.FC<DigitalScaleSVGProps> = ({
  item,
  isSelected,
}) => {
  const totalVol = item.contents.reduce((acc, c) => acc + c.volumeMl, 0);
  const totalMassGrams = calculateTotalMassGrams(item.type, totalVol);

  return (
    <div
      id={`scale-${item.id}`}
      className={`relative w-40 h-28 select-none transition-all duration-200 cursor-pointer ${
        isSelected ? 'drop-shadow-[0_0_12px_rgba(56,189,248,0.6)]' : ''
      }`}
    >
      <svg
        viewBox="0 0 160 110"
        className="w-full h-full filter drop-shadow-md overflow-visible"
      >
        {/* Metal Weighing Pan Platform */}
        <ellipse
          cx="80"
          cy="30"
          rx="65"
          ry="15"
          fill="rgba(148, 163, 184, 0.9)"
          stroke="#cbd5e1"
          strokeWidth="2"
        />

        {/* Scale Base Console */}
        <path
          d="M 15 30 L 145 30 L 155 90 C 155 95 150 100 145 100 L 15 100 C 10 100 5 95 5 90 Z"
          fill="rgba(15, 23, 42, 0.95)"
          stroke={isSelected ? '#38bdf8' : 'rgba(51, 65, 85, 0.9)'}
          strokeWidth="2"
        />

        {/* Digital LED Display Window */}
        <rect
          x="35"
          y="48"
          width="90"
          height="32"
          rx="4"
          fill="#022c22"
          stroke="#059669"
          strokeWidth="1.5"
        />

        {/* Digital Mass Reading */}
        <text
          x="80"
          y="70"
          fill="#34d399"
          fontSize="18"
          fontWeight="bold"
          fontFamily="monospace"
          textAnchor="middle"
        >
          {totalMassGrams.toFixed(1)} g
        </text>
      </svg>
    </div>
  );
};
