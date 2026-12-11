import test from 'node:test';
import assert from 'node:assert/strict';
import {
  dateToJulianDay,
  calculateSunLongitude,
  calculateMoonLongitude,
  calculateAscendantLongitude,
  buildPlacement,
  generateDailyHoroscope,
  calculateBirthChart,
  validateBirthForm,
  formatShareText,
  formatFutureTwinLine,
} from './astrology';
import { resolveLocation, searchCities } from './cities';
import { ZODIAC_SIGNS } from './zodiacData';

test('Julian Day matches J2000.0 astronomical epoch (2000-01-01 12:00 UT)', () => {
  const jd = dateToJulianDay(2000, 1, 1, 12);
  assert.equal(jd, 2451545.0);
});

test('Sun longitude matches major zodiac seasons accurately', () => {
  // Vernal Equinox ~ March 21 -> early Aries (~0-2 deg)
  const ariesLon = calculateSunLongitude(dateToJulianDay(2024, 3, 21, 12));
  assert.equal(buildPlacement(ariesLon).sign.name, 'Aries');

  // Summer Solstice ~ June 21 -> Cancer (~0 deg)
  const cancerLon = calculateSunLongitude(dateToJulianDay(2024, 6, 21, 12));
  assert.equal(buildPlacement(cancerLon).sign.name, 'Cancer');

  // Late July -> Leo
  const leoLon = calculateSunLongitude(dateToJulianDay(1994, 7, 24, 0));
  assert.equal(buildPlacement(leoLon).sign.name, 'Leo');

  // Mid November -> Scorpio
  const scorpioLon = calculateSunLongitude(dateToJulianDay(1990, 11, 10, 12));
  assert.equal(buildPlacement(scorpioLon).sign.name, 'Scorpio');

  // Late December -> Capricorn
  const capLon = calculateSunLongitude(dateToJulianDay(1988, 12, 28, 12));
  assert.equal(buildPlacement(capLon).sign.name, 'Capricorn');
});

test('Moon longitude returns valid placement and moves ~13 deg/day', () => {
  const jd1 = dateToJulianDay(2024, 1, 1, 12);
  const jd2 = dateToJulianDay(2024, 1, 2, 12);
  const m1 = calculateMoonLongitude(jd1);
  const m2 = calculateMoonLongitude(jd2);
  const delta = (m2 - m1 + 360) % 360;
  assert.ok(delta > 11 && delta < 16, `Expected lunar daily motion 11-16 deg, got ${delta}`);
});

test('Ascendant formula handles equator and mid-latitudes reliably', () => {
  // Verify Ascendant spans full 0..360 circle over 24 hours at Tokyo latitude
  const signs = new Set<string>();
  for (let h = 0; h < 24; h += 2) {
    const jd = dateToJulianDay(1994, 7, 24, h);
    const asc = calculateAscendantLongitude(jd, 35.6762, 139.6503);
    assert.ok(asc >= 0 && asc < 360);
    signs.add(buildPlacement(asc).sign.name);
  }
  assert.ok(signs.size >= 10, `Expected Ascendant to sweep most signs in 24h, saw ${signs.size}`);
});

test('Daily horoscope changes deterministically across calendar dates and signs', () => {
  const leo = ZODIAC_SIGNS[4];
  const aquarius = ZODIAC_SIGNS[10];
  const day1 = new Date(2026, 11, 11); // Dec 11, 2026
  const day2 = new Date(2026, 11, 12); // Dec 12, 2026

  const h1a = generateDailyHoroscope(leo, aquarius, day1);
  const h1b = generateDailyHoroscope(leo, aquarius, day1);
  const h2 = generateDailyHoroscope(leo, aquarius, day2);

  // Same date + sign -> identical
  assert.deepEqual(h1a, h1b);

  // Different dates -> different dateKey and different seeded reading
  assert.notEqual(h1a.dateKey, h2.dateKey);
  const changed =
    h1a.theme !== h2.theme ||
    h1a.forecast !== h2.forecast ||
    h1a.opportunity !== h2.opportunity ||
    h1a.guidance !== h2.guidance;
  assert.ok(changed, 'Expected daily horoscope to vary between consecutive dates');
});

