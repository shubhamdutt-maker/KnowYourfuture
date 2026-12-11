import {
  resolveLocation,
  formatCoordinates,
  type ResolvedLocation,
  type WorldCity,
} from './cities';
import {
  DAILY_HOROSCOPE_POOLS,
  ZODIAC_SIGNS,
  type ZodiacSignProfile,
} from './zodiacData';
import {
  calculateLifeCycle,
  calculateLifePath,
  extractFirstName,
  getBirthWindow,
  getDegreeNuance,
  getElementInterplay,
  type BirthWindowProfile,
  type LifeCycleProfile,
  type LifePathProfile,
} from './personalization';

export interface BirthFormInput {
  name: string;
  dateOfBirth: string; // YYYY-MM-DD
  timeOfBirth: string; // HH:MM (24h)
  timeUnknown?: boolean;
  location: string;
  selectedCity?: WorldCity | null;
}

export interface ValidationErrors {
  name?: string;
  dateOfBirth?: string;
  timeOfBirth?: string;
  location?: string;
}

export interface CelestialPlacement {
  longitude: number; // 0..360 tropical ecliptic longitude
  signIndex: number; // 0..11
  sign: ZodiacSignProfile;
  degreeInSign: number; // 0..29
  minutesInSign: number; // 0..59
  formattedDegree: string; // e.g. "14° 22'"
}

export interface DailyHoroscope {
  dateKey: string; // YYYY-MM-DD
  formattedDate: string; // e.g. "Friday, December 11, 2026"
  theme: string;
  forecast: string;
  opportunity: string;
  guidance: string;
  mantra: string;
}

export interface LuckySignatures {
  number: number;
  colour: {
    name: string;
    hex: string;
    meaning: string;
  };
  day: {
    day: string;
    ruler: string;
    note: string;
  };
}

export interface BirthChartReading {
  name: string;
  firstName: string;
  birthDateFormatted: string;
  birthTimeFormatted: string;
  timeUnknown: boolean;
  birthWindow: BirthWindowProfile;
  lifePath: LifePathProfile;
  lifeCycle: LifeCycleProfile;
  location: ResolvedLocation;
  coordinatesFormatted: string;
  julianDay: number;
  localSiderealTimeFormatted: string;
  sun: CelestialPlacement;
  moon: CelestialPlacement;
  rising: CelestialPlacement;
  elementSummary: {
    dominant: string;
    description: string;
  };
  readings: {
    personality: {
      headline: string;
      paragraphs: string[];
    };
    careerAndMoney: {
      headline: string;
      paragraphs: string[];
    };
    love: {
      headline: string;
      paragraphs: string[];
      compatibleSigns: string[];
    };
    health: {
      headline: string;
      paragraphs: string[];
    };
    todayHoroscope: DailyHoroscope;
  };
  lucky: LuckySignatures;
}

const DEG2RAD = Math.PI / 180;
const RAD2DEG = 180 / Math.PI;

export function normalizeDegrees(deg: number): number {
  const m = deg % 360;
  return m < 0 ? m + 360 : m;
}

/**
 * Converts a UTC Gregorian date + fractional UT hours into Julian Day (JD).
 */
export function dateToJulianDay(
  year: number,
  month: number,
  day: number,
  utHours: number
): number {
  let y = year;
  let m = month;
  if (m <= 2) {
    y -= 1;
    m += 12;
  }
  const a = Math.floor(y / 100);
  const b = 2 - a + Math.floor(a / 4);
  const jd0 =
    Math.floor(365.25 * (y + 4716)) +
    Math.floor(30.6001 * (m + 1)) +
    day +
    b -
    1524.5;
  return jd0 + utHours / 24;
}

/**
 * Apparent tropical ecliptic longitude of the Sun (Jean Meeus formula, ~0.01° accuracy).
 */
