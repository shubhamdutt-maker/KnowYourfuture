import type { ElementType } from './zodiacData';

export interface BirthWindowProfile {
  label: string;
  shortPhrase: string;
  atmosphere: string;
  sectNote: string;
}

export interface LifePathProfile {
  number: number;
  title: string;
  summary: string;
  careerNote: string;
}

export interface LifeCycleProfile {
  age: number;
  chapterTitle: string;
  cycleLabel: string;
  insight: string;
  personalYear: number;
  personalYearTheme: string;
}

export function extractFirstName(fullName: string): string {
  const cleaned = fullName.trim().replace(/\s+/g, ' ');
  if (!cleaned) return 'Friend';
  return cleaned.split(' ')[0];
}

/**
 * Classifies local birth time into a rich astrological time-of-day profile.
 */
export function getBirthWindow(timeStr: string, timeUnknown: boolean): BirthWindowProfile {
  if (timeUnknown) {
    return {
      label: 'Solar Noon Chart',
      shortPhrase: 'under a balanced midday sky',
      atmosphere:
        'Using the traditional solar-noon vantage point highlights your core solar vitality and steady outward clarity.',
      sectNote: 'midday composure and clear direction',
    };
  }

  const [hourStr] = timeStr.split(':');
  const hour = Number(hourStr);

  if (hour >= 0 && hour < 5) {
    return {
      label: 'Midnight Arrival',
      shortPhrase: 'in the quiet stillness after midnight',
      atmosphere:
        'Arriving under a deep nocturnal sky gives you a private, self-reliant inner compass—you often do your clearest thinking when the rest of the world slows down.',
      sectNote: 'nocturnal intuition and calm independence',
    };
  }
  if (hour >= 5 && hour < 9) {
    return {
      label: 'Dawn Arrival',
      shortPhrase: 'as first light rose over the horizon',
      atmosphere:
        'Born in the brightening hours of morning, you carry a natural instinct for fresh starts, crisp focus, and meeting new chapters head-on.',
      sectNote: 'early-morning momentum and catalytic optimism',
    };
  }
  if (hour >= 9 && hour < 12) {
    return {
      label: 'Late Morning Arrival',
      shortPhrase: 'under an ascending late-morning sky',
      atmosphere:
        'Arriving while the Sun climbed toward its peak lends an active, forward-leaning drive—you feel most alive when turning curiosity into visible results.',
      sectNote: 'rising ambition and bright clarity',
    };
  }
  if (hour >= 12 && hour < 15) {
    return {
      label: 'High Noon Arrival',
      shortPhrase: 'near the bright crest of midday',
      atmosphere:
        'Born close to the Sun’s highest point, you naturally carry unmistakable presence—people notice your conviction even when you speak softly.',
      sectNote: 'midday visibility and decisive leadership',
    };
  }
  if (hour >= 15 && hour < 19) {
    return {
      label: 'Golden Hour Arrival',
      shortPhrase: 'in the warm light of afternoon',
      atmosphere:
        'Arriving as daylight softened toward evening gives you relational warmth, a refined sense of timing, and a gift for reading the room effortlessly.',
      sectNote: 'golden-hour warmth and collaborative grace',
    };
  }
  return {
    label: 'Evening Arrival',
    shortPhrase: 'beneath the gathering evening stars',
    atmosphere:
      'Born after dusk, you hold a magnetic, observant calm—you prefer genuine depth over small talk and open up most fully with people who earn your trust.',
    sectNote: 'twilight depth and selective discernment',
  };
}

/**
 * All 16 Sun-Element × Moon-Element internal interplay interpretations.
 */