test('City search and worldwide location resolution work offline', () => {
  const matches = searchCities('Tokyo');
  assert.ok(matches.length > 0);
  assert.equal(matches[0].name, 'Tokyo');

  const resolvedExact = resolveLocation('Tokyo, Japan');
  assert.equal(resolvedExact.exactMatch, true);
  assert.equal(resolvedExact.utcOffset, 9);

  const resolvedCountry = resolveLocation('Shimla, India');
  assert.equal(resolvedCountry.utcOffset, 5.5);

  const resolvedCoords = resolveLocation('51.50, -0.12');
  assert.equal(resolvedCoords.lat, 51.5);
  assert.equal(resolvedCoords.lon, -0.12);
});

test('Birth form validation rejects empty fields and accepts complete input', () => {
  const emptyErrors = validateBirthForm({
    name: '',
    dateOfBirth: '',
    timeOfBirth: '',
    location: '',
  });
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.dateOfBirth);
  assert.ok(emptyErrors.timeOfBirth);
  assert.ok(emptyErrors.location);

  const okWithUnknownTime = validateBirthForm({
    name: 'Maya Lin',
    dateOfBirth: '1994-07-24',
    timeOfBirth: '',
    timeUnknown: true,
    location: 'Tokyo, Japan',
  });
  assert.deepEqual(okWithUnknownTime, {});
});

test('Full birth chart synthesis populates all required reading sections and share text', () => {
  const chart = calculateBirthChart(
    {
      name: 'Maya Lin',
      dateOfBirth: '1994-07-24',
      timeOfBirth: '08:30',
      location: 'Tokyo, Japan',
    },
    new Date(2026, 11, 11)
  );

  assert.equal(chart.name, 'Maya Lin');
  assert.equal(chart.firstName, 'Maya');
  assert.equal(chart.sun.sign.name, 'Leo');
  assert.ok(chart.moon.sign.name.length > 0);
  assert.ok(chart.rising.sign.name.length > 0);
  assert.equal(chart.birthWindow.label, 'Dawn Arrival');
  assert.equal(chart.lifePath.number, 9); // 1994(23->5) + 7 + 24(6) = 18 -> 9
  assert.equal(chart.lifeCycle.age, 32);
  assert.equal(chart.lifeCycle.chapterTitle, 'Consolidation & Rising Craft');
  assert.equal(
    chart.readings.personality.headline,
    'The Sovereign Heart, Guided by an Aquarius Moon'
  );
  assert.equal(chart.readings.health.headline, 'Rhythm of the Sun');
  assert.ok(chart.readings.personality.paragraphs[0].includes('Maya'));
  assert.ok(chart.readings.personality.paragraphs[0].includes('Tokyo'));
  assert.ok(chart.readings.careerAndMoney.paragraphs[0].includes('Maya'));
  assert.ok(chart.readings.love.paragraphs[0].includes('Maya'));
  assert.ok(chart.readings.health.paragraphs[0].includes('Maya'));
  assert.ok(chart.readings.todayHoroscope.forecast.includes('Maya'));
  assert.equal(chart.readings.todayHoroscope.dateKey, '2026-12-11');
  assert.ok(chart.lucky.number > 0);
  assert.ok(chart.lucky.colour.name.length > 0);
  assert.ok(chart.lucky.day.day.length > 0);

  const shareText = formatShareText(chart);
  assert.ok(shareText.includes('Maya Lin'));
  assert.ok(shareText.includes('knowyourfuture.pages.dev'));
});

test('Personalization distinguishes time-of-day windows and Saturn Return age cycle', () => {
  const chart = calculateBirthChart(
    {
      name: 'Arjun Patel',
      dateOfBirth: '1998-03-14',
      timeOfBirth: '22:15',
      location: 'Mumbai, India',
    },
    new Date(2026, 11, 11)
  );

  assert.equal(chart.firstName, 'Arjun');
  assert.equal(chart.birthWindow.label, 'Evening Arrival');
  assert.equal(chart.lifeCycle.age, 28);
  assert.equal(chart.lifeCycle.chapterTitle, 'First Saturn Return');
  assert.ok(chart.readings.careerAndMoney.paragraphs[1].includes('First Saturn Return'));

  const mayaChart = calculateBirthChart(
    {
      name: 'Maya Lin',
      dateOfBirth: '1994-07-24',
      timeOfBirth: '08:30',
      location: 'Tokyo, Japan',
    },
    new Date(2026, 11, 11)
  );
  assert.equal(
    formatFutureTwinLine(mayaChart),
    'Another Leo Sun with an Aquarius Moon and a Virgo Rising could be going through the same shift as you.'
  );
});

