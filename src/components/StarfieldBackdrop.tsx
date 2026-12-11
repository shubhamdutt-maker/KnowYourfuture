import React from 'react';

interface DotPoint {
  id: number;
  cx: number;
  cy: number;
  r: number;
  opacity: number;
}

// Ultra-subtle fine ink celestial dots on warm paper — calm, tactile, never noisy
const PAPER_STARS: DotPoint[] = Array.from({ length: 42 }, (_, idx) => {
  const phi = 0.61803398875;
  const x = (idx * phi * 100) % 100;
  const y = (idx * 41.7 + 9.3) % 100;
  const r = idx % 8 === 0 ? 1.5 : 0.9;
  const opacity = idx % 8 === 0 ? 0.16 : 0.08;
  return {
    id: idx,
    cx: Number(x.toFixed(2)),
    cy: Number(y.toFixed(2)),
    r,
    opacity,
  };
});

export const StarfieldBackdrop: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <svg
        className="h-full w-full"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="xMidYMid slice"
      >
        <circle
          cx="500"
          cy="110"
          r="520"
          fill="none"
          stroke="rgba(31, 28, 24, 0.045)"
          strokeWidth="1"
        />
        <circle
          cx="500"
          cy="110"
          r="760"
          fill="none"
          stroke="rgba(31, 28, 24, 0.035)"
          strokeWidth="1"
          strokeDasharray="3 9"
        />
        {PAPER_STARS.map((pt) => (
          <circle
            key={pt.id}
            cx={pt.cx * 10}
            cy={pt.cy * 10}
            r={pt.r}
            fill="#1F1C18"
            opacity={pt.opacity}
          />
        ))}
      </svg>
    </div>
  );
};
