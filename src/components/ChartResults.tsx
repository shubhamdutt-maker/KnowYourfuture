import React, { useRef, useState } from 'react';
import { Check, Coffee, RotateCcw, Share2, X } from 'lucide-react';
import {
  formatShareText,
  type BirthChartReading,
  type CelestialPlacement,
} from '../utils/astrology';
import { BUY_ME_A_COFFEE_URL } from '../utils/siteConfig';
import { NatalWheelSvg } from './NatalWheelSvg';
import { ZodiacGlyph } from './ZodiacGlyph';
import { FutureTwinCard } from './FutureTwinCard';

interface ChartResultsProps {
  chart: BirthChartReading;
  onRestart: () => void;
}

interface PlacementBlockProps {
  roleLabel: string;
  subtitle: string;
  placement: CelestialPlacement;
  summary: string;
  estimateNote?: string;
}

const PlacementBlock: React.FC<PlacementBlockProps> = ({
  roleLabel,
  subtitle,
  placement,
  summary,
  estimateNote,
}) => {
  return (
    <article className="rounded-2xl border border-[#E5DEC9] bg-white p-6 shadow-[0_2px_10px_rgba(31,28,24,0.03)]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-semibold text-[#7A7266]">
          {roleLabel} · {subtitle}
        </p>
        <span className="font-mono text-xs tabular-nums text-[#7A7266]">
          {placement.formattedDegree}
        </span>
      </div>

      <div className="mt-3 flex items-center gap-3.5">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E5DEC9] bg-[#FFF8E3] text-[#1F1C18]">
          <ZodiacGlyph signIndex={placement.signIndex} className="h-5 w-5" />
        </span>
        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
          <h3 className="font-display text-2xl font-bold tracking-tight text-[#1F1C18]">
            {placement.sign.name}
          </h3>
          <span className="text-sm font-medium text-[#7A7266]">
            {placement.sign.archetype}
          </span>
        </div>
      </div>

      <p className="mt-3 text-xs text-[#7A7266]">
        <span>{placement.sign.element} Element</span>
        <span aria-hidden="true" className="mx-2 text-[#C4BCAE]">
          ·
        </span>
        <span>{placement.sign.modality}</span>
        <span aria-hidden="true" className="mx-2 text-[#C4BCAE]">
          ·
        </span>
        <span>Ruled by {placement.sign.ruler}</span>
      </p>

      <p className="mt-3 text-sm leading-relaxed text-[#454038]">{summary}</p>

      {estimateNote && (
        <p className="mt-3.5 rounded-xl border border-[#E5D7AE] bg-[#FFF9E6] px-3.5 py-2.5 text-xs leading-relaxed text-[#5C4E2E]">
          {estimateNote}
        </p>
      )}
    </article>
  );
};

type ShareStatus = 'idle' | 'shared' | 'copied' | 'fallback';