export function calculateSunLongitude(jd: number): number {
  const T = (jd - 2451545.0) / 36525.0;
  const L0 = normalizeDegrees(280.46646 + 36000.76983 * T + 0.0003032 * T * T);
  const M = normalizeDegrees(357.52911 + 35999.05029 * T - 0.0001537 * T * T);
  const Mrad = M * DEG2RAD;
  const C =
    (1.914602 - 0.004817 * T - 0.000014 * T * T) * Math.sin(Mrad) +
    (0.019993 - 0.000101 * T) * Math.sin(2 * Mrad) +
    0.000289 * Math.sin(3 * Mrad);
  const omega = normalizeDegrees(125.04 - 1934.136 * T);
  const apparent = L0 + C - 0.00569 - 0.00478 * Math.sin(omega * DEG2RAD);
  return normalizeDegrees(apparent);
}

/**
 * Tropical ecliptic longitude of the Moon (truncated ELP-2000 / Meeus lunar model, ~0.3° accuracy).
 */
export function calculateMoonLongitude(jd: number): number {
  const T = (jd - 2451545.0) / 36525.0;
  const Lp = normalizeDegrees(
    218.3164477 +
      481267.88123421 * T -
      0.0015786 * T * T +
      (T * T * T) / 538841
  );
  const D =
    normalizeDegrees(
      297.8501921 + 445267.1114034 * T - 0.0018819 * T * T
    ) * DEG2RAD;
  const M =
    normalizeDegrees(
      357.5291092 + 35999.0502909 * T - 0.0001536 * T * T
    ) * DEG2RAD;
  const Mp =
    normalizeDegrees(
      134.9633964 + 477198.8675055 * T + 0.0087414 * T * T
    ) * DEG2RAD;
  const F =
    normalizeDegrees(
      93.272095 + 483202.0175233 * T - 0.0036539 * T * T
    ) * DEG2RAD;

  const sigmaL =
    6.288774 * Math.sin(Mp) +
    1.274027 * Math.sin(2 * D - Mp) +
    0.658314 * Math.sin(2 * D) +
    0.213618 * Math.sin(2 * Mp) -
    0.185116 * Math.sin(M) -
    0.114332 * Math.sin(2 * F) +
    0.058793 * Math.sin(2 * D - 2 * Mp) +
    0.057066 * Math.sin(2 * D - M - Mp) +
    0.053322 * Math.sin(2 * D + Mp) +
    0.045758 * Math.sin(2 * D - M) -
    0.040923 * Math.sin(M - Mp) -
    0.03472 * Math.sin(D) -
    0.030383 * Math.sin(M + Mp) +
    0.015327 * Math.sin(2 * D - 2 * F) -
    0.012528 * Math.sin(Mp + 2 * F) +
    0.01098 * Math.sin(Mp - 2 * F);

  return normalizeDegrees(Lp + sigmaL);
}

/**
 * Local Sidereal Time in degrees (0..360) for a given Julian Day and East-positive longitude.
 */
export function calculateLocalSiderealTime(jd: number, longitudeDeg: number): number {
  const d = jd - 2451545.0;
  const T = d / 36525.0;
  const gmst =
    280.46061837 +
    360.98564736629 * d +
    0.000387933 * T * T -
    (T * T * T) / 38710000;
  return normalizeDegrees(gmst + longitudeDeg);
}

/**
 * Tropical ecliptic longitude of the Eastern Horizon (Ascendant / Rising Sign).
 */
export function calculateAscendantLongitude(
  jd: number,
  latitudeDeg: number,
  longitudeDeg: number
): number {
  const T = (jd - 2451545.0) / 36525.0;
  const obliquity = (23.4392911 - 0.0130042 * T) * DEG2RAD;
  const lstRad = calculateLocalSiderealTime(jd, longitudeDeg) * DEG2RAD;
  // Clamp latitude away from extreme polar singularities
  const clampedLatRad = Math.max(-66, Math.min(66, latitudeDeg)) * DEG2RAD;

  const y = Math.cos(lstRad);
  const x = -(
    Math.sin(obliquity) * Math.tan(clampedLatRad) +
    Math.cos(obliquity) * Math.sin(lstRad)
  );
  return normalizeDegrees(Math.atan2(y, x) * RAD2DEG);
}

