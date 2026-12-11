import React from 'react';
import { ZODIAC_SIGNS } from '../utils/zodiacData';
import { renderZodiacGlyphPaths } from './ZodiacGlyph';

interface NatalWheelSvgProps {
  sunLon?: number;
  moonLon?: number;
  ascLon?: number;
  showSun?: boolean;
  showMoon?: boolean;
  showRising?: boolean;
  isAnimating?: boolean;
  sizeClass?: string;
}

const CX = 220;
const CY = 220;
const OUTER_R = 198;
const ZODIAC_R = 172;
const INNER_R = 146;
const PLANET_R = 114;
const CORE_R = 52;

function eclipticToPoint(
  eclipticLon: number,
  ascAnchor: number,
  radius: number
): { x: number; y: number } {
  const angleDeg = 180 - (eclipticLon - ascAnchor);
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: CX + radius * Math.cos(rad),
    y: CY + radius * Math.sin(rad),
  };
}

export const NatalWheelSvg: React.FC<NatalWheelSvgProps> = ({
  sunLon,
  moonLon,
  ascLon,
  showSun = false,
  showMoon = false,
  showRising = false,
  isAnimating = false,
  sizeClass = 'w-full max-w-[340px]',
}) => {
  const anchor = showRising && typeof ascLon === 'number' ? ascLon : 0;

  const sunPt =
    showSun && typeof sunLon === 'number'
      ? eclipticToPoint(sunLon, anchor, PLANET_R)
      : null;
  const moonPt =
    showMoon && typeof moonLon === 'number'
      ? eclipticToPoint(moonLon, anchor, PLANET_R - 24)
      : null;
  const ascPt =
    showRising && typeof ascLon === 'number'
      ? eclipticToPoint(ascLon, anchor, INNER_R)
      : null;

  const ticks = Array.from({ length: 72 }, (_, idx) => {
    const deg = idx * 5;
    const isMajor = deg % 30 === 0;
    const r1 = OUTER_R;
    const r2 = isMajor ? OUTER_R - 9 : OUTER_R - 4;
    const p1 = eclipticToPoint(deg, anchor, r1);
    const p2 = eclipticToPoint(deg, anchor, r2);
    return { deg, isMajor, p1, p2 };
  });

  return (
    <div
      className={`relative mx-auto select-none ${sizeClass}`}
      data-testid="natal-chart-wheel"
    >
      <svg
        viewBox="0 0 440 440"
        className="h-auto w-full overflow-visible"
        role="img"
        aria-label="Ink-drawn celestial natal chart wheel plotting zodiac divisions and planetary positions"
      >
        {/* Outer rotating calibration ring */}
        <g
          className={isAnimating ? 'animate-orbit-slow' : ''}
          style={{ transformOrigin: `${CX}px ${CY}px` }}
        >
          <circle
            cx={CX}
            cy={CY}
            r={OUTER_R + 9}
            fill="none"
            stroke="rgba(31, 28, 24, 0.2)"
            strokeWidth="1"
            strokeDasharray="2 7"
          />
        </g>

        {/* Crisp ink-on-cream astronomical rings */}
        <circle
          cx={CX}
          cy={CY}
          r={OUTER_R}
          fill="#FFFDF8"
          stroke="#1F1C18"
          strokeWidth="1.6"
        />
        <circle
          cx={CX}
          cy={CY}
          r={INNER_R}
          fill="#FAF6EC"
          stroke="#1F1C18"
          strokeWidth="1.2"
        />
        <circle
          cx={CX}
          cy={CY}
          r={PLANET_R}
          fill="none"
          stroke="rgba(31, 28, 24, 0.2)"
          strokeWidth="0.9"
          strokeDasharray="3 4"
        />
        <circle
          cx={CX}
          cy={CY}
          r={CORE_R}
          fill="#FFFFFF"
          stroke="#1F1C18"
          strokeWidth="1.2"
        />

        {/* Degree tick marks */}
        {ticks.map((t) => (
          <line
            key={t.deg}
            x1={t.p1.x}
            y1={t.p1.y}
            x2={t.p2.x}
            y2={t.p2.y}
            stroke={t.isMajor ? '#1F1C18' : 'rgba(31, 28, 24, 0.28)'}
            strokeWidth={t.isMajor ? 1.2 : 0.75}
          />
        ))}

        {/* 12 Zodiac divisions & crisp ink vector glyphs */}
        {ZODIAC_SIGNS.map((sign) => {
          const cuspDeg = sign.index * 30;
          const midDeg = cuspDeg + 15;
          const outerPt = eclipticToPoint(cuspDeg, anchor, OUTER_R);
          const innerPt = eclipticToPoint(cuspDeg, anchor, INNER_R);
          const housePt = eclipticToPoint(cuspDeg, anchor, CORE_R);
          const glyphPt = eclipticToPoint(midDeg, anchor, ZODIAC_R);

          const isHighlighted =
            (showSun &&
              typeof sunLon === 'number' &&
              Math.floor(sunLon / 30) === sign.index) ||
            (showMoon &&
              typeof moonLon === 'number' &&
              Math.floor(moonLon / 30) === sign.index) ||
            (showRising &&
              typeof ascLon === 'number' &&
              Math.floor(ascLon / 30) === sign.index);

          return (
            <g key={sign.name}>
              <line
                x1={outerPt.x}
                y1={outerPt.y}
                x2={innerPt.x}
                y2={innerPt.y}
                stroke="rgba(31, 28, 24, 0.26)"
                strokeWidth="0.9"
              />
              <line
                x1={innerPt.x}
                y1={innerPt.y}
                x2={housePt.x}
                y2={housePt.y}
                stroke="rgba(31, 28, 24, 0.1)"
                strokeWidth="0.75"
              />
              {isHighlighted && (
                <circle
                  cx={glyphPt.x}
                  cy={glyphPt.y}
                  r="13"
                  fill="#F4C95D"
                  opacity="0.55"
                />
              )}
              <g
                transform={`translate(${glyphPt.x - 9.5}, ${glyphPt.y - 9.5}) scale(0.79)`}
                fill="none"
                stroke={isHighlighted ? '#1F1C18' : 'rgba(31, 28, 24, 0.58)'}
                strokeWidth={isHighlighted ? '2.1' : '1.55'}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {renderZodiacGlyphPaths(sign.index)}
              </g>
            </g>
          );
        })}

        {/* Horizon & Meridian Axes */}
        <line
          x1={CX - INNER_R}
          y1={CY}
          x2={CX + INNER_R}
          y2={CY}
          stroke={showRising ? '#1F1C18' : 'rgba(31, 28, 24, 0.2)'}
          strokeWidth={showRising ? 1.3 : 0.85}
          strokeDasharray={showRising ? undefined : '4 4'}
        />
        <line
          x1={CX}
          y1={CY - INNER_R}
          x2={CX}
          y2={CY + INNER_R}
          stroke="rgba(31, 28, 24, 0.18)"
          strokeWidth="0.85"
          strokeDasharray="4 4"
        />

        {/* Aspect Chords */}
        {sunPt && moonPt && (
          <line
            x1={sunPt.x}
            y1={sunPt.y}
            x2={moonPt.x}
            y2={moonPt.y}
            stroke="#1F1C18"
            strokeOpacity="0.45"
            strokeWidth="1.1"
          />
        )}
        {sunPt && ascPt && (
          <line
            x1={sunPt.x}
            y1={sunPt.y}
            x2={ascPt.x}
            y2={ascPt.y}
            stroke="#1F1C18"
            strokeOpacity="0.32"
            strokeWidth="0.95"
            strokeDasharray="3 3"
          />
        )}
        {moonPt && ascPt && (
          <line
            x1={moonPt.x}
            y1={moonPt.y}
            x2={ascPt.x}
            y2={ascPt.y}
            stroke="#1F1C18"
            strokeOpacity="0.32"
            strokeWidth="0.95"
            strokeDasharray="3 3"
          />
        )}

        {/* Rising / Ascendant Node */}
        {ascPt && (
          <g>
            <circle
              cx={ascPt.x}
              cy={ascPt.y}
              r="14.5"
              fill="#FFFFFF"
              stroke="#1F1C18"
              strokeWidth="1.7"
            />
            <text
              x={ascPt.x}
              y={ascPt.y}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize="8.5"
              fontFamily="IBM Plex Mono, monospace"
              fontWeight="600"
              fill="#1F1C18"
            >
              ASC
            </text>
          </g>
        )}

        {/* Sun Node (Warm Marigold disc with espresso ink outline) */}
        {sunPt && typeof sunLon === 'number' && (
          <g>
            <line
              x1={CX}
              y1={CY}
              x2={sunPt.x}
              y2={sunPt.y}
              stroke="rgba(31, 28, 24, 0.35)"
              strokeWidth="1"
            />
            <circle
              cx={sunPt.x}
              cy={sunPt.y}
              r="15"
              fill="#F4C95D"
              stroke="#1F1C18"
              strokeWidth="1.7"
            />
            <circle
              cx={sunPt.x}
              cy={sunPt.y}
              r="5.2"
              fill="none"
              stroke="#1F1C18"
              strokeWidth="1.6"
            />
            <circle cx={sunPt.x} cy={sunPt.y} r="1.5" fill="#1F1C18" />
          </g>
        )}

        {/* Moon Node (Deep Charcoal disc with warm paper crescent) */}
        {moonPt && typeof moonLon === 'number' && (
          <g>
            <line
              x1={CX}
              y1={CY}
              x2={moonPt.x}
              y2={moonPt.y}
              stroke="rgba(31, 28, 24, 0.3)"
              strokeWidth="1"
            />
            <circle
              cx={moonPt.x}
              cy={moonPt.y}
              r="14.5"
              fill="#1F1C18"
              stroke="#1F1C18"
              strokeWidth="1.6"
            />
            <path
              d={`M ${moonPt.x + 2.5} ${moonPt.y - 5.2} A 5.4 5.4 0 1 0 ${moonPt.x + 2.5} ${moonPt.y + 5.2} A 4.2 4.2 0 1 1 ${moonPt.x + 2.5} ${moonPt.y - 5.2} Z`}
              fill="#FAF6EC"
            />
          </g>
        )}

        {/* Central Observatory Star */}
        <g
          className={isAnimating ? 'animate-orbit-reverse' : ''}
          style={{ transformOrigin: `${CX}px ${CY}px` }}
        >
          <circle
            cx={CX}
            cy={CY}
            r="20"
            fill="none"
            stroke="rgba(31, 28, 24, 0.25)"
            strokeWidth="0.9"
            strokeDasharray="2 4"
          />
          <path
            d={`M ${CX} ${CY - 10} L ${CX + 2.5} ${CY - 2.5} L ${CX + 10} ${CY} L ${CX + 2.5} ${CY + 2.5} L ${CX} ${CY + 10} L ${CX - 2.5} ${CY + 2.5} L ${CX - 10} ${CY} L ${CX - 2.5} ${CY - 2.5} Z`}
            fill="#1F1C18"
          />
        </g>
      </svg>
    </div>
  );
};