test('Validation rejects future dates of birth and invalid calendar dates', () => {
  const refDate = new Date(2026, 11, 11); // Dec 11, 2026

  const futureYearErrors = validateBirthForm(
    {
      name: 'Test',
      dateOfBirth: '2030-08-15',
      timeOfBirth: '10:30',
      location: 'Pune, India',
    },
    refDate
  );
  assert.equal(futureYearErrors.dateOfBirth, 'Date of birth cannot be in the future.');

  const tomorrowErrors = validateBirthForm(
    {
      name: 'Test',
      dateOfBirth: '2026-12-12',
      timeOfBirth: '10:30',
      location: 'Pune, India',
    },
    refDate
  );
  assert.equal(tomorrowErrors.dateOfBirth, 'Date of birth cannot be in the future.');

  const feb30Errors = validateBirthForm(
    {
      name: 'Test',
      dateOfBirth: '1995-02-30',
      timeOfBirth: '10:30',
      location: 'Pune, India',
    },
    refDate
  );
  assert.equal(feb30Errors.dateOfBirth, 'Please select a valid calendar date.');
});

test('Unknown birth time marks Rising sign as estimated everywhere and share text omits private birth details', () => {
  const refDate = new Date(2026, 11, 11);
  const chart = calculateBirthChart(
    {
      name: 'Test',
      dateOfBirth: '1995-08-15',
      timeOfBirth: '12:00',
      timeUnknown: true,
      location: 'Pune, India',
    },
    refDate
  );

  assert.equal(chart.timeUnknown, true);
  assert.ok(chart.readings.personality.paragraphs[0].includes('estimated'));
  assert.ok(chart.readings.personality.paragraphs[0].includes('may differ'));
  assert.ok(chart.readings.personality.paragraphs[1].includes('estimated'));
  assert.ok(chart.readings.careerAndMoney.paragraphs[1].includes('estimated'));
  assert.ok(formatFutureTwinLine(chart).includes('estimated'));

  const shareText = formatShareText(chart);
  assert.ok(shareText.includes('Know Your Future in 1 Minute'));
  assert.ok(shareText.includes('https://knowyourfuture.pages.dev/'));
  assert.ok(shareText.includes('estimated'));
  assert.equal(shareText.includes('3 Minutes'), false);
  assert.equal(shareText.includes('know-your-future.pages.dev'), false);
  assert.equal(shareText.includes('1995'), false);
  assert.equal(shareText.includes('August 15'), false);
  assert.equal(shareText.includes('12:00'), false);
  assert.equal(shareText.includes('Pune'), false);

  // Lucky Number must stay identical across repeated runs for the same birth date on the same day,
  // whether birth time is known (10:30 -> Libra Rising) or unknown (12:00 noon -> Scorpio Rising)
  const chartKnownTime = calculateBirthChart(
    {
      name: 'Test',
      dateOfBirth: '1995-08-15',
      timeOfBirth: '10:30',
      timeUnknown: false,
      location: 'Pune, India',
    },
    refDate
  );
  const chartRepeatUnknown = calculateBirthChart(
    {
      name: 'Test',
      dateOfBirth: '1995-08-15',
      timeOfBirth: '12:00',
      timeUnknown: true,
      location: 'Pune, India',
    },
    refDate
  );
  assert.equal(chartKnownTime.lucky.number, chart.lucky.number);
  assert.equal(chartRepeatUnknown.lucky.number, chart.lucky.number);
  assert.equal(chartRepeatUnknown.lucky.colour.name, chart.lucky.colour.name);
  assert.equal(chartRepeatUnknown.lucky.day.day, chart.lucky.day.day);
});
