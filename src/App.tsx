import React, { useEffect, useState } from 'react';
import { Coffee } from 'lucide-react';
import {
  calculateBirthChart,
  validateBirthForm,
  type BirthChartReading,
  type BirthFormInput,
  type ValidationErrors,
} from './utils/astrology';
import { BUY_ME_A_COFFEE_URL } from './utils/siteConfig';
import { StarfieldBackdrop } from './components/StarfieldBackdrop';
import { BirthDetailsForm } from './components/BirthDetailsForm';
import { ThreeMinuteExperience } from './components/ThreeMinuteExperience';
import { ChartResults } from './components/ChartResults';

type AppPhase = 'form' | 'ritual' | 'results';

const INITIAL_FORM: BirthFormInput = {
  name: '',
  dateOfBirth: '',
  timeOfBirth: '',
  timeUnknown: false,
  location: '',
  selectedCity: null,
};

export default function App() {
  const [phase, setPhase] = useState<AppPhase>('form');
  const [formInput, setFormInput] = useState<BirthFormInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [reading, setReading] = useState<BirthChartReading | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      const sample: BirthFormInput = {
        name: 'Maya Lin',
        dateOfBirth: '1994-07-24',
        timeOfBirth: '08:30',
        timeUnknown: false,
        location: 'Tokyo, Japan',
        selectedCity: null,
      };
      setFormInput(sample);
      setReading(calculateBirthChart(sample));
      setPhase('results');
    }
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFormChange = (next: BirthFormInput) => {
    setFormInput(next);
    if (Object.keys(errors).length > 0) {
      setErrors(validateBirthForm(next));
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateBirthForm(formInput);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const computedChart = calculateBirthChart(formInput);
    setReading(computedChart);
    setPhase('ritual');
    scrollToTop();
  };

  const handleRitualComplete = () => {
    setPhase('results');
    scrollToTop();
  };

  const handleCancelRitual = () => {
    setPhase('form');
    scrollToTop();
  };

  const handleRestart = () => {
    setReading(null);
    setFormInput(INITIAL_FORM);
    setErrors({});
    setPhase('form');
    scrollToTop();
  };

  return (
    <div
      data-phase={phase}
      className="relative flex min-h-screen flex-col text-[#1F1C18]"
    >
      <StarfieldBackdrop />

      {/* Minimal Calm Header (like TwoStrangers / Next Stranger) */}
      <header className="relative z-10 border-b border-[#EAE3D2] bg-[#FAF6EC]/85 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-6 px-5 py-3.5 sm:px-8">
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex cursor-pointer items-center gap-2.5 font-display text-base font-bold tracking-tight text-[#1F1C18] transition-opacity hover:opacity-75 whitespace-nowrap shrink-0"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg border-2 border-[#1F1C18] bg-[#F4C95D]">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-3.5 w-3.5 text-[#1F1C18]"
                fill="currentColor"
              >
                <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
              </svg>
            </span>
            <span>Know Your Future</span>
          </button>

          <div className="flex items-center gap-4">
            <p className="hidden text-xs font-medium text-[#7A7266] md:block whitespace-nowrap">
              Free birth-chart reading · runs in your browser
            </p>
            <a
              href={BUY_ME_A_COFFEE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#1F1C18] bg-[#FFF8E3] px-3 py-1.5 text-xs font-bold text-[#1F1C18] shadow-[0_2px_0_#1F1C18] transition-all hover:bg-[#F4C95D] active:translate-y-[1px] active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F1C18] whitespace-nowrap shrink-0"
            >
              <Coffee aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
              <span>Buy me a coffee</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Single-Page Canvas */}
      <main className="relative z-10 flex-1 px-5 py-9 sm:px-8 sm:py-12">
        {phase === 'form' && (
          <div className="mx-auto max-w-xl">
            {/* Charming Minimal Ink Emblem + Bold Tight Hero (inspired by TwoStrangers, Jellykit & Next Stranger) */}
            <div className="text-center">
              <div
                aria-hidden="true"
                className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-[#1F1C18] bg-[#F4C95D] shadow-[0_3px_0_#1F1C18]"
              >
                <svg
                  viewBox="0 0 32 32"
                  className="h-8 w-8 text-[#1F1C18]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="16" cy="16" r="6" />
                  <path d="M16 4V7" />
                  <path d="M16 25V28" />
                  <path d="M4 16H7" />
                  <path d="M25 16H28" />
                  <path d="M7.5 7.5L9.7 9.7" />
                  <path d="M22.3 22.3L24.5 24.5" />
                  <path d="M24.5 7.5L22.3 9.7" />
                  <path d="M9.7 22.3L7.5 24.5" />
                </svg>
              </div>

              <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-[-0.035em] text-[#1F1C18] sm:text-[52px]">
                Know your future{' '}
                <span className="inline-block rounded-lg bg-[#F4C95D] px-2.5 py-0.5">
                  in 1 minute.
                </span>
              </h1>

              <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-[#5C554C]">
                Enter your birth details once to reveal your Sun, Moon, and Rising signs,
                life insights, lucky signatures, and today&apos;s horoscope. Private and free.
              </p>
            </div>

            {/* Clean Centered Details Form */}
            <div className="mt-7">
              <BirthDetailsForm
                value={formInput}
                errors={errors}
                onChange={handleFormChange}
                onSubmit={handleFormSubmit}
              />
            </div>

            {/* Quiet Unboxed Summary Row */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-[#7A7266]">
              <span>Sun, Moon &amp; Rising</span>
              <span aria-hidden="true">·</span>
              <span>5 Life Chapters</span>
              <span aria-hidden="true">·</span>
              <span>Daily Seeded Horoscope</span>
              <span aria-hidden="true">·</span>
              <span>Zero Data Sent</span>
            </div>
          </div>
        )}

        {phase === 'ritual' && reading && (
          <ThreeMinuteExperience
            chart={reading}
            onComplete={handleRitualComplete}
            onCancel={handleCancelRitual}
          />
        )}

        {phase === 'results' && reading && (
          <ChartResults chart={reading} onRestart={handleRestart} />
        )}
      </main>

      {/* Quiet Centered Footer Disclaimer */}
      <footer className="relative z-10 border-t border-[#EAE3D2] py-6">
        <div className="mx-auto flex max-w-4xl flex-col items-center justify-center gap-2 px-5 text-center text-xs leading-relaxed text-[#827A6E] sm:px-8">
          <p>
            Know Your Future · For guidance and entertainment only, not a guarantee. All
            calculations run locally in your browser — nothing is stored or sent anywhere.
          </p>
          <p>
            Free and private ·{' '}
            <a
              href={BUY_ME_A_COFFEE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#1F1C18] underline decoration-[#D8CFAF] underline-offset-4 transition-colors hover:decoration-[#1F1C18]"
            >
              Support this project on Buy Me a Coffee
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