export function buildPlacement(longitude: number): CelestialPlacement {
  const norm = normalizeDegrees(longitude);
  const signIndex = Math.floor(norm / 30) % 12;
  const remainder = norm - signIndex * 30;
  let degreeInSign = Math.floor(remainder);
  let minutesInSign = Math.round((remainder - degreeInSign) * 60);
  if (minutesInSign === 60) {
    minutesInSign = 0;
    degreeInSign = (degreeInSign + 1) % 30;
  }
  const formattedDegree = `${degreeInSign}° ${String(minutesInSign).padStart(2, '0')}'`;

  return {
    longitude: norm,
    signIndex,
    sign: ZODIAC_SIGNS[signIndex],
    degreeInSign,
    minutesInSign,
    formattedDegree,
  };
}

/**
 * Deterministic 32-bit FNV-1a hash + Mulberry32 PRNG for daily seeded horoscopes.
 */
export function hashString(seed: string): number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function createSeededRandom(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function getLocalDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatReadableDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

/**
 * Generates a daily horoscope seeded deterministically by (today's calendar date + sign).
 * Changes automatically every calendar day and stays consistent all day for the same sign.
 */
export function generateDailyHoroscope(
  sunSign: ZodiacSignProfile,
  moonSign: ZodiacSignProfile,
  referenceDate: Date = new Date(),
  firstName?: string,
  personalYear?: { year: number; theme: string }
): DailyHoroscope {
  const dateKey = getLocalDateKey(referenceDate);
  const seed = hashString(`kyf-daily:${dateKey}:${sunSign.name.toLowerCase()}`);
  const rand = createSeededRandom(seed);

  const pool = DAILY_HOROSCOPE_POOLS[sunSign.element];
  const pick = <T,>(arr: T[]): T => arr[Math.floor(rand() * arr.length)];

  const theme = pick(pool.themes);
  const opening = pick(pool.openings);
  const opportunity = pick(pool.opportunities);
  const guidance = pick(pool.guidance);
  const mantra = pick(pool.mantras);

  const nameLead = firstName ? `${firstName}, ` : '';
  const openingFormatted = firstName
    ? `${nameLead}${opening.charAt(0).toLowerCase()}${opening.slice(1)}`
    : opening;

  const lunarNote =
    sunSign.index === moonSign.index
      ? `With both your Sun and Moon anchored in ${sunSign.name}, your outer stride and inner instinct pull in clean unison today.`
      : `Your ${moonSign.name} Moon adds a quiet ${moonSign.element.toLowerCase()}-element undertone, reminding you to honour ${moonSign.keywords[0].toLowerCase()} alongside your ${sunSign.name} momentum.`;

  const yearNote = personalYear
    ? ` Within your Personal Year ${personalYear.year} (${personalYear.theme}), small choices made today carry extra quiet weight.`
    : '';

  return {
    dateKey,
    formattedDate: formatReadableDate(referenceDate),
    theme,
    forecast: `${openingFormatted} ${lunarNote}${yearNote}`,
    opportunity,
    guidance,
    mantra,
  };
}

export function validateBirthForm(
  input: BirthFormInput,
  referenceDate: Date = new Date()
): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!input.name.trim()) {
    errors.name = 'Please enter your name for the reading.';
  } else if (input.name.trim().length > 80) {
    errors.name = 'Name must be 80 characters or fewer.';
  }

  if (!input.dateOfBirth) {
    errors.dateOfBirth = 'Please select your complete date of birth (day, month, and year).';
  } else {
    const match = input.dateOfBirth.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!match) {
      errors.dateOfBirth = 'Please enter a valid date of birth.';
    } else {
      const year = Number(match[1]);
      const month = Number(match[2]);
      const day = Number(match[3]);
      const parsed = new Date(year, month - 1, day);
      const validCalendar =
        parsed.getFullYear() === year &&
        parsed.getMonth() === month - 1 &&
        parsed.getDate() === day;
      const todayStart = new Date(
        referenceDate.getFullYear(),
        referenceDate.getMonth(),
        referenceDate.getDate()
      );

      if (!validCalendar) {
        errors.dateOfBirth = 'Please select a valid calendar date.';
      } else if (parsed.getTime() > todayStart.getTime()) {
        errors.dateOfBirth = 'Date of birth cannot be in the future.';
      } else if (year < 1900) {
        errors.dateOfBirth = 'Please enter a birth year from 1900 onward.';
      }
    }
  }

  if (!input.timeUnknown) {
    if (!input.timeOfBirth) {
      errors.timeOfBirth = 'Please enter your birth time, or check "I don\'t know my exact birth time".';
    } else if (!/^\d{2}:\d{2}$/.test(input.timeOfBirth)) {
      errors.timeOfBirth = 'Please enter a valid time (HH:MM).';
    }
  }

  if (!input.location.trim()) {
    errors.location = 'Please enter your city or country of birth.';
  }

  return errors;
}

