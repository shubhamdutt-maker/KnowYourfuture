import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import {
  formatCityLabel,
  formatCoordinates,
  searchCities,
  type WorldCity,
} from '../utils/cities';
import type { BirthFormInput, ValidationErrors } from '../utils/astrology';

interface BirthDetailsFormProps {
  value: BirthFormInput;
  errors: ValidationErrors;
  onChange: (next: BirthFormInput) => void;
  onBegin: () => void;
}

const MONTHS = [
  { value: '01', label: 'January' },
  { value: '02', label: 'February' },
  { value: '03', label: 'March' },
  { value: '04', label: 'April' },
  { value: '05', label: 'May' },
  { value: '06', label: 'June' },
  { value: '07', label: 'July' },
  { value: '08', label: 'August' },
  { value: '09', label: 'September' },
  { value: '10', label: 'October' },
  { value: '11', label: 'November' },
  { value: '12', label: 'December' },
];

const DAYS = Array.from({ length: 31 }, (_, i) => {
  const num = i + 1;
  return { value: String(num).padStart(2, '0'), label: String(num) };
});

function parseIsoDateParts(iso: string): {
  year: string;
  month: string;
  day: string;
} {
  const match = iso.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return { year: '', month: '', day: '' };
  return { year: match[1], month: match[2], day: match[3] };
}