const ELEMENT_INTERPLAY: Record<ElementType, Record<ElementType, string>> = {
  Fire: {
    Fire: 'With Fire illuminating both your Sun and Moon, what people see is truly who you are—warm, spirited, and driven by conviction that refuses to sit still.',
    Earth: 'Your Fire Sun wants swift breakthroughs while your Earth Moon insists on solid ground, creating a rare blend of bold vision and patient execution.',
    Air: 'Air feeds your Solar flame—ideas spark quickly into action, and you stay happiest when freedom, sharp conversation, and lively motion meet.',
    Water: 'Fire and Water meet inside you like quiet alchemy: outwardly brave and catalytic, inwardly far more intuitive and tender than casual acquaintances guess.',
  },
  Earth: {
    Fire: 'Behind your calm Earth poise burns a bright Fire Moon—you appear measured and composed, yet privately crave bold adventures and wholehearted passion.',
    Earth: 'Double Earth anchors your chart with remarkable steadiness; once you decide what matters, your quiet consistency quietly outlasts louder rivals.',
    Air: 'Your Earth Sun builds what lasts while your Air Moon stays nimble and curious—allowing you to pair sharp modern ideas with grounded follow-through.',
    Water: 'Earth and Water nourish each other effortlessly in your chart, uniting practical reliability with deep empathy and uncanny instincts about people.',
  },
  Air: {
    Fire: 'Air and Fire make your spirit bright and kinetic—you spot fresh possibilities rapidly and bring contagious momentum to the people you care about.',
    Earth: 'Your Air Sun ranges wide across ideas while your Earth Moon quietly tests what is real, giving you both creative fluency and practical common sense.',
    Air: 'Double Air makes your mind luminous, articulate, and observant—you process life through clarity, nuance, and honest dialogue.',
    Water: 'Your articulate Air exterior shelters a deeply feeling Water Moon, giving you the gift of translating subtle emotions into words others finally understand.',
  },
  Water: {
    Fire: 'Your intuitive Water nature is fuelled by an ardent Fire Moon—gentle on the surface, yet surprisingly fierce and fearless whenever something you love is at stake.',
    Earth: 'Water and Earth create deep emotional steadiness—you feel life vividly, yet your grounded Moon helps you turn intuition into tangible care and security.',
    Air: 'Your empathetic Water Sun pairs with an observant Air Moon, allowing you to feel deeply while still stepping back to see the bigger pattern clearly.',
    Water: 'With Water guiding both Sun and Moon, your emotional radar is extraordinarily fine-tuned; creative solitude and soulful honesty keep your spirit luminous.',
  },
};

export function getElementInterplay(
  sunElement: ElementType,
  moonElement: ElementType
): string {
  return ELEMENT_INTERPLAY[sunElement][moonElement];
}

/**
 * Interprets whether a placement sits at early (0–9°), mid (10–19°), or late (20–29°) degrees.
 */
export function getDegreeNuance(degreeInSign: number, signName: string): string {
  if (degreeInSign <= 9) {
    return `Seated at an early degree (${degreeInSign}° ${signName}), your solar energy carries raw, pioneering freshness—you express ${signName}'s purest spark directly.`;
  }
  if (degreeInSign <= 19) {
    return `Anchored near the heart of ${signName} (${degreeInSign}°), your solar placement radiates steady, unmistakable poise and natural self-assurance.`;
  }
  return `Positioned in the late, seasoned degrees of ${signName} (${degreeInSign}°), your Sun reflects mature mastery—combining ${signName}'s gifts with a quiet readiness for what comes next.`;
}

function reduceToNumerology(num: number): number {
  let n = Math.abs(Math.floor(num));
  while (n > 9 && n !== 11 && n !== 22 && n !== 33) {
    n = String(n)
      .split('')
      .reduce((acc, digit) => acc + Number(digit), 0);
  }
  return n;
}

function reduceToSingleDigit(num: number): number {
  let n = Math.abs(Math.floor(num));
  while (n > 9) {
    n = String(n)
      .split('')
      .reduce((acc, digit) => acc + Number(digit), 0);
  }
  return n || 1;
}

