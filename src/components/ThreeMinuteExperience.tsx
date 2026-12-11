import React, { useEffect, useState } from 'react';
import { Check, SkipForward } from 'lucide-react';
import type { BirthChartReading } from '../utils/astrology';
import { NatalWheelSvg } from './NatalWheelSvg';
import { ZodiacGlyph } from './ZodiacGlyph';

interface ThreeMinuteExperienceProps {
  chart: BirthChartReading;
  onComplete: () => void;
  onCancel: () => void;
}

const TOTAL_DURATION_SECONDS = 60;
const STAGE_DURATION_SECONDS = 10;

interface StageDefinition {
  index: number;
  title: string;
  startSec: number;
  endSec: number;
  detail: (chart: BirthChartReading) => string;
}

const STAGES: StageDefinition[] = [
  {
    index: 0,
    title: 'Charting your birth sky',
    startSec: 0,
    endSec: 10,
    detail: (c) =>
      `Charting ${c.firstName}'s ${c.birthWindow.label.toLowerCase()} sky over ${c.location.label} — Julian Day ${c.julianDay.toFixed(2)}, Local Sidereal Time ${c.localSiderealTimeFormatted}.`,
  },
  {
    index: 1,
    title: 'Revealing your Sun sign',
    startSec: 10,
    endSec: 20,
    detail: (c) =>
      `Locking solar ecliptic longitude at ${c.sun.formattedDegree} ${c.sun.sign.name} — illuminating ${c.firstName}'s core vitality and direction.`,
  },
  {
    index: 2,
    title: 'Revealing your Moon sign',
    startSec: 20,
    endSec: 30,
    detail: (c) =>
      `Tracing lunar orbital longitude to ${c.moon.formattedDegree} ${c.moon.sign.name} — uncovering your emotional rhythm and instincts.`,
  },
  {
    index: 3,
    title: 'Revealing your Rising sign',
    startSec: 30,
    endSec: 40,
    detail: (c) =>
      c.timeUnknown
        ? `Estimating the Eastern Horizon at ${c.rising.formattedDegree} ${c.rising.sign.name} from 12:00 noon — your true Rising sign may differ without an exact birth time.`
        : `Anchoring the Eastern Horizon at ${c.rising.formattedDegree} ${c.rising.sign.name} — framing how you step into the world.`,
  },
  {
    index: 4,
    title: 'Writing your life chapters',
    startSec: 40,
    endSec: 50,
    detail: (c) =>
      `Weaving ${c.firstName}'s ${c.elementSummary.dominant}-led triad, Life Path ${c.lifePath.number} (${c.lifePath.title}), and ${c.lifeCycle.chapterTitle} chapter into personality, career, love, and health.`,
  },
  {
    index: 5,
    title: "Aligning today's horoscope",
    startSec: 50,
    endSec: 60,
    detail: (c) =>
      `Seeding ${c.firstName}'s forecast for ${c.readings.todayHoroscope.formattedDate} within Personal Year ${c.lifeCycle.personalYear}, plus your lucky number, colour, and day.`,
  },
];

