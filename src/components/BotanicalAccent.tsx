import React from 'react';

export const BotanicalCornerSVG: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 120 120"
    fill="none"
    className={`pointer-events-none select-none text-[#C59B96]/35 ${className}`}
  >
    <path
      d="M114 8C92 20 74 42 64 68C58 84 44 100 22 112"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <path
      d="M94 22C84 18 72 22 68 32C78 34 88 30 94 22Z"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinejoin="round"
    />
    <path
      d="M78 44C66 40 56 46 54 56C64 58 74 52 78 44Z"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinejoin="round"
    />
    <path
      d="M92 48C100 42 110 46 112 56C102 58 94 54 92 48Z"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinejoin="round"
    />
    <path
      d="M62 72C50 68 40 74 38 84C48 86 58 80 62 72Z"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinejoin="round"
    />
    <path
      d="M72 78C82 74 92 78 94 88C84 90 76 86 72 78Z"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinejoin="round"
    />
    <circle cx="106" cy="14" r="2.2" stroke="currentColor" strokeWidth="1" />
    <circle cx="48" cy="96" r="2" stroke="currentColor" strokeWidth="1" />
  </svg>
);

interface CircularRingProgressProps {
  percentage: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  trackColor?: string;
  children?: React.ReactNode;
}

export const CircularRingProgress: React.FC<CircularRingProgressProps> = ({
  percentage,
  size = 64,
  strokeWidth = 5,
  color = '#4A1C24',
  trackColor = '#EDE5DC',
  children,
}) => {
  const clamped = Math.max(0, Math.min(100, percentage));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div
      className="relative inline-flex items-center justify-center shrink-0"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={trackColor}
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-[stroke-dashoffset] duration-300 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        {children}
      </div>
    </div>
  );
};

interface GuestDonutChartProps {
  respondedPercent: number;
  attendingCount: number;
  respondedOnlyCount: number;
  invitedCount: number;
  declinedCount: number;
  totalCount: number;
  centerLabel?: string;
}

export const GuestDonutChart: React.FC<GuestDonutChartProps> = ({
  respondedPercent,
  attendingCount,
  respondedOnlyCount,
  invitedCount,
  declinedCount,
  totalCount,
  centerLabel = 'Konfirmasi',
}) => {
  const size = 152;
  const strokeWidth = 14;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const safeTotal = totalCount > 0 ? totalCount : 1;

  const segments = [
    { label: 'Hadir', value: attendingCount, color: '#4A1C24' },
    { label: 'Merespons', value: respondedOnlyCount, color: '#C59B96' },
    { label: 'Berhalangan', value: declinedCount, color: '#9E8A84' },
    { label: 'Diundang', value: invitedCount, color: '#E8DFD6' },
  ];

  let cumulativeOffset = 0;

  return (
    <div className="relative inline-flex items-center justify-center shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#EFE8E0"
          strokeWidth={strokeWidth}
        />
        {segments.map((seg) => {
          const segFraction = seg.value / safeTotal;
          const dashLength = segFraction * circumference;
          const dashOffset = -cumulativeOffset;
          cumulativeOffset += dashLength;
          if (dashLength <= 0) return null;
          return (
            <circle
              key={seg.label}
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={seg.color}
              strokeWidth={strokeWidth}
              strokeDasharray={`${dashLength} ${circumference - dashLength}`}
              strokeDashoffset={dashOffset}
              className="transition-all duration-300 ease-out"
            />
          );
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="font-editorial text-3xl font-semibold text-[#2C2523] tabular-nums leading-none">
          {Math.round(respondedPercent)}%
        </span>
        <span className="mt-1 text-[11px] font-medium text-[#9E8A84]">
          {centerLabel}
        </span>
      </div>
    </div>
  );
};