const LIFE_PATH_LIBRARY: Record<number, Omit<LifePathProfile, 'number'>> = {
  1: {
    title: 'The Independent Trailblazer',
    summary:
      'You are here to trust original instincts and carve paths others haven’t walked yet rather than waiting for permission.',
    careerNote: 'Autonomous ventures, leadership, or owning a distinct niche accelerates your momentum.',
  },
  2: {
    title: 'The Quiet Diplomat',
    summary:
      'Your strength lives in timing, partnership, and noticing the subtle human harmonies others overlook in a rush.',
    careerNote: 'Strategic alliances, mediation, advisory craft, and collaborative leadership reward you deeply.',
  },
  3: {
    title: 'The Expressive Creator',
    summary:
      'Communication, storytelling, and creative spark sit at the centre of your path—your voice moves rooms when you share freely.',
    careerNote: 'Creative direction, writing, media, design, or teaching turns self-expression into prosperity.',
  },
  4: {
    title: 'The Enduring Builder',
    summary:
      'You turn ambitious sketches into rock-solid systems, thriving wherever patience, integrity, and craft compound over time.',
    careerNote: 'Architecture, engineering, finance, operations, or founding durable businesses suits your rhythm.',
  },
  5: {
    title: 'The Catalyst of Change',
    summary:
      'Curiosity, movement, and reinvention keep your spirit electric—you grow fastest through real-world breadth and adaptability.',
    careerNote: 'Dynamic markets, international work, product innovation, or multi-faceted careers keep you sharp.',
  },
  6: {
    title: 'The Steward of Harmony',
    summary:
      'Responsibility, beauty, and genuine care define your legacy; people naturally lean on your steady warmth and refined taste.',
    careerNote: 'Design, hospitality, healing, community leadership, or people-first brands flourish under your stewardship.',
  },
  7: {
    title: 'The Deep Investigator',
    summary:
      'You are drawn beneath the surface—seeking real truth, precision mastery, and quiet spaces where insight can crystallise.',
    careerNote: 'Research, strategy, technology, analysis, or specialised advisory craft honours your depth.',
  },
  8: {
    title: 'The Strategic Executive',
    summary:
      'Scale, stewardship, and tangible impact call your name—learning to pair ambition with generous balance unlocks lasting abundance.',
    careerNote: 'Executive leadership, investing, entrepreneurship, and high-stakes negotiation align with your drive.',
  },
  9: {
    title: 'The Broad-Horizon Humanist',
    summary:
      'Old-soul empathy and big-picture perspective guide you; your finest chapters arrive when personal success also uplifts others.',
    careerNote: 'Publishing, global initiatives, arts, mentoring, or mission-driven leadership resonates strongly.',
  },
  11: {
    title: 'The Intuitive Illuminator',
    summary:
      'Master Number 11 heightens intuition and creative sensitivity—you often sense shifts early and inspire people simply by staying authentic.',
    careerNote: 'Visionary design, storytelling, coaching, or inventive fields let your sharp instincts shine.',
  },
  22: {
    title: 'The Master Architect',
    summary:
      'Master Number 22 bridges lofty vision with practical execution—capable of turning bold, idealistic blueprints into lasting reality.',
    careerNote: 'Institution-building, large-scale engineering, ventures, or civic/global projects match your bandwidth.',
  },
  33: {
    title: 'The Compassionate Guide',
    summary:
      'Master Number 33 blends creative expression with deep service—leading through warmth, wisdom, and restorative calm.',
    careerNote: 'Education, healing arts, creative leadership, and community-centred work bring deep fulfilment.',
  },
};

/**
 * Calculates Pythagorean Life Path number from YYYY-MM-DD (preserving Master Numbers 11, 22, 33).
 */
export function calculateLifePath(dateOfBirth: string): LifePathProfile {
  const [yStr, mStr, dStr] = dateOfBirth.split('-');
  const ySum = reduceToNumerology(
    yStr.split('').reduce((acc, ch) => acc + Number(ch), 0)
  );
  const mSum = reduceToNumerology(Number(mStr));
  const dSum = reduceToNumerology(Number(dStr));
  const num = reduceToNumerology(ySum + mSum + dSum);
  const profile = LIFE_PATH_LIBRARY[num] ?? LIFE_PATH_LIBRARY[reduceToSingleDigit(num)];

  return {
    number: num,
    ...profile,
  };
}

