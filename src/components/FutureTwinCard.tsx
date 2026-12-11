import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  formatFutureTwinLine,
  type BirthChartReading,
} from '../utils/astrology';
import { CREATOR_X_HANDLE, CREATOR_X_URL } from '../utils/siteConfig';
import { ZodiacGlyph } from './ZodiacGlyph';

interface FutureTwinCardProps {
  chart: BirthChartReading;
}

export const FutureTwinCard: React.FC<FutureTwinCardProps> = ({ chart }) => {
  const [hasClicked, setHasClicked] = useState(false);

  const personalizedLine = formatFutureTwinLine(chart);

  return (
    <section
      aria-label="Future Twin"
      className="rounded-2xl border-2 border-[#1F1C18] bg-white p-6 shadow-[0_4px_0_#1F1C18] sm:p-8"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            {/* Monochrome interlocking twin-orbit emblem */}
            <span
              aria-hidden="true"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#1F1C18] bg-[#FFF8E3] text-[#1F1C18]"
            >
              <svg
                viewBox="0 0 28 28"
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="14" r="6.5" />
                <circle cx="17" cy="14" r="6.5" />
                <circle cx="14" cy="14" r="1.4" fill="currentColor" stroke="none" />
              </svg>
            </span>
            <p className="text-xs font-semibold text-[#7A7266]">
              Future Twin · Anonymous Chart Pairing
            </p>
          </div>

          <h3 className="mt-4 font-display text-2xl font-extrabold tracking-[-0.025em] text-[#1F1C18] sm:text-3xl">
            Your Future Twin is out there
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-[#5C554C] sm:text-base">
            Soon you&apos;ll be able to talk anonymously with someone who has a similar
            birth chart and is in the same life phase as you.
          </p>

          {/* Personalized chart echo */}
          <div className="mt-5 rounded-xl border border-[#E5DEC9] bg-[#FAF6EC] px-4 py-3.5 sm:px-5">
            <p className="text-sm font-medium leading-relaxed text-[#1F1C18] sm:text-[15px]">
              &ldquo;{personalizedLine}&rdquo;
            </p>
            <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#6B645B]">
              <span className="inline-flex items-center gap-1.5">
                <ZodiacGlyph
                  signIndex={chart.sun.signIndex}
                  className="h-3.5 w-3.5 text-[#1F1C18]"
                />
                <span>{chart.sun.sign.name} Sun</span>
              </span>
              <span aria-hidden="true" className="text-[#C4BCAE]">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ZodiacGlyph
                  signIndex={chart.moon.signIndex}
                  className="h-3.5 w-3.5 text-[#1F1C18]"
                />
                <span>{chart.moon.sign.name} Moon</span>
              </span>
              <span aria-hidden="true" className="text-[#C4BCAE]">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ZodiacGlyph
                  signIndex={chart.rising.signIndex}
                  className="h-3.5 w-3.5 text-[#1F1C18]"
                />
                <span>
                  {chart.rising.sign.name} Rising{chart.timeUnknown ? ' (Est.)' : ''}
                </span>
              </span>
              <span aria-hidden="true" className="text-[#C4BCAE]">
                ·
              </span>
              <span>{chart.lifeCycle.chapterTitle}</span>
            </div>
          </div>
        </div>

        {/* Action column / In-card reveal */}
        <div className="shrink-0 lg:w-72">
          {!hasClicked ? (
            <button
              type="button"
              onClick={() => setHasClicked(true)}
              className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-[#1F1C18] bg-[#F4C95D] px-5 py-3 text-sm font-bold text-[#1F1C18] shadow-[0_3px_0_#1F1C18] transition-all hover:bg-[#F7D372] active:translate-y-[2px] active:shadow-[0_1px_0_#1F1C18] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F1C18] whitespace-nowrap"
            >
              <span>Talk to your Future Twin</span>
              <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
            </button>
          ) : (
            <div
              role="status"
              aria-live="polite"
              className="rounded-xl border border-[#E5D7AE] bg-[#FFF9E6] p-4"
            >
              <p className="font-display text-base font-bold tracking-tight text-[#1F1C18]">
                Coming soon.
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[#4E473D]">
                Liked it? Give Shubham Dutt a follow on&nbsp;X.
              </p>
              <a
                href={CREATOR_X_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-xl border-2 border-[#1F1C18] bg-white px-4 py-2 text-xs font-bold text-[#1F1C18] shadow-[0_2px_0_#1F1C18] transition-all hover:bg-[#F4C95D] active:translate-y-[1px] active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F1C18] whitespace-nowrap"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-3.5 w-3.5 shrink-0 fill-current"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
                <span>Follow {CREATOR_X_HANDLE}</span>
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