export const BirthDetailsForm: React.FC<BirthDetailsFormProps> = ({
  value,
  errors,
  onChange,
  onBegin,
}) => {
  const [cityMenuOpen, setCityMenuOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const blurTimeoutRef = useRef<number | null>(null);

  const initialParts = parseIsoDateParts(value.dateOfBirth);
  const [birthDay, setBirthDay] = useState(initialParts.day);
  const [birthMonth, setBirthMonth] = useState(initialParts.month);
  const [birthYear, setBirthYear] = useState(initialParts.year);
  const prevPropDateRef = useRef(value.dateOfBirth);

  // Sync local Day/Month/Year selects when parent resets or populates dateOfBirth externally
  useEffect(() => {
    if (value.dateOfBirth !== prevPropDateRef.current) {
      prevPropDateRef.current = value.dateOfBirth;
      const parts = parseIsoDateParts(value.dateOfBirth);
      setBirthDay(parts.day);
      setBirthMonth(parts.month);
      setBirthYear(parts.year);
    }
  }, [value.dateOfBirth]);

  const currentYear = new Date().getFullYear();
  const years = useMemo(() => {
    const list: string[] = [];
    for (let y = currentYear; y >= 1900; y--) {
      list.push(String(y));
    }
    return list;
  }, [currentYear]);

  const handleDatePartChange = (
    part: 'day' | 'month' | 'year',
    nextVal: string
  ) => {
    const nextDay = part === 'day' ? nextVal : birthDay;
    const nextMonth = part === 'month' ? nextVal : birthMonth;
    const nextYear = part === 'year' ? nextVal : birthYear;

    if (part === 'day') setBirthDay(nextVal);
    if (part === 'month') setBirthMonth(nextVal);
    if (part === 'year') setBirthYear(nextVal);

    const combined =
      nextYear && nextMonth && nextDay
        ? `${nextYear}-${nextMonth}-${nextDay}`
        : '';

    prevPropDateRef.current = combined;
    onChange({ ...value, dateOfBirth: combined });
  };

  const suggestions = useMemo(
    () => searchCities(value.location, 6),
    [value.location]
  );

  const selectCity = (city: WorldCity) => {
    onChange({
      ...value,
      location: formatCityLabel(city),
      selectedCity: city,
    });
    setCityMenuOpen(false);
    setHighlightedIndex(0);
  };

  const handleLocationKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (cityMenuOpen && suggestions.length > 0) {
        selectCity(suggestions[highlightedIndex]);
      }
      return;
    }

    if (!cityMenuOpen || suggestions.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightedIndex((prev) => (prev + 1) % suggestions.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightedIndex(
        (prev) => (prev - 1 + suggestions.length) % suggestions.length
      );
    } else if (e.key === 'Escape') {
      setCityMenuOpen(false);
    }
  };

  const selectClass = `w-full rounded-xl border bg-[#FCFBF7] px-3 py-2.5 text-sm text-[#1F1C18] transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1F1C18]/15 ${
    errors.dateOfBirth
      ? 'border-rose-500'
      : 'border-[#DDD5C3] hover:border-[#BDB4A0] focus:border-[#1F1C18]'
  }`;

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      noValidate
      className="rounded-2xl border border-[#E5DEC9] bg-white p-6 shadow-[0_2px_12px_rgba(31,28,24,0.04)] sm:p-8"
      aria-label="Birth chart details form"
    >
      <div className="space-y-4">
        {/* Name */}
        <div>
          <label
            htmlFor="birth-name"
            className="mb-1.5 block text-sm font-semibold text-[#1F1C18]"
          >
            Name
          </label>
          <input
            id="birth-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="e.g. Maya Lin"
            value={value.name}
            onChange={(e) => onChange({ ...value, name: e.target.value })}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'birth-name-error' : undefined}
            className={`w-full rounded-xl border bg-[#FCFBF7] px-3.5 py-2.5 text-sm text-[#1F1C18] placeholder:text-[#9A9285] transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1F1C18]/15 ${
              errors.name
                ? 'border-rose-500'
                : 'border-[#DDD5C3] hover:border-[#BDB4A0] focus:border-[#1F1C18]'
            }`}
          />
          {errors.name && (
            <p
              id="birth-name-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-rose-600"
            >
              {errors.name}
            </p>
          )}
        </div>

        {/* Date of Birth — Unambiguous Day / Month / Year selectors */}
        <fieldset
          aria-invalid={Boolean(errors.dateOfBirth)}
          aria-describedby={errors.dateOfBirth ? 'birth-date-error' : undefined}
        >
          <legend className="mb-1.5 block text-sm font-semibold text-[#1F1C18]">
            Date of Birth
          </legend>
          <div className="grid grid-cols-3 gap-2.5">
            <div>
              <label htmlFor="birth-day" className="sr-only">
                Birth Day
              </label>
              <select
                id="birth-day"
                name="birthDay"
                value={birthDay}
                onChange={(e) => handleDatePartChange('day', e.target.value)}
                className={selectClass}
              >
                <option value="">Day</option>
                {DAYS.map((d) => (
                  <option key={d.value} value={d.value}>
                    {d.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="birth-month" className="sr-only">
                Birth Month
              </label>
              <select
                id="birth-month"
                name="birthMonth"
                value={birthMonth}
                onChange={(e) => handleDatePartChange('month', e.target.value)}
                className={selectClass}
              >
                <option value="">Month</option>
                {MONTHS.map((m) => (
                  <option key={m.value} value={m.value}>
                    {m.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="birth-year" className="sr-only">
                Birth Year
              </label>
              <select
                id="birth-year"
                name="birthYear"
                value={birthYear}
                onChange={(e) => handleDatePartChange('year', e.target.value)}
                className={selectClass}
              >
                <option value="">Year</option>
                {years.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {errors.dateOfBirth && (
            <p
              id="birth-date-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-rose-600"
            >
              {errors.dateOfBirth}
            </p>
          )}
        </fieldset>

        {/* Time of Birth + Unknown toggle */}
        <div>
          <label
            htmlFor="birth-time"
            className="mb-1.5 block text-sm font-semibold text-[#1F1C18]"
          >
            Time of Birth
          </label>
          <input
            id="birth-time"
            name="timeOfBirth"
            type="time"
            disabled={Boolean(value.timeUnknown)}
            value={value.timeUnknown ? '12:00' : value.timeOfBirth}
            onChange={(e) =>
              onChange({ ...value, timeOfBirth: e.target.value })
            }
            aria-invalid={Boolean(errors.timeOfBirth)}
            aria-describedby={
              errors.timeOfBirth ? 'birth-time-error' : undefined
            }
            className={`w-full rounded-xl border bg-[#FCFBF7] px-3.5 py-2.5 font-mono text-sm tabular-nums text-[#1F1C18] transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1F1C18]/15 disabled:cursor-not-allowed disabled:bg-[#F3EFE4] disabled:text-[#9A9285] ${
              errors.timeOfBirth
                ? 'border-rose-500'
                : 'border-[#DDD5C3] hover:border-[#BDB4A0] focus:border-[#1F1C18]'
            }`}
          />
          {errors.timeOfBirth && (
            <p
              id="birth-time-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-rose-600"
            >
              {errors.timeOfBirth}
            </p>
          )}

          <label className="mt-2.5 flex cursor-pointer items-center gap-2 text-xs text-[#6B645B] transition-colors hover:text-[#1F1C18]">
            <input
              type="checkbox"
              checked={Boolean(value.timeUnknown)}
              onChange={(e) =>
                onChange({
                  ...value,
                  timeUnknown: e.target.checked,
                  timeOfBirth: e.target.checked ? '12:00' : value.timeOfBirth,
                })
              }
              className="h-4 w-4 rounded border-[#CFC6B4] accent-[#1F1C18]"
            />
            <span>
              I don&apos;t know my exact birth time (estimate using 12:00 noon)
            </span>
          </label>
        </div>

        {/* Location of Birth */}
        <div className="relative">
          <label
            htmlFor="birth-location"
            className="mb-1.5 block text-sm font-semibold text-[#1F1C18]"
          >
            Location of Birth
          </label>
          <div className="relative">
            <input
              id="birth-location"
              name="location"
              type="text"
              autoComplete="off"
              placeholder="City, Country (e.g. London, Mumbai, Tokyo, New York)"
              value={value.location}
              onFocus={() => {
                if (blurTimeoutRef.current) {
                  window.clearTimeout(blurTimeoutRef.current);
                }
                setCityMenuOpen(true);
              }}
              onBlur={() => {
                blurTimeoutRef.current = window.setTimeout(
                  () => setCityMenuOpen(false),
                  160
                );
              }}
              onChange={(e) => {
                onChange({
                  ...value,
                  location: e.target.value,
                  selectedCity: null,
                });
                setCityMenuOpen(true);
                setHighlightedIndex(0);
              }}
              onKeyDown={handleLocationKeyDown}
              aria-autocomplete="list"
              aria-expanded={cityMenuOpen && suggestions.length > 0}
              aria-controls="city-suggestions-listbox"
              aria-invalid={Boolean(errors.location)}
              aria-describedby={
                errors.location ? 'birth-location-error' : 'birth-location-hint'
              }
              className={`w-full rounded-xl border bg-[#FCFBF7] py-2.5 pl-3.5 pr-10 text-sm text-[#1F1C18] placeholder:text-[#9A9285] transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1F1C18]/15 ${
                errors.location
                  ? 'border-rose-500'
                  : 'border-[#DDD5C3] hover:border-[#BDB4A0] focus:border-[#1F1C18]'
              }`}
            />
            <MapPin
              aria-hidden="true"
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#827A6E]"
            />
          </div>

          {cityMenuOpen && suggestions.length > 0 && (
            <ul
              id="city-suggestions-listbox"
              role="listbox"
              aria-label="Matching world cities"
              className="absolute z-30 mt-1.5 max-h-56 w-full overflow-y-auto rounded-xl border border-[#DDD5C3] bg-white py-1 shadow-lg"
            >
              {suggestions.map((city, idx) => {
                const label = formatCityLabel(city);
                const active = idx === highlightedIndex;
                return (
                  <li
                    key={`${city.name}-${city.country}`}
                    role="option"
                    aria-selected={active}
                  >
                    <button
                      type="button"
                      onMouseDown={(e) => {
                        e.preventDefault();
                        selectCity(city);
                      }}
                      className={`flex w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left text-sm transition-colors ${
                        active
                          ? 'bg-[#FFF5D4] text-[#1F1C18]'
                          : 'text-[#1F1C18] hover:bg-[#FAF6EC]'
                      }`}
                    >
                      <span className="truncate font-medium">{label}</span>
                      <span className="shrink-0 font-mono text-xs tabular-nums text-[#7A7266]">
                        {formatCoordinates(city.lat, city.lon)}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}

          {errors.location ? (
            <p
              id="birth-location-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-rose-600"
            >
              {errors.location}
            </p>
          ) : (
            <p id="birth-location-hint" className="mt-1.5 text-xs text-[#827A6E]">
              Pick a city from the list or type any town, country, or coordinates.
            </p>
          )}
        </div>
      </div>

      {/* Tactile Sunlit Primary Action Button */}
      <div className="mt-6">
        <button
          type="button"
          onClick={onBegin}
          className="inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-[#1F1C18] bg-[#F4C95D] px-6 py-3 text-sm font-bold text-[#1F1C18] shadow-[0_3px_0_#1F1C18] transition-all duration-150 hover:bg-[#F7D372] active:translate-y-[2px] active:shadow-[0_1px_0_#1F1C18] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F1C18] focus-visible:ring-offset-2 focus-visible:ring-offset-white whitespace-nowrap"
        >
          <span>Begin 1-Minute Reading</span>
          <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
        </button>

        <p className="mt-3.5 text-center text-xs text-[#7A7266]">
          No sign-up · All calculations run locally in your browser · Nothing leaves this device
        </p>
      </div>
    </form>
  );
};