const PERSONAL_YEAR_THEMES: Record<number, string> = {
  1: 'Fresh Slate & New Beginnings',
  2: 'Patience, Partnerships & Quiet Alignment',
  3: 'Creative Visibility & Expression',
  4: 'Foundations, Craft & Discipline',
  5: 'Pivot, Expansion & Freedom',
  6: 'Home, Devotion & Meaningful Commitments',
  7: 'Reflection, Mastery & Inner Clarity',
  8: 'Harvest, Authority & Material Momentum',
  9: 'Completion, Release & Preparing a New Chapter',
};

/**
 * Calculates the user's current age, traditional planetary life chapter, and Personal Year number.
 */
export function calculateLifeCycle(
  dateOfBirth: string,
  referenceDate: Date = new Date()
): LifeCycleProfile {
  const [y, m, d] = dateOfBirth.split('-').map(Number);
  const currentYear = referenceDate.getFullYear();
  const currentMonth = referenceDate.getMonth() + 1;
  const currentDay = referenceDate.getDate();

  let age = currentYear - y;
  if (currentMonth < m || (currentMonth === m && currentDay < d)) {
    age -= 1;
  }
  age = Math.max(0, age);

  const personalYear = reduceToSingleDigit(
    m +
      d +
      String(currentYear)
        .split('')
        .reduce((acc, ch) => acc + Number(ch), 0)
  );
  const personalYearTheme = PERSONAL_YEAR_THEMES[personalYear];

  let chapterTitle: string;
  let cycleLabel: string;
  let insight: string;

  if (age < 22) {
    chapterTitle = 'First Orbit & Discovery';
    cycleLabel = `Age ${age} · Early Horizon`;
    insight =
      'You are in an open season of experimentation—gathering skills, testing bold curiosities, and discovering which ambitions feel unmistakably yours.';
  } else if (age <= 26) {
    chapterTitle = 'Jupiter Expansion Window';
    cycleLabel = `Age ${age} · Second Jupiter Cycle`;
    insight =
      'Your mid-twenties carry expansive momentum; saying yes to stretching environments, travel, and unfamiliar collaborations accelerates your trajectory rapidly.';
  } else if (age <= 30) {
    chapterTitle = 'First Saturn Return';
    cycleLabel = `Age ${age} · Defining Threshold`;
    insight =
      'This landmark chapter quietly clears away borrowed expectations so you can build career, love, and daily rhythms on terms that genuinely belong to you.';
  } else if (age <= 35) {
    chapterTitle = 'Consolidation & Rising Craft';
    cycleLabel = `Age ${age} · Post-Return Stride`;
    insight =
      'Fresh off major self-definition, you now hold sharper clarity about what deserves your energy—compounding your strongest skills yields visible rewards.';
  } else if (age <= 41) {
    chapterTitle = 'Mid-Cycle Refinement';
    cycleLabel = `Age ${age} · Nodal Alignment`;
    insight =
      'You are shifting from proving yourself to choosing work and relationships with unmistakable depth, autonomy, and long-term resonance.';
  } else if (age <= 45) {
    chapterTitle = 'Uranus Opposition & Renewal';
    cycleLabel = `Age ${age} · Awakening Turn`;
    insight =
      'A classic pivot window invites you to shed anything that has grown too small and reclaim bold, unfiltered authenticity in how you live and create.';
  } else if (age <= 54) {
    chapterTitle = 'Harvest & Seasoned Mastery';
    cycleLabel = `Age ${age} · Prime Authority`;
    insight =
      'Decades of lived pattern recognition now work in your favour—your judgement is sharper, your boundaries cleaner, and your influence quietly magnetic.';
  } else if (age <= 60) {
    chapterTitle = 'Second Saturn Return';
    cycleLabel = `Age ${age} · Legacy Chapter`;
    insight =
      'A deeply clarifying milestone encourages distilling your time down to meaningful legacy, genuine freedom, and the relationships that nourish you most.';
  } else {
    chapterTitle = 'Golden Horizon';
    cycleLabel = `Age ${age} · Sovereign Wisdom`;
    insight =
      'You stand in an expansive season of perspective—free to mentor, create, explore, and savour life with unhurried grace.';
  }

  return {
    age,
    chapterTitle,
    cycleLabel,
    insight,
    personalYear,
    personalYearTheme,
  };
}