export const ChartResults: React.FC<ChartResultsProps> = ({
  chart,
  onRestart,
}) => {
  const [shareStatus, setShareStatus] = useState<ShareStatus>('idle');
  const shareResetTimerRef = useRef<number | null>(null);
  const shareTextareaRef = useRef<HTMLTextAreaElement | null>(null);

  const shareText = formatShareText(chart);

  const scheduleIdleReset = () => {
    if (shareResetTimerRef.current) {
      window.clearTimeout(shareResetTimerRef.current);
    }
    shareResetTimerRef.current = window.setTimeout(() => {
      setShareStatus('idle');
    }, 4000);
  };

  const handleShare = async () => {
    if (shareResetTimerRef.current) {
      window.clearTimeout(shareResetTimerRef.current);
    }

    try {
      if (typeof navigator !== 'undefined' && navigator.share) {
        await navigator.share({
          title: `${chart.name}'s Birth-Chart Reading`,
          text: shareText,
          url: 'https://knowyourfuture.pages.dev/',
        });
        setShareStatus('shared');
        scheduleIdleReset();
        return;
      }
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        return;
      }
    }

    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareText);
        setShareStatus('copied');
        scheduleIdleReset();
        return;
      }
    } catch {
      // Fall through to execCommand fallback
    }

    try {
      const textarea = document.createElement('textarea');
      textarea.value = shareText;
      textarea.setAttribute('readonly', 'true');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const copied = document.execCommand('copy');
      document.body.removeChild(textarea);
      if (copied) {
        setShareStatus('copied');
        scheduleIdleReset();
        return;
      }
    } catch {
      // Fall through to manual copy box
    }

    setShareStatus('fallback');
    window.setTimeout(() => {
      shareTextareaRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
      shareTextareaRef.current?.focus();
      shareTextareaRef.current?.select();
    }, 50);
  };

  const { readings, lucky } = chart;
  const shareSucceeded = shareStatus === 'copied' || shareStatus === 'shared';
  const shareButtonLabel =
    shareStatus === 'copied'
      ? 'Copied Summary'
      : shareStatus === 'shared'
        ? 'Reading Shared'
        : 'Share Result';

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      {/* Balanced Results Summary Header Card */}
      <section
        aria-label="Birth chart summary header"
        className="rounded-2xl border border-[#E5DEC9] bg-white p-6 shadow-[0_2px_10px_rgba(31,28,24,0.03)] sm:p-7"
      >
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-semibold text-[#7A7266]">
              Personal birth chart · calculated locally in your browser
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-[-0.03em] text-[#1F1C18] sm:text-4xl">
              {chart.name}&apos;s reading.
            </h2>
            <p className="mt-2.5 text-sm text-[#5C554C]">
              <span>Born {chart.birthDateFormatted}</span>
              <span aria-hidden="true" className="mx-2 text-[#C4BCAE]">
                ·
              </span>
              <span>{chart.birthTimeFormatted}</span>
              <span aria-hidden="true" className="mx-2 text-[#C4BCAE]">
                ·
              </span>
              <span>{chart.location.label}</span>
              <span aria-hidden="true" className="mx-2 text-[#C4BCAE]">
                ·
              </span>
              <span className="font-mono text-xs tabular-nums text-[#7A7266] whitespace-nowrap">
                {chart.coordinatesFormatted}
              </span>
            </p>
          </div>

          <div className="flex flex-col gap-3 lg:items-end">
            <p className="text-xs font-medium text-[#6B645B] lg:text-right">
              <span className="font-semibold text-[#1F1C18]">
                {chart.sun.sign.name} Sun
              </span>
              <span aria-hidden="true" className="mx-1.5 text-[#C4BCAE]">
                ·
              </span>
              <span className="font-semibold text-[#1F1C18]">
                {chart.moon.sign.name} Moon
              </span>
              <span aria-hidden="true" className="mx-1.5 text-[#C4BCAE]">
                ·
              </span>
              <span className="font-semibold text-[#1F1C18]">
                {chart.rising.sign.name} Rising{chart.timeUnknown ? ' (Est.)' : ''}
              </span>
            </p>

            <div className="grid grid-cols-2 gap-2.5 sm:flex sm:items-center sm:gap-3">
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border-2 border-[#1F1C18] bg-[#F4C95D] px-3 py-2 text-xs font-bold text-[#1F1C18] shadow-[0_3px_0_#1F1C18] transition-all hover:bg-[#F7D372] active:translate-y-[2px] active:shadow-[0_1px_0_#1F1C18] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F1C18] sm:gap-2 sm:px-5 sm:text-sm whitespace-nowrap shrink-0"
              >
                {shareSucceeded ? (
                  <Check aria-hidden="true" className="h-4 w-4 shrink-0" />
                ) : (
                  <Share2 aria-hidden="true" className="h-4 w-4 shrink-0" />
                )}
                <span>{shareButtonLabel}</span>
              </button>

              <button
                type="button"
                onClick={onRestart}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#DDD5C3] bg-[#FCFBF7] px-3 py-2 text-xs font-semibold text-[#1F1C18] transition-colors hover:border-[#1F1C18] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F1C18] sm:gap-2 sm:px-5 sm:text-sm whitespace-nowrap shrink-0"
              >
                <RotateCcw
                  aria-hidden="true"
                  className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4"
                />
                <span>Check Someone Else</span>
              </button>
            </div>
          </div>
        </div>

        {shareSucceeded && (
          <p
            role="status"
            aria-live="polite"
            className="mt-4 border-t border-[#EFE9DA] pt-3 text-xs font-semibold text-[#1F1C18]"
          >
            {shareStatus === 'copied'
              ? 'Reading summary copied to clipboard (birth date, time, and location are excluded).'
              : 'Reading summary shared.'}
          </p>
        )}

        {shareStatus === 'fallback' && (
          <div
            role="status"
            aria-live="polite"
            className="mt-4 rounded-xl border border-[#E5D7AE] bg-[#FFF9E6] p-4"
          >
            <div className="flex items-start justify-between gap-3">
              <p className="text-xs font-semibold text-[#1F1C18]">
                Automatic copy isn&apos;t available here — select and copy your summary below (birth date, time, and location are excluded):
              </p>
              <button
                type="button"
                onClick={() => setShareStatus('idle')}
                aria-label="Close manual share summary"
                className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#E5D7AE] bg-white text-[#5C554C] transition-colors hover:border-[#1F1C18] hover:text-[#1F1C18]"
              >
                <X aria-hidden="true" className="h-3.5 w-3.5" />
              </button>
            </div>
            <textarea
              ref={shareTextareaRef}
              readOnly
              rows={6}
              aria-label="Shareable reading summary"
              value={shareText}
              onFocus={(e) => e.currentTarget.select()}
              onClick={(e) => e.currentTarget.select()}
              className="mt-2.5 w-full resize-none rounded-lg border border-[#DDD5C3] bg-white p-3 font-mono text-xs leading-relaxed text-[#1F1C18] focus:border-[#1F1C18] focus:outline-none"
            />
          </div>
        )}
      </section>

      {/* Big Three Triad + Ink Natal Wheel */}
      <section aria-label="Sun, Moon, and Rising signs">
        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
          {/* Left: Natal Chart Wheel */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#E5DEC9] bg-white p-6 shadow-[0_2px_10px_rgba(31,28,24,0.03)] lg:col-span-5">
            <div className="my-auto">
              <NatalWheelSvg
                sunLon={chart.sun.longitude}
                moonLon={chart.moon.longitude}
                ascLon={chart.rising.longitude}
                showSun={true}
                showMoon={true}
                showRising={true}
                isAnimating={false}
                sizeClass="w-full max-w-[340px]"
              />
            </div>

            <div className="mt-5 border-t border-[#EFE9DA] pt-4">
              <p className="text-xs font-semibold text-[#1F1C18]">
                Dominant Element: {chart.elementSummary.dominant}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#5C554C]">
                {chart.elementSummary.description}
              </p>
              <p className="mt-3.5 font-mono text-xs tabular-nums text-[#827A6E]">
                JD {chart.julianDay.toFixed(2)} · LST {chart.localSiderealTimeFormatted}
              </p>
              {chart.timeUnknown && (
                <p className="mt-1.5 text-xs text-[#7A6B45]">
                  Calculated at 12:00 noon — Rising sign is an estimate and may differ with an exact birth time.
                </p>
              )}
            </div>
          </div>

          {/* Right: Sun, Moon, Rising Cards */}
          <div className="space-y-4 lg:col-span-7">
            <PlacementBlock
              roleLabel="Sun Sign"
              subtitle="Core Identity & Vitality"
              placement={chart.sun}
              summary={chart.sun.sign.sunSummary}
            />
            <PlacementBlock
              roleLabel="Moon Sign"
              subtitle="Emotional World & Instincts"
              placement={chart.moon}
              summary={chart.moon.sign.moonSummary}
            />
            <PlacementBlock
              roleLabel={
                chart.timeUnknown ? 'Rising Sign (Estimated)' : 'Rising Sign'
              }
              subtitle="Eastern Horizon & Life Path"
              placement={chart.rising}
              summary={chart.rising.sign.risingSummary}
              estimateNote={
                chart.timeUnknown
                  ? "Estimated using 12:00 noon because your exact birth time wasn't entered — your true Rising sign changes roughly every two hours and may be different."
                  : undefined
              }
            />
          </div>
        </div>
      </section>

      {/* Personal Blueprint Strip (Birth Moment, Life Path, Current Life Chapter) */}
      <section
        aria-label="Personal birth moment, Life Path number, and current life chapter"
        className="rounded-2xl border border-[#E5DEC9] bg-white shadow-[0_2px_10px_rgba(31,28,24,0.03)]"
      >
        <div className="grid grid-cols-1 divide-y divide-[#EFE9DA] md:grid-cols-3 md:divide-x md:divide-y-0">
          {/* Birth Moment */}
          <div className="p-6">
            <p className="text-xs font-semibold text-[#7A7266]">Birth Moment</p>
            <p className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#1F1C18]">
              {chart.birthWindow.label}
            </p>
            <p className="mt-1 text-xs font-medium text-[#7A7266]">
              {chart.birthTimeFormatted} · {chart.location.label.split(',')[0]}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-[#5C554C]">
              {chart.birthWindow.atmosphere}
            </p>
          </div>

          {/* Life Path Number */}
          <div className="p-6">
            <p className="text-xs font-semibold text-[#7A7266]">
              Life Path Number
            </p>
            <div className="mt-2 flex items-baseline gap-2.5">
              <span className="font-display text-3xl font-extrabold tabular-nums tracking-tight text-[#1F1C18]">
                {chart.lifePath.number}
              </span>
              <span className="font-display text-lg font-bold tracking-tight text-[#1F1C18]">
                {chart.lifePath.title}
              </span>
            </div>
            <p className="mt-1 text-xs font-medium text-[#7A7266]">
              Numerological archetype · {chart.birthDateFormatted}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-[#5C554C]">
              {chart.lifePath.summary}
            </p>
          </div>

          {/* Current Life Chapter */}
          <div className="p-6">
            <p className="text-xs font-semibold text-[#7A7266]">
              Current Life Chapter
            </p>
            <p className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#1F1C18]">
              {chart.lifeCycle.chapterTitle}
            </p>
            <p className="mt-1 text-xs font-medium text-[#7A7266]">
              {chart.lifeCycle.cycleLabel} · Personal Year{' '}
              {chart.lifeCycle.personalYear} ({chart.lifeCycle.personalYearTheme})
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-[#5C554C]">
              {chart.lifeCycle.insight}
            </p>
          </div>
        </div>
      </section>

      {/* Lucky Signatures Strip */}
      <section
        aria-label="Lucky number, lucky colour, and lucky day"
        className="rounded-2xl border border-[#E5DEC9] bg-white shadow-[0_2px_10px_rgba(31,28,24,0.03)]"
      >
        <div className="grid grid-cols-1 divide-y divide-[#EFE9DA] md:grid-cols-3 md:divide-x md:divide-y-0">
          {/* Lucky Number */}
          <div className="p-6">
            <p className="text-xs font-semibold text-[#7A7266]">Lucky Number</p>
            <p className="mt-2 font-display text-4xl font-extrabold tabular-nums tracking-tight text-[#1F1C18]">
              {lucky.number}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#5C554C]">
              Resonates with your {chart.sun.sign.name}–{chart.moon.sign.name} alignment for timing choices and fresh starts.
            </p>
          </div>

          {/* Lucky Colour */}
          <div className="p-6">
            <p className="text-xs font-semibold text-[#7A7266]">Lucky Colour</p>
            <div className="mt-2.5 flex items-center gap-3.5">
              <span
                aria-hidden="true"
                className="h-9 w-9 shrink-0 rounded-lg border border-[#1F1C18]/20"
                style={{ backgroundColor: lucky.colour.hex }}
              />
              <div>
                <p className="font-display text-2xl font-bold tracking-tight text-[#1F1C18]">
                  {lucky.colour.name}
                </p>
                <p className="font-mono text-xs tabular-nums text-[#827A6E]">
                  {lucky.colour.hex}
                </p>
              </div>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-[#5C554C]">
              {lucky.colour.meaning}
            </p>
          </div>

          {/* Lucky Day */}
          <div className="p-6">
            <p className="text-xs font-semibold text-[#7A7266]">Lucky Day</p>
            <p className="mt-2 font-display text-4xl font-extrabold tracking-tight text-[#1F1C18]">
              {lucky.day.day}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#5C554C]">
              Ruled by {lucky.day.ruler} — {lucky.day.note}
            </p>
          </div>
        </div>
      </section>

      {/* Today's Horoscope Feature (Warm Cream Highlight Card like Jellykit's featured panel) */}
      <section
        aria-label="Today's horoscope"
        className="rounded-2xl border border-[#E5D7AE] bg-[#FFF9E6] p-6 sm:p-8"
      >
        <div className="flex flex-col gap-2 border-b border-[#E8DCBA] pb-5 sm:flex-row sm:items-baseline sm:justify-between">
          <div>
            <p className="text-xs font-semibold text-[#7A6B45]">
              Today&apos;s Horoscope · {readings.todayHoroscope.formattedDate}
            </p>
            <h3 className="mt-1.5 font-display text-2xl font-extrabold tracking-[-0.025em] text-[#1F1C18] sm:text-3xl">
              {readings.todayHoroscope.theme}
            </h3>
          </div>
          <p className="text-xs font-medium text-[#7A6B45]">
            For {chart.firstName} · {chart.sun.sign.name} Sun · Personal Year{' '}
            {chart.lifeCycle.personalYear}
          </p>
        </div>

        <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#2C2721]">
          {readings.todayHoroscope.forecast}
        </p>

        <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[#E8DCBA] pt-6 md:grid-cols-3">
          <div>
            <h4 className="text-xs font-bold text-[#1F1C18]">
              Today&apos;s Opportunity
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[#4E473D]">
              {readings.todayHoroscope.opportunity}
            </p>
          </div>
          <div>
            <h4 className="text-xs font-bold text-[#1F1C18]">
              Mindful Guidance
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[#4E473D]">
              {readings.todayHoroscope.guidance}
            </p>
          </div>
          <div>
            <h4 className="text-xs font-bold text-[#1F1C18]">Daily Focus</h4>
            <p className="mt-2 font-display text-lg font-bold leading-snug text-[#1F1C18]">
              &ldquo;{readings.todayHoroscope.mantra}&rdquo;
            </p>
          </div>
        </div>
      </section>

      {/* Four Deep Natal Reading Chapters */}
      <section aria-label="Life reading chapters">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <article className="rounded-2xl border border-[#E5DEC9] bg-white p-6 shadow-[0_2px_10px_rgba(31,28,24,0.03)] sm:p-7">
            <p className="text-xs font-semibold text-[#7A7266]">
              01. Personality
            </p>
            <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-[#1F1C18] sm:text-2xl">
              {readings.personality.headline}
            </h3>
            <div className="mt-4 space-y-3.5 text-sm leading-[1.7] text-[#454038] sm:text-[15px]">
              {readings.personality.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </article>

          <article className="rounded-2xl border border-[#E5DEC9] bg-white p-6 shadow-[0_2px_10px_rgba(31,28,24,0.03)] sm:p-7">
            <p className="text-xs font-semibold text-[#7A7266]">
              02. Career &amp; Money
            </p>
            <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-[#1F1C18] sm:text-2xl">
              {readings.careerAndMoney.headline}
            </h3>
            <div className="mt-4 space-y-3.5 text-sm leading-[1.7] text-[#454038] sm:text-[15px]">
              {readings.careerAndMoney.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </article>

          <article className="rounded-2xl border border-[#E5DEC9] bg-white p-6 shadow-[0_2px_10px_rgba(31,28,24,0.03)] sm:p-7">
            <p className="text-xs font-semibold text-[#7A7266]">
              03. Love &amp; Relationships
            </p>
            <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-[#1F1C18] sm:text-2xl">
              {readings.love.headline}
            </h3>
            <div className="mt-4 space-y-3.5 text-sm leading-[1.7] text-[#454038] sm:text-[15px]">
              {readings.love.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
            <p className="mt-5 border-t border-[#EFE9DA] pt-4 text-xs text-[#6B645B]">
              Harmonious affinities:{' '}
              <span className="font-bold text-[#1F1C18]">
                {readings.love.compatibleSigns.join(' · ')}
              </span>
            </p>
          </article>

          <article className="rounded-2xl border border-[#E5DEC9] bg-white p-6 shadow-[0_2px_10px_rgba(31,28,24,0.03)] sm:p-7">
            <p className="text-xs font-semibold text-[#7A7266]">
              04. Health &amp; Vitality
            </p>
            <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-[#1F1C18] sm:text-2xl">
              {readings.health.headline}
            </h3>
            <div className="mt-4 space-y-3.5 text-sm leading-[1.7] text-[#454038] sm:text-[15px]">
              {readings.health.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </article>
        </div>
      </section>

      {/* Future Twin Section */}
      <FutureTwinCard chart={chart} />

      {/* Bottom Action Bar */}
      <section
        aria-label="Share or restart reading"
        className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#E5DEC9] bg-white p-6 shadow-[0_2px_10px_rgba(31,28,24,0.03)] sm:flex-row sm:items-center sm:px-7"
      >
        <div>
          <h3 className="font-display text-xl font-bold tracking-tight text-[#1F1C18]">
            Check another birth chart
          </h3>
          <p className="mt-1 text-sm text-[#6B645B]">
            Restarting clears {chart.name}&apos;s birth details completely from browser memory.
          </p>
        </div>

        <div className="grid w-full grid-cols-2 gap-2.5 sm:flex sm:w-auto sm:items-center sm:gap-3">
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border-2 border-[#1F1C18] bg-[#F4C95D] px-3 py-2 text-xs font-bold text-[#1F1C18] shadow-[0_3px_0_#1F1C18] transition-all hover:bg-[#F7D372] active:translate-y-[2px] active:shadow-[0_1px_0_#1F1C18] sm:gap-2 sm:px-5 sm:text-sm whitespace-nowrap shrink-0"
          >
            {shareSucceeded ? (
              <Check aria-hidden="true" className="h-4 w-4 shrink-0" />
            ) : (
              <Share2 aria-hidden="true" className="h-4 w-4 shrink-0" />
            )}
            <span>{shareButtonLabel}</span>
          </button>

          <button
            type="button"
            onClick={onRestart}
            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#DDD5C3] bg-[#FCFBF7] px-3 py-2 text-xs font-semibold text-[#1F1C18] transition-colors hover:border-[#1F1C18] sm:gap-2 sm:px-5 sm:text-sm whitespace-nowrap shrink-0"
          >
            <RotateCcw
              aria-hidden="true"
              className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4"
            />
            <span>Check Someone Else</span>
          </button>
        </div>
      </section>
      {/* Buy Me a Coffee Patron Card */}
      <section
        aria-label="Support Know Your Future as a patron"
        className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#E5D7AE] bg-[#FFF9E6] p-6 sm:flex-row sm:items-center sm:px-7"
      >
        <div className="flex items-start gap-3.5">
          <span
            aria-hidden="true"
            className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-[#1F1C18] bg-[#F4C95D] text-[#1F1C18]"
          >
            <Coffee className="h-5 w-5" />
          </span>
          <div>
            <h3 className="font-display text-lg font-bold tracking-tight text-[#1F1C18] sm:text-xl">
              Enjoyed your reading, {chart.firstName}?
            </h3>
            <p className="mt-1 max-w-xl text-sm leading-relaxed text-[#5C554C]">
              Know Your Future stays 100% free and private. If this chart
              sparked a helpful reflection, become a patron and buy me a coffee.
            </p>
          </div>
        </div>

        <a
          href={BUY_ME_A_COFFEE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border-2 border-[#1F1C18] bg-[#F4C95D] px-5 py-2.5 text-sm font-bold text-[#1F1C18] shadow-[0_3px_0_#1F1C18] transition-all hover:bg-[#F7D372] active:translate-y-[2px] active:shadow-[0_1px_0_#1F1C18] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F1C18] sm:w-auto whitespace-nowrap shrink-0"
        >
          <Coffee aria-hidden="true" className="h-4 w-4 shrink-0" />
          <span>Buy Me a Coffee</span>
        </a>
      </section>
    </div>
  );
};