function formatClock(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const ThreeMinuteExperience: React.FC<ThreeMinuteExperienceProps> = ({
  chart,
  onComplete,
  onCancel,
}) => {
  const [elapsedSec, setElapsedSec] = useState(0);

  useEffect(() => {
    const tickMs = 100;
    const timer = window.setInterval(() => {
      setElapsedSec((prev) => {
        const next = prev + tickMs / 1000;
        if (next >= TOTAL_DURATION_SECONDS) {
          window.clearInterval(timer);
          return TOTAL_DURATION_SECONDS;
        }
        return next;
      });
    }, tickMs);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (elapsedSec >= TOTAL_DURATION_SECONDS) {
      const doneTimer = window.setTimeout(onComplete, 450);
      return () => window.clearTimeout(doneTimer);
    }
  }, [elapsedSec, onComplete]);

  const progressPct = Math.min(100, (elapsedSec / TOTAL_DURATION_SECONDS) * 100);
  const remainingSec = Math.max(0, Math.ceil(TOTAL_DURATION_SECONDS - elapsedSec));
  const activeStageIndex = Math.min(
    STAGES.length - 1,
    Math.floor(elapsedSec / STAGE_DURATION_SECONDS)
  );
  const activeStage = STAGES[activeStageIndex];

  const sunRevealed = elapsedSec >= 10;
  const moonRevealed = elapsedSec >= 20;
  const risingRevealed = elapsedSec >= 30;

  return (
    <section
      aria-label="1-minute birth chart calculation and reveal"
      className="mx-auto max-w-4xl"
    >
      {/* Top Progress Header */}
      <div className="mb-5 rounded-2xl border border-[#E5DEC9] bg-white p-5 shadow-[0_2px_10px_rgba(31,28,24,0.03)] sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium text-[#7A7266]">
              Reading for {chart.name} · Stage {activeStageIndex + 1} of{' '}
              {STAGES.length}
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-[-0.025em] text-[#1F1C18] sm:text-3xl">
              {activeStage.title}
            </h2>
          </div>

          <div className="flex items-baseline gap-2.5 sm:text-right">
            <span
              className="font-mono text-2xl font-medium tabular-nums text-[#1F1C18] sm:text-3xl"
              aria-live="off"
            >
              {formatClock(elapsedSec)}
            </span>
            <span className="font-mono text-xs tabular-nums text-[#7A7266]">
              / 01:00 ({formatClock(remainingSec)} left)
            </span>
          </div>
        </div>

        {/* Crisp Progress Rail */}
        <div
          className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[#EFE9DA]"
          role="progressbar"
          aria-label="1-minute reading progress"
          aria-valuenow={Math.round(progressPct)}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-full origin-left bg-[#1F1C18] transition-transform duration-150 ease-linear"
            style={{ transform: `scaleX(${progressPct / 100})` }}
          />
        </div>

        <p className="mt-3.5 text-sm leading-relaxed text-[#5C554C]">
          {activeStage.detail(chart)}
        </p>
      </div>

      {/* Main 2-Column Stage */}
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
        {/* Left: Ink-Drawn Astrolabe Wheel */}
        <div className="rounded-2xl border border-[#E5DEC9] bg-white p-5 shadow-[0_2px_10px_rgba(31,28,24,0.03)] lg:col-span-5">
          <NatalWheelSvg
            sunLon={chart.sun.longitude}
            moonLon={chart.moon.longitude}
            ascLon={chart.rising.longitude}
            showSun={sunRevealed}
            showMoon={moonRevealed}
            showRising={risingRevealed}
            isAnimating={true}
            sizeClass="w-full max-w-[300px]"
          />
          <div className="mt-3 border-t border-[#EFE9DA] pt-3 text-center text-xs text-[#6B645B]">
            <span className="font-medium text-[#1F1C18]">{chart.location.label}</span>
            <span aria-hidden="true" className="mx-2 text-[#B5AD9E]">
              ·
            </span>
            <span className="font-mono tabular-nums">
              {chart.coordinatesFormatted}
            </span>
          </div>
        </div>

        {/* Right: Progressive Sign Reveals & 6-Stage Sequence */}
        <div className="space-y-4 lg:col-span-7">
          {/* Big Three Slots */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              {
                label: 'Sun Sign',
                revealed: sunRevealed,
                unlockAt: '0:10',
                placement: chart.sun,
              },
              {
                label: 'Moon Sign',
                revealed: moonRevealed,
                unlockAt: '0:20',
                placement: chart.moon,
              },
              {
                label: chart.timeUnknown ? 'Rising Sign (Est.)' : 'Rising Sign',
                revealed: risingRevealed,
                unlockAt: '0:30',
                placement: chart.rising,
              },
            ].map((item) => (
              <div
                key={item.label}
                className={`rounded-2xl border p-4 transition-colors duration-300 ${
                  item.revealed
                    ? 'border-[#1F1C18] bg-[#FFF8E3]'
                    : 'border-[#E5DEC9] bg-white'
                }`}
              >
                <p className="text-xs font-medium text-[#7A7266]">
                  {item.label}
                </p>

                {item.revealed ? (
                  <div className="mt-2.5">
                    <div className="flex items-center gap-2">
                      <ZodiacGlyph
                        signIndex={item.placement.signIndex}
                        className="h-5 w-5 shrink-0 text-[#1F1C18]"
                      />
                      <span className="font-display text-xl font-bold tracking-tight text-[#1F1C18]">
                        {item.placement.sign.name}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-xs tabular-nums text-[#5C554C]">
                      {item.placement.formattedDegree} · {item.placement.sign.element}
                    </p>
                  </div>
                ) : (
                  <div className="mt-2.5">
                    <p className="font-display text-base font-semibold text-[#9A9285]">
                      Calculating…
                    </p>
                    <p className="mt-1 font-mono text-xs tabular-nums text-[#9A9285]">
                      Reveals at {item.unlockAt}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* 6-Stage Sequence */}
          <div className="rounded-2xl border border-[#E5DEC9] bg-white p-5 shadow-[0_2px_10px_rgba(31,28,24,0.03)]">
            <h3 className="font-display text-sm font-bold text-[#1F1C18]">
              Reading stages
            </h3>
            <ol className="mt-3 divide-y divide-[#F0EADD]">
              {STAGES.map((stage) => {
                const isDone = elapsedSec >= stage.endSec;
                const isCurrent =
                  elapsedSec >= stage.startSec && elapsedSec < stage.endSec;

                return (
                  <li
                    key={stage.index}
                    className="flex items-center justify-between gap-4 py-2.5 first:pt-0 last:pb-0"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border font-mono text-xs tabular-nums ${
                          isDone
                            ? 'border-[#1F1C18] bg-[#1F1C18] text-white'
                            : isCurrent
                              ? 'border-[#1F1C18] bg-[#F4C95D] font-semibold text-[#1F1C18]'
                              : 'border-[#DDD5C3] text-[#9A9285]'
                        }`}
                      >
                        {isDone ? (
                          <Check aria-hidden="true" className="h-3.5 w-3.5" />
                        ) : (
                          stage.index + 1
                        )}
                      </span>
                      <span
                        className={`truncate text-sm ${
                          isCurrent
                            ? 'font-semibold text-[#1F1C18]'
                            : isDone
                              ? 'text-[#3A352E]'
                              : 'text-[#9A9285]'
                        }`}
                      >
                        {stage.title}
                      </span>
                    </div>

                    <span className="shrink-0 font-mono text-xs tabular-nums text-[#7A7266]">
                      {isDone
                        ? 'Done'
                        : isCurrent
                          ? 'Active'
                          : formatClock(stage.startSec)}
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={onCancel}
              className="min-h-[44px] cursor-pointer px-2 py-2 text-sm font-medium text-[#6B645B] underline-offset-4 transition-colors hover:text-[#1F1C18] hover:underline whitespace-nowrap"
            >
              Edit birth details
            </button>

            <button
              type="button"
              onClick={onComplete}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border-2 border-[#1F1C18] bg-[#F4C95D] px-4 py-2 text-xs font-bold text-[#1F1C18] shadow-[0_2px_0_#1F1C18] transition-all hover:bg-[#F7D372] active:translate-y-[1px] active:shadow-none whitespace-nowrap"
            >
              <SkipForward aria-hidden="true" className="h-3.5 w-3.5" />
              <span>Reveal Full Reading Now</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
