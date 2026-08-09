import React from 'react';

interface PouringStreamSVGProps {
  sourcePos: { x: number; y: number };
  targetPos: { x: number; y: number };
  liquidColor: string;
}

export const PouringStreamSVG: React.FC<PouringStreamSVGProps> = ({
  sourcePos,
  targetPos,
  liquidColor,
}) => {
  const startX = sourcePos.x + 80;
  const startY = sourcePos.y + 20;
  const endX = targetPos.x + 80;
  const endY = targetPos.y + 60;

  // Control points for fluid arc curve
  const ctrlX = (startX + endX) / 2 + 30;
  const ctrlY = Math.min(startY, endY) - 40;

  const pathD = `M ${startX} ${startY} Q ${ctrlX} ${ctrlY} ${endX} ${endY}`;

  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none z-30 overflow-visible">
      <defs>
        <filter id="stream-glow">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Main Flow Stream */}
      <path
        d={pathD}
        fill="none"
        stroke={liquidColor}
        strokeWidth="6"
        strokeLinecap="round"
        className="animate-pulse"
        filter="url(#stream-glow)"
      />

      {/* Outer Water Highlight */}
      <path
        d={pathD}
        fill="none"
        stroke="rgba(255, 255, 255, 0.6)"
        strokeWidth="2"
        strokeDasharray="4 4"
        className="animate-ping"
      />

      {/* Target Splashing Droplets */}
      <circle cx={endX - 8} cy={endY - 5} r="3" fill={liquidColor} className="animate-bounce" />
      <circle cx={endX + 8} cy={endY - 10} r="2.5" fill={liquidColor} className="animate-pulse" />
      <circle cx={endX} cy={endY + 5} r="4" fill={liquidColor} className="animate-ping" />
    </svg>
  );
};