function formatSiderealTime(lstDeg: number): string {
  const totalHours = normalizeDegrees(lstDeg) / 15;
  const h = Math.floor(totalHours);
  const m = Math.floor((totalHours - h) * 60);
  return `${String(h).padStart(2, '0')}h ${String(m).padStart(2, '0')}m`;
}

function formatBirthDateLabel(dateStr: string): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dateObj = new Date(y, m - 1, d);
  return dateObj.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

function formatBirthTimeLabel(timeStr: string, unknown: boolean): string {
  if (unknown) return '12:00 PM (Noon solar estimate)';
  const [hStr, mStr] = timeStr.split(':');
  const h = Number(hStr);
  const suffix = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${mStr} ${suffix}`;
}

function computeElementSummary(
  sun: ZodiacSignProfile,
  moon: ZodiacSignProfile,
  rising: ZodiacSignProfile
): { dominant: string; description: string } {
  const counts: Record<string, number> = { Fire: 0, Earth: 0, Air: 0, Water: 0 };
  counts[sun.element] += 2; // Sun weighted gently higher
  counts[moon.element] += 1.5;
  counts[rising.element] += 1;

  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  const top = sorted[0][0];

  const descriptions: Record<string, string> = {
    Fire: 'Fire leads your triad—infusing your path with catalytic courage, creative warmth, and visible forward momentum.',
    Earth: 'Earth anchors your triad—granting enduring composure, tactile craft, and a gift for turning vision into lasting form.',
    Air: 'Air illuminates your triad—giving you swift synthesis, conversational grace, and an ability to see patterns from altitude.',
    Water: 'Water deepens your triad—bestowing nuanced intuition, emotional depth, and quiet magnetic resonance.',
  };

  return {
    dominant: top,
    description: descriptions[top],
  };
}

export function calculateBirthChart(
  input: BirthFormInput,
  referenceDate: Date = new Date()
): BirthChartReading {
  const cleanName = input.name.trim();
  const firstName = extractFirstName(cleanName);
  const [year, month, day] = input.dateOfBirth.split('-').map(Number);
  const timeUnknown = Boolean(input.timeUnknown);
  const effectiveTime = timeUnknown ? '12:00' : input.timeOfBirth;
  const [hours, minutes] = effectiveTime.split(':').map(Number);

  const location = resolveLocation(input.location, input.selectedCity);
  const cityShort = location.label.split(',')[0].trim() || location.label;
  const localHours = hours + minutes / 60;
  const utHours = localHours - location.utcOffset;

  const jd = dateToJulianDay(year, month, day, utHours);
  const sunLon = calculateSunLongitude(jd);
  const moonLon = calculateMoonLongitude(jd);
  const ascLon = calculateAscendantLongitude(jd, location.lat, location.lon);
  const lst = calculateLocalSiderealTime(jd, location.lon);

  const sun = buildPlacement(sunLon);
  const moon = buildPlacement(moonLon);
  const rising = buildPlacement(ascLon);

  const elementSummary = computeElementSummary(sun.sign, moon.sign, rising.sign);
  const birthWindow = getBirthWindow(effectiveTime, timeUnknown);
  const lifePath = calculateLifePath(input.dateOfBirth);
  const lifeCycle = calculateLifeCycle(input.dateOfBirth, referenceDate);
  const elementInterplay = getElementInterplay(sun.sign.element, moon.sign.element);
  const degreeNuance = getDegreeNuance(sun.degreeInSign, sun.sign.name);

  // Lucky Number is strictly deterministic from birth date + today's date,
  // staying identical every run on the same day whether birth time is known or unknown
  const luckyDateKey = getLocalDateKey(referenceDate);
  const luckyNoonSun = buildPlacement(
    calculateSunLongitude(dateToJulianDay(year, month, day, 12))
  );
  const luckySeed = hashString(`kyf-lucky:${luckyDateKey}:${input.dateOfBirth}`);
  const luckyNumber =
    luckyNoonSun.sign.luckyNumbers[
      luckySeed % luckyNoonSun.sign.luckyNumbers.length
    ];

  // Build deep, personal prose weaving firstName, birth city, time-of-day, triad interplay, Life Path, and current age chapter
  const risingIntroClause = timeUnknown
    ? `and an estimated ${rising.sign.name} Rising (${rising.formattedDegree}, calculated from 12:00 noon — your true Rising sign may differ without an exact birth time)`
    : `and ${rising.sign.name} Rising (${rising.formattedDegree})`;

  const risingLensClause = timeUnknown
    ? `If your estimated ${rising.sign.name} Ascendant holds (your true Rising sign depends on exact birth time), ${rising.sign.risingOuterLens.charAt(0).toLowerCase()}${rising.sign.risingOuterLens.slice(1)}`
    : `Meanwhile, through your ${rising.sign.name} Ascendant, ${rising.sign.risingOuterLens.charAt(0).toLowerCase()}${rising.sign.risingOuterLens.slice(1)}`;

  const personalityParagraphs = [
    `${firstName}, arriving in ${cityShort} ${birthWindow.shortPhrase}, you carry a ${sun.sign.name} Sun (${sun.formattedDegree}), ${moon.sign.name} Moon (${moon.formattedDegree}), ${risingIntroClause}. ${degreeNuance} ${sun.sign.personalityCore}`,
    `${elementInterplay} ${birthWindow.atmosphere} ${risingLensClause}`,
  ];

  const careerRisingClause = timeUnknown
    ? `leaning into your estimated ${rising.sign.name} Rising themes of ${rising.sign.keywords[0].toLowerCase()} and ${rising.sign.keywords[1].toLowerCase()} (your true Rising sign may vary without an exact birth time)`
    : `leaning into your ${rising.sign.name} Rising strengths of ${rising.sign.keywords[0].toLowerCase()} and ${rising.sign.keywords[1].toLowerCase()}`;

  const careerParagraphs = [
    `For your career and finances, ${firstName}, ${sun.sign.careerPath.charAt(0).toLowerCase()}${sun.sign.careerPath.slice(1)} Paired with Life Path ${lifePath.number} (${lifePath.title}), ${lifePath.careerNote.charAt(0).toLowerCase()}${lifePath.careerNote.slice(1)}`,
    `${sun.sign.moneyRhythm} Right now in your ${lifeCycle.chapterTitle} chapter (${lifeCycle.cycleLabel}), ${careerRisingClause}—while honouring your ${referenceDate.getFullYear()} Personal Year ${lifeCycle.personalYear} theme of ${lifeCycle.personalYearTheme.toLowerCase()}—opens the cleanest path forward.`,
  ];

  const loveParagraphs = [
    `${firstName}, ${sun.sign.loveStyle.charAt(0).toLowerCase()}${sun.sign.loveStyle.slice(1)} Your ${birthWindow.label.toLowerCase()} further infuses your closest bonds with ${birthWindow.sectNote}.`,
    `Beneath the surface, your ${moon.sign.name} Moon reveals what makes you feel genuinely held and understood: ${moon.sign.moonSummary.charAt(0).toLowerCase()}${moon.sign.moonSummary.slice(1)}`,
  ];

  const healthParagraphs = [
    `${sun.sign.healthFocus} Because your Sun sits in ${sun.sign.element} while your Moon sits in ${moon.sign.element}, ${firstName}, staying well means caring for both your physical energy and your emotional bandwidth.`,
    `${sun.sign.vitalityRitual} In this ${lifeCycle.chapterTitle} season, protecting restorative habits pays off faster than pushing through exhaustion.`,
  ];

  const todayHoroscope = generateDailyHoroscope(
    sun.sign,
    moon.sign,
    referenceDate,
    firstName,
    { year: lifeCycle.personalYear, theme: lifeCycle.personalYearTheme }
  );

  // Merge compatible signs uniquely
  const compatibleSet = new Set<string>([
    ...sun.sign.compatibleSigns,
    moon.sign.compatibleSigns[0],
  ]);

  const moonArticle = /^[AEIOU]/i.test(moon.sign.name) ? 'an' : 'a';
  const healthRulerLabel =
    sun.sign.ruler === 'Sun' || sun.sign.ruler === 'Moon'
      ? `the ${sun.sign.ruler}`
      : sun.sign.ruler;

  return {
    name: cleanName,
    firstName,
    birthDateFormatted: formatBirthDateLabel(input.dateOfBirth),
    birthTimeFormatted: formatBirthTimeLabel(effectiveTime, timeUnknown),
    timeUnknown,
    birthWindow,
    lifePath,
    lifeCycle,
    location,
    coordinatesFormatted: formatCoordinates(location.lat, location.lon),
    julianDay: jd,
    localSiderealTimeFormatted: formatSiderealTime(lst),
    sun,
    moon,
    rising,
    elementSummary,
    readings: {
      personality: {
        headline: `${sun.sign.archetype}, Guided by ${moonArticle} ${moon.sign.name} Moon`,
        paragraphs: personalityParagraphs,
      },
      careerAndMoney: {
        headline: `Building with ${sun.sign.keywords[0]} & ${rising.sign.keywords[1]}`,
        paragraphs: careerParagraphs,
      },
      love: {
        headline: `${sun.sign.element} Devotion, ${moon.sign.element} Resonance`,
        paragraphs: loveParagraphs,
        compatibleSigns: Array.from(compatibleSet).slice(0, 3),
      },
      health: {
        headline: `Rhythm of ${healthRulerLabel}`,
        paragraphs: healthParagraphs,
      },
      todayHoroscope,
    },
    lucky: {
      number: luckyNumber,
      colour: sun.sign.luckyColour,
      day: sun.sign.luckyDay,
    },
  };
}

export function formatShareText(chart: BirthChartReading): string {
  const risingLabel = chart.timeUnknown
    ? `${chart.rising.sign.name} (${chart.rising.formattedDegree}, estimated)`
    : `${chart.rising.sign.name} (${chart.rising.formattedDegree})`;

  return [
    `${chart.name}'s Birth-Chart Reading — Know Your Future in 1 Minute`,
    `Sun: ${chart.sun.sign.name} (${chart.sun.formattedDegree}) · Moon: ${chart.moon.sign.name} (${chart.moon.formattedDegree}) · Rising: ${risingLabel}`,
    `Life Path ${chart.lifePath.number} (${chart.lifePath.title}) · ${chart.lifeCycle.chapterTitle} · Personal Year ${chart.lifeCycle.personalYear}`,
    `Lucky Number: ${chart.lucky.number} · Lucky Colour: ${chart.lucky.colour.name} · Lucky Day: ${chart.lucky.day.day}`,
    `Today's Theme (${chart.readings.todayHoroscope.formattedDate}): "${chart.readings.todayHoroscope.theme}" — ${chart.readings.todayHoroscope.mantra}`,
    `Try yours free at https://knowyourfuture.pages.dev/`,
  ].join('\n');
}

export function formatFutureTwinLine(chart: BirthChartReading): string {
  const moonArticle = /^[AEIOU]/i.test(chart.moon.sign.name) ? 'an' : 'a';
  const risingArticle = /^[AEIOU]/i.test(chart.rising.sign.name) ? 'an' : 'a';
  if (chart.timeUnknown) {
    return `Another ${chart.sun.sign.name} Sun with ${moonArticle} ${chart.moon.sign.name} Moon (and an estimated ${chart.rising.sign.name} Rising) could be going through the same shift as you.`;
  }
  return `Another ${chart.sun.sign.name} Sun with ${moonArticle} ${chart.moon.sign.name} Moon and ${risingArticle} ${chart.rising.sign.name} Rising could be going through the same shift as you.`;
}
