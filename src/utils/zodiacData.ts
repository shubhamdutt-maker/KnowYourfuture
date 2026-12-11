export type ElementType = 'Fire' | 'Earth' | 'Air' | 'Water';
export type ModalityType = 'Cardinal' | 'Fixed' | 'Mutable';

export interface ZodiacSignProfile {
  index: number;
  name: string;
  symbol: string;
  archetype: string;
  dateRange: string;
  element: ElementType;
  modality: ModalityType;
  ruler: string;
  keywords: [string, string, string];
  sunSummary: string;
  moonSummary: string;
  risingSummary: string;
  personalityCore: string;
  moonEmotionalLayer: string;
  risingOuterLens: string;
  careerPath: string;
  moneyRhythm: string;
  loveStyle: string;
  compatibleSigns: [string, string, string];
  healthFocus: string;
  vitalityRitual: string;
  luckyNumbers: [number, number, number];
  luckyColour: {
    name: string;
    hex: string;
    meaning: string;
  };
  luckyDay: {
    day: string;
    ruler: string;
    note: string;
  };
}

export const ZODIAC_SIGNS: ZodiacSignProfile[] = [
  {
    index: 0,
    name: 'Aries',
    symbol: '♈',
    archetype: 'The Pioneer',
    dateRange: 'Mar 21 – Apr 19',
    element: 'Fire',
    modality: 'Cardinal',
    ruler: 'Mars',
    keywords: ['Initiative', 'Courage', 'Candour'],
    sunSummary:
      'Your core identity burns with directness and kinetic momentum—you discover clarity through decisive action rather than hesitation.',
    moonSummary:
      'Emotionally you respond with immediate heat and honesty; you recover fastest when allowed to move, vent cleanly, and begin anew.',
    risingSummary:
      'You enter every room with unmistakable presence and forward energy, instinctively taking the first step before others finish deliberating.',
    personalityCore:
      'At heart, you are wired for beginnings. Stagnation drains you faster than difficulty ever could, and you possess a rare willingness to stand alone when a principle or fresh venture calls your name. People remember your candour because you rarely disguise what you truly mean.',
    moonEmotionalLayer:
      'Beneath your visible drive lies an instinctive emotional compass that values autonomy and swift resolution over lingering ambiguity.',
    risingOuterLens:
      'Others first read you as bold, kinetic, and refreshingly unguarded—someone who turns stalled plans into motion.',
    careerPath:
      'You flourish in leadership, entrepreneurship, competitive strategy, or greenfield initiatives where speed and ownership are rewarded over bureaucracy. Roles with visible milestones and room to champion bold ideas unlock your best work.',
    moneyRhythm:
      'Income rises sharply when tied to performance, founding equity, or decisive negotiation. Guard against impulsive splurges during high-adrenaline streaks by automating long-term savings.',
    loveStyle:
      'In love you are ardent, protective, and allergic to half-measures. You seek a partner who can match your candour, respect your independence, and keep the spark of shared adventure alive.',
    compatibleSigns: ['Leo', 'Sagittarius', 'Aquarius'],
    healthFocus:
      'Ruled by Mars, your vitality centres on the head, nervous tension, and adrenal output. High-intensity bursts suit you, yet overwork can show up quickly as tension headaches or restless sleep.',
    vitalityRitual:
      'Balance vigorous movement with deliberate cool-down evenings, generous hydration, and ten quiet minutes away from screens before midnight.',
    luckyNumbers: [1, 9, 19],
    luckyColour: {
      name: 'Cinnabar Crimson',
      hex: '#C84B31',
      meaning: 'Ignites decisive momentum and bold self-trust.',
    },
    luckyDay: {
      day: 'Tuesday',
      ruler: 'Mars',
      note: 'Prime day for launches, pitches, and courageous conversations.',
    },
  },
  {
    index: 1,
    name: 'Taurus',
    symbol: '♉',
    archetype: 'The Architect of Worth',
    dateRange: 'Apr 20 – May 20',
    element: 'Earth',
    modality: 'Fixed',
    ruler: 'Venus',
    keywords: ['Steadiness', 'Craft', 'Sensory Grace'],
    sunSummary:
      'Your core strength is patient mastery—you build things designed to outlast trends and carry genuine beauty, utility, and weight.',
    moonSummary:
      'Your inner world craves tangible serenity: familiar rituals, calm voices, nourishing food, and spaces that feel deeply safe.',
    risingSummary:
      'You radiate grounded composure and quiet magnetism; people immediately sense reliability and refined taste in the way you carry yourself.',
    personalityCore:
      'You measure life by depth rather than noise. While others chase fleeting excitement, you quietly cultivate craft, loyalty, and enduring comfort. Once you commit your focus to a person or project, your endurance becomes virtually unshakeable.',
    moonEmotionalLayer:
      'Emotionally you process slowly and thoroughly; sudden upheavals unsettle you until you can anchor yourself back into tactile routine.',
    risingOuterLens:
      'First impressions highlight your unhurried poise, steady voice, and natural appreciation for quality and aesthetics.',
    careerPath:
      'Finance, architecture, design, culinary arts, hospitality, sustainable ventures, and long-horizon asset management showcase your patience and eye for lasting value. You excel wherever reliability compounds over years.',
    moneyRhythm:
      'Wealth builds steadily through compounding, real assets, and disciplined pricing of your craft. Your finest financial leap comes when you release fear of change and upgrade outdated systems.',
    loveStyle:
      'Devoted, tactile, and deeply loyal, you show affection through consistent presence and thoughtful care rather than grand theatrics. You thrive with partners who honour trust and build a peaceful home.',
    compatibleSigns: ['Virgo', 'Capricorn', 'Cancer'],
    healthFocus:
      'Ruled by Venus, your constitution centres on the throat, neck, thyroid rhythm, and metabolic steadiness. Consistency nourishes you, whereas prolonged inertia can leave you feeling heavy.',
    vitalityRitual:
      'Prioritise daily outdoor walks, gentle neck-and-shoulder mobility, unhurried whole-food meals, and restorative sleep schedules.',
    luckyNumbers: [2, 6, 24],
    luckyColour: {
      name: 'Forest Malachite',
      hex: '#3A7D5C',
      meaning: 'Anchors calm prosperity, patience, and sensory balance.',
    },
    luckyDay: {
      day: 'Friday',
      ruler: 'Venus',
      note: 'Ideal for financial agreements, creative refinement, and romance.',
    },
  },
  {
    index: 2,
    name: 'Gemini',
    symbol: '♊',
    archetype: 'The Messenger',
    dateRange: 'May 21 – Jun 20',
    element: 'Air',
    modality: 'Mutable',
    ruler: 'Mercury',
    keywords: ['Curiosity', 'Fluency', 'Adaptability'],
    sunSummary:
      'Your core vitality runs on ideas, dialogue, and pattern recognition—you stay young by constantly connecting worlds that rarely speak.',
    moonSummary:
      'You make sense of feelings by naming them, writing them out, or talking them through with someone sharp enough to follow your mind.',
    risingSummary:
      'You project bright alertness and effortless conversational ease, immediately putting rooms in motion with timely questions and wit.',
    personalityCore:
      'Your mind operates like a prism, turning a single observation into five fresh angles before anyone else has finished the first sentence. Variety is not a distraction for you—it is the fuel that keeps your insight sharp and your spirit generous.',
    moonEmotionalLayer:
      'Inside, your emotional weather shifts swiftly; intellectual stimulation soothes you, while silence or monotony can spark quiet restlessness.',
    risingOuterLens:
      'People notice your expressive eyes, nimble humour, and knack for translating complex ideas into vivid human language.',
    careerPath:
      'Writing, media, software, teaching, diplomacy, product strategy, and network-driven advisory roles let your agility shine. You perform best when managing multiple threads rather than repeating a single rigid script.',
    moneyRhythm:
      'Multiple income streams—combining core work with intellectual property, consulting, or digital ventures—align naturally with your temperament. Focus on finishing the top two ideas before starting a sixth.',
    loveStyle:
      'Mental chemistry is your gateway to intimacy. You fall deeply for someone whose curiosity never dims, who laughs at your sharpest observations, and who leaves room for playful discovery.',
    compatibleSigns: ['Libra', 'Aquarius', 'Aries'],
    healthFocus:
      'Ruled by Mercury, your sensitivity lies in the nervous system, lungs, shoulders, and cognitive fatigue from overstimulation. Mental clutter translates quickly into shallow breathing.',
    vitalityRitual:
      'Practice deep diaphragmatic breathing, digital-free mornings once a week, brisk walks without headphones, and deliberate journaling to empty a busy mind.',
    luckyNumbers: [5, 14, 23],
    luckyColour: {
      name: 'Saffron Gold',
      hex: '#D4A843',
      meaning: 'Sharpens clarity, eloquence, and fortunate timing.',
    },
    luckyDay: {
      day: 'Wednesday',
      ruler: 'Mercury',
      note: 'Best day for writing, negotiations, networking, and learning.',
    },
  },
  {
    index: 3,
    name: 'Cancer',
    symbol: '♋',
    archetype: 'The Keeper of Tides',
    dateRange: 'Jun 21 – Jul 22',
    element: 'Water',
    modality: 'Cardinal',
    ruler: 'Moon',
    keywords: ['Intuition', 'Devotion', 'Resilience'],
    sunSummary:
      'Your core identity blends deep emotional intelligence with quiet tenacity—you protect what matters and sense undercurrents long before words appear.',
    moonSummary:
      'At home in its own sign, your Moon bestows vivid memory, tender empathy, and a powerful instinct for who genuinely belongs in your inner circle.',
    risingSummary:
      'You come across as warm, observant, and quietly guarded at first glance, revealing formidable strength once someone earns your trust.',
    personalityCore:
      'Never mistake your gentleness for fragility. Like the tide, you yield around obstacles only to reshape the entire shoreline over time. You remember kindness for decades and carry an uncommon gift for making people feel truly seen and sheltered.',
    moonEmotionalLayer:
      'Your feelings run in deep lunar cycles; giving yourself private sanctuary to decompress prevents you from absorbing everyone else’s stress.',
    risingOuterLens:
      'Others immediately sense a nurturing, perceptive aura—someone who notices subtle shifts in mood without being told.',
    careerPath:
      'People leadership, healing professions, real estate, culinary craft, brand storytelling, design, and family-minded enterprises reward your empathy and protective strategic instinct.',
    moneyRhythm:
      'Security matters deeply to you, making you naturally savvy at building emergency reserves and tangible assets. Prosperity expands when you trust your intuition on timing and value your emotional labour.',
    loveStyle:
      'You love with wholehearted devotion, loyalty, and soulful tenderness. You flourish beside a partner who offers emotional consistency, honours home life, and never weaponises your openness.',
    compatibleSigns: ['Scorpio', 'Pisces', 'Taurus'],
    healthFocus:
      'Ruled by the Moon, your body reflects emotional stress through digestion, sleep depth, and fluid balance. Carrying unspoken worries weighs directly on your stomach and energy.',
    vitalityRitual:
      'Favour warm, nourishing meals, evening water rituals or swims, gentle core-relaxing stretches, and clear emotional boundaries.',
    luckyNumbers: [2, 7, 16],
    luckyColour: {
      name: 'Moonstone Silver',
      hex: '#B8C5D6',
      meaning: 'Calms emotional currents and strengthens intuitive clarity.',
    },
    luckyDay: {
      day: 'Monday',
      ruler: 'Moon',
      note: 'Favours home decisions, reflection, and heartfelt reunions.',
    },
  },
  {
    index: 4,
    name: 'Leo',
    symbol: '♌',
    archetype: 'The Sovereign Heart',
    dateRange: 'Jul 23 – Aug 22',
    element: 'Fire',
    modality: 'Fixed',
    ruler: 'Sun',
    keywords: ['Radiance', 'Generosity', 'Creative Pride'],
    sunSummary:
      'Your core spirit is solar, warm, and unapologetically creative—you are here to lead by heart, inspire courage, and leave an unmistakable signature.',
    moonSummary:
      'Emotionally you thrive on heartfelt appreciation, loyalty, and creative play; being overlooked hurts far more than honest criticism.',
    risingSummary:
      'You carry regal warmth and effortless stage presence; heads naturally turn when you speak because your conviction fills the space.',
    personalityCore:
      'Generosity is your signature power. When you feel aligned with your purpose, you lift everyone around you into a brighter version of themselves. You have little patience for pettiness and an enduring hunger to build work you can stand behind with pride.',
    moonEmotionalLayer:
      'Beneath your confident exterior beats a deeply tender, romantic heart that flourishes whenever devotion is openly expressed.',
    risingOuterLens:
      'People meet your sunlit charisma first—an unmistakable blend of poise, creative flair, and warm protective loyalty.',
    careerPath:
      'Creative direction, executive leadership, performing arts, architecture, founding ventures, education, and public-facing strategy allow your vision and warmth to command attention.',
    moneyRhythm:
      'Your generosity attracts big opportunities and loyal allies. Balance celebratory spending with disciplined investing so your lifestyle supports long-term creative freedom.',
    loveStyle:
      'Wholehearted, playful, and fiercely loyal, you bring romance and grandeur into everyday moments. You need a partner who celebrates your light without dimming their own.',
    compatibleSigns: ['Aries', 'Sagittarius', 'Libra'],
    healthFocus:
      'Ruled by the Sun, your vitality centres on the heart, upper spine, posture, and creative joy. Burnout strikes when you perform endlessly for applause without resting.',
    vitalityRitual:
      'Prioritise morning sunlight, cardiovascular movement you genuinely enjoy, thoracic spine stretches, and playful screen-free hobbies.',
    luckyNumbers: [1, 4, 10],
    luckyColour: {
      name: 'Burnished Amber',
      hex: '#D98E32',
      meaning: 'Amplifies creative magnetism, warmth, and confident visibility.',
    },
    luckyDay: {
      day: 'Sunday',
      ruler: 'Sun',
      note: 'Auspicious for creative breakthroughs, celebration, and setting intentions.',
    },
  },
  {
    index: 5,
    name: 'Virgo',
    symbol: '♍',
    archetype: 'The Craftsperson',
    dateRange: 'Aug 23 – Sep 22',
    element: 'Earth',
    modality: 'Mutable',
    ruler: 'Mercury',
    keywords: ['Discernment', 'Precision', 'Service'],
    sunSummary:
      'Your core brilliance lies in refinement—you spot the subtle flaw nobody else noticed and transform chaos into lucid, elegant order.',
    moonSummary:
      'You feel emotionally settled when life makes practical sense; tidying your space, planning cleanly, or helping someone solves inner tension.',
    risingSummary:
      'You project crisp intelligence, understated elegance, and calm attentiveness; people instinctively trust your judgement and detail.',
    personalityCore:
      'Your mind is a finely calibrated instrument dedicated to making the world genuinely better, not merely louder. You hold yourself to high standards, and your quiet acts of thoughtfulness often mean far more than dramatic gestures.',
    moonEmotionalLayer:
      'Emotionally you can be your own sternest critic; learning to extend to yourself the same patience you offer friends unlocks deep peace.',
    risingOuterLens:
      'Others see composed competence, thoughtful precision, and an observant stillness that misses nothing important.',
    careerPath:
      'Research, medicine, engineering, editorial craft, operations, analytics, architecture, and artisanal design reward your precision and problem-solving clarity.',
    moneyRhythm:
      'Methodical budgeting and sharp risk awareness make you a natural steward of resources. Your greatest financial growth arrives when you charge for the mastery behind your efficiency.',
    loveStyle:
      'Devoted through daily care, attentive listening, and steady reliability, your love deepens steadily over time. You pair wonderfully with partners who appreciate subtlety and keep their promises.',
    compatibleSigns: ['Taurus', 'Capricorn', 'Scorpio'],
    healthFocus:
      'Ruled by Mercury, your body links nervous tension tightly with gut health and sleep quality. Over-analysing late at night is your biggest energy leak.',
    vitalityRitual:
      'Embrace simple whole-food nourishment, herbal evening wind-downs, structured morning movement, and permission for imperfect rest.',
    luckyNumbers: [5, 15, 27],
    luckyColour: {
      name: 'Sage Olive',
      hex: '#6C8462',
      meaning: 'Restores clarity, analytical poise, and grounded calm.',
    },
    luckyDay: {
      day: 'Wednesday',
      ruler: 'Mercury',
      note: 'Optimal for planning, problem-solving, health resets, and fine craft.',
    },
  },
  {
    index: 6,
    name: 'Libra',
    symbol: '♎',
    archetype: 'The Harmonist',
    dateRange: 'Sep 23 – Oct 22',
    element: 'Air',
    modality: 'Cardinal',
    ruler: 'Venus',
    keywords: ['Equilibrium', 'Grace', 'Fairness'],
    sunSummary:
      'Your core purpose revolves around proportion, dialogue, and beauty—you elevate spaces and relationships by bringing opposing forces into grace.',
    moonSummary:
      'Your emotional peace depends on mutual respect and aesthetic calm; harsh conflict or ugliness drains your spirit until harmony returns.',
    risingSummary:
      'You greet the world with effortless charm, diplomacy, and an eye for elegance that makes people feel instantly welcome.',
    personalityCore:
      'Far from passive, your cardinal air spirit is a quiet strategist of relationships and culture. You see every side of a dilemma with unusual fairness, and your instinct for beauty turns ordinary interactions into memorable experiences.',
    moonEmotionalLayer:
      'Inside, you can hesitate when pleasing others competes with your own truth; choosing clean honesty over polite avoidance brings relief.',
    risingOuterLens:
      'First impressions register warmth, refined taste, and diplomatic ease—a natural bridge between different personalities.',
    careerPath:
      'Law, mediation, design, curation, diplomacy, luxury brands, partnerships, and collaborative strategy thrive under your refined judgement and relational finesse.',
    moneyRhythm:
      'Finances prosper through well-structured partnerships, high-taste niches, and negotiation. Set clear written terms early so generosity never blurs into imbalance.',
    loveStyle:
      'Romantic, attentive, and deeply partnership-oriented, you seek a true equal—someone who shares intellectual beauty, mutual tenderness, and an artful life together.',
    compatibleSigns: ['Gemini', 'Aquarius', 'Leo'],
    healthFocus:
      'Ruled by Venus, your system centres on the lower back, kidneys, hydration, and hormonal balance. Saying yes when you mean no quietly depletes your reserves.',
    vitalityRitual:
      'Drink ample pure water, enjoy graceful strength work like Pilates or yoga, surround yourself with soothing music, and honour unhurried boundaries.',
    luckyNumbers: [6, 11, 21],
    luckyColour: {
      name: 'Celestial Rose',
      hex: '#C4838D',
      meaning: 'Invites grace, magnetic rapport, and balanced decisions.',
    },
    luckyDay: {
      day: 'Friday',
      ruler: 'Venus',
      note: 'Ideal for partnerships, creative direction, diplomacy, and romance.',
    },
  },
  {
    index: 7,
    name: 'Scorpio',
    symbol: '♏',
    archetype: 'The Alchemist',
    dateRange: 'Oct 23 – Nov 21',
    element: 'Water',
    modality: 'Fixed',
    ruler: 'Pluto & Mars',
    keywords: ['Depth', 'Transformation', 'Resolve'],
    sunSummary:
      'Your core nature is forged for depth and renewal—you see straight through surfaces and emerge stronger from every chapter that tests you.',
    moonSummary:
      'Your emotional life is fierce, private, and profoundly loyal; you feel everything to the root and never forget truth once revealed.',
    risingSummary:
      'You project quiet intensity and magnetic composure; even when silent, your observant gaze commands unmistakable respect.',
    personalityCore:
      'Superficiality bores you instantly. You are drawn to what is real, hidden, and consequential, possessing both psychological x-ray vision and extraordinary endurance. Where others retreat from complexity, you step closer and uncover the gold beneath.',
    moonEmotionalLayer:
      'Beneath your poised exterior runs an ocean of passion and protectiveness; trust is given slowly, yet once bestowed, it is ironclad.',
    risingOuterLens:
      'People sense unmistakable gravity, focus, and self-possession the moment you enter—a calm surface over deep currents.',
    careerPath:
      'Investigation, psychology, finance, venture strategy, medicine, cybersecurity, research, and transformative leadership harness your nerve and strategic depth.',
    moneyRhythm:
      'You hold a natural affinity for compounding investments, shared capital, and high-conviction bets. Patience and discretion consistently outperform loud speculation.',
    loveStyle:
      'Intimate, transformative, and fiercely devoted, you want soul-level honesty rather than casual distraction. When mutual vulnerability is safe, your loyalty is unmatched.',
    compatibleSigns: ['Cancer', 'Pisces', 'Virgo'],
    healthFocus:
      'Your intensity drives tremendous stamina, yet bottled emotions can manifest as deep muscular tension or burnout cycles if you never release control.',
    vitalityRitual:
      'Channel intensity into swimming, strength training, deep breathwork, and periodic solitude that lets your nervous system completely exhale.',
    luckyNumbers: [8, 13, 22],
    luckyColour: {
      name: 'Deep Burgundy',
      hex: '#8C2F47',
      meaning: 'Deepens focus, quiet authority, and regenerative resilience.',
    },
    luckyDay: {
      day: 'Tuesday',
      ruler: 'Mars',
      note: 'Powerful day for strategic breakthroughs and decisive pivots.',
    },
  },
  {
    index: 8,
    name: 'Sagittarius',
    symbol: '♐',
    archetype: 'The Horizon Seeker',
    dateRange: 'Nov 22 – Dec 21',
    element: 'Fire',
    modality: 'Mutable',
    ruler: 'Jupiter',
    keywords: ['Expansion', 'Candour', 'Vision'],
    sunSummary:
      'Your core spirit belongs to open horizons—meaning, travel, philosophy, and bold leaps keep your inner flame vibrant and generous.',
    moonSummary:
      'Emotionally you stay buoyant through optimism, humour, and breathing room; feeling boxed in triggers an immediate urge for fresh perspective.',
    risingSummary:
      'You enter with buoyant warmth, big-picture curiosity, and candid humour that makes possibilities feel suddenly wider.',
    personalityCore:
      'You are happiest when learning something vast, crossing borders—literal or intellectual—and aiming an arrow at a target that genuinely excites you. Your optimism is not naivety; it is a philosophical belief that experience always teaches.',
    moonEmotionalLayer:
      'Inside, you heal fastest through movement, laughter, and reframing setbacks as chapters in a grander story.',
    risingOuterLens:
      'Others immediately meet your lively enthusiasm, open posture, and infectious sense of possibility.',
    careerPath:
      'Publishing, international business, academia, venture vision, travel, philosophy, coaching, and storytelling reward your sweeping synthesis and inspiring voice.',
    moneyRhythm:
      'Jupiter brings generous surges of opportunity when you think internationally or scale knowledge. Pair big vision with simple monthly guardrails so abundance sticks.',
    loveStyle:
      'Playful, candid, and growth-minded, you love best alongside a fellow explorer—someone who delights in shared adventures, honest laughter, and mutual freedom.',
    compatibleSigns: ['Aries', 'Leo', 'Aquarius'],
    healthFocus:
      'Ruled by Jupiter, your vitality centres on the hips, thighs, liver, and pacing your boundless appetite for adventure. Overcommitting spreads your fire too thin.',
    vitalityRitual:
      'Prioritise open-air hikes or running, hip-opening mobility, mindful moderation, and unhurried travel that restores rather than rushes you.',
    luckyNumbers: [3, 9, 21],
    luckyColour: {
      name: 'Royal Indigo',
      hex: '#4C5FD5',
      meaning: 'Expands wisdom, fortunate encounters, and bold perspective.',
    },
    luckyDay: {
      day: 'Thursday',
      ruler: 'Jupiter',
      note: 'Auspicious for big proposals, travel plans, publishing, and growth.',
    },
  },
  {
    index: 9,
    name: 'Capricorn',
    symbol: '♑',
    archetype: 'The Sovereign Builder',
    dateRange: 'Dec 22 – Jan 19',
    element: 'Earth',
    modality: 'Cardinal',
    ruler: 'Saturn',
    keywords: ['Mastery', 'Endurance', 'Legacy'],
    sunSummary:
      'Your core identity is sculpted by quiet ambition and long-range mastery—you play the decade-long game while others chase quick applause.',
    moonSummary:
      'Emotionally you value dignity, competence, and earned trust; you hold much inside and feel safest when life rests on solid ground.',
    risingSummary:
      'You carry seasoned composure and quiet authority; people naturally turn to you when stakes rise and steady judgement is needed.',
    personalityCore:
      'Time is your greatest ally. Like fine architecture, your confidence, wit, and ease only deepen with each passing year. Beneath your disciplined exterior lives a dry, disarming humour and a fierce devotion to the few people you call family.',
    moonEmotionalLayer:
      'Your feelings run deeper than you show; allowing trusted loved ones to support you—not only rely on you—brings profound warmth.',
    risingOuterLens:
      'First impressions convey capability, clean restraint, and unmistakable integrity.',
    careerPath:
      'Executive leadership, finance, architecture, law, engineering, institution-building, and long-horizon entrepreneurship reward your stamina and strategic clarity.',
    moneyRhythm:
      'You possess classic long-term wealth instincts—compounding, ownership, and structural resilience. Remember to enjoy the fruits of your climb along the way.',
    loveStyle:
      'Steady, protective, and deeply committed, you express devotion by building a dependable future together. You flourish with partners who share integrity and warm your heart with lightness.',
    compatibleSigns: ['Taurus', 'Virgo', 'Pisces'],
    healthFocus:
      'Ruled by Saturn, your focus lies in joints, knees, teeth, posture, and chronic stress from carrying too much responsibility solo.',
    vitalityRitual:
      'Maintain consistent strength and mobility training, mineral-rich nourishment, warm restorative baths, and scheduled work-free weekends.',
    luckyNumbers: [4, 8, 17],
    luckyColour: {
      name: 'Obsidian Bronze',
      hex: '#9E7B4F',
      meaning: 'Fortifies executive poise, patience, and enduring authority.',
    },
    luckyDay: {
      day: 'Saturday',
      ruler: 'Saturn',
      note: 'Ideal for long-term planning, structural decisions, and deep focus.',
    },
  },
  {
    index: 10,
    name: 'Aquarius',
    symbol: '♒',
    archetype: 'The Star-Gazer',
    dateRange: 'Jan 20 – Feb 18',
    element: 'Air',
    modality: 'Fixed',
    ruler: 'Uranus & Saturn',
    keywords: ['Originality', 'Humanity', 'Clarity'],
    sunSummary:
      'Your core spirit is future-facing and fiercely independent—you notice tomorrow’s pattern today and refuse to shrink into borrowed moulds.',
    moonSummary:
      'Emotionally you observe feelings from a slight altitude before reacting, thriving in friendships and spaces where authenticity needs no disguise.',
    risingSummary:
      'You project cool originality and intriguing calm; people immediately sense an inventive mind marching to its own exact rhythm.',
    personalityCore:
      'You hold a rare blend of humanitarian warmth and intellectual detachment. Able to see systems clearly without getting tangled in petty drama, you innovate best when a cause genuinely improves collective life.',
    moonEmotionalLayer:
      'Inside, you need generous mental freedom to stay emotionally open; closeness grows strongest when built on deep friendship first.',
    risingOuterLens:
      'Others perceive crisp independence, unconventional elegance, and a refreshingly honest point of view.',
    careerPath:
      'Technology, science, systems design, social innovation, futurism, aviation, and community-scale movements let your originality reshape outdated norms.',
    moneyRhythm:
      'Breakthrough income often comes from asymmetric ideas, technology, or niche communities ahead of the curve. Keep practical automated systems handling recurring obligations.',
    loveStyle:
      'Unconventional, loyal, and intellectually electric, you crave a partner who is first your favourite mind and co-conspirator—never possessive, always real.',
    compatibleSigns: ['Gemini', 'Libra', 'Sagittarius'],
    healthFocus:
      'Your nervous system, circulation, and ankles benefit from regular grounding so brilliant mental electricity does not disrupt deep sleep.',
    vitalityRitual:
      'Pair brisk rhythmic movement with barefoot grounding, evening nervous-system decompression, and magnesium-rich whole foods.',
    luckyNumbers: [4, 11, 29],
    luckyColour: {
      name: 'Electric Teal',
      hex: '#3698A6',
      meaning: 'Sparks inventive insight, lucid clarity, and serendipity.',
    },
    luckyDay: {
      day: 'Saturday',
      ruler: 'Saturn & Uranus',
      note: 'Prime day for original thinking, systems design, and community ideas.',
    },
  },
  {
    index: 11,
    name: 'Pisces',
    symbol: '♓',
    archetype: 'The Mystic Dreamer',
    dateRange: 'Feb 19 – Mar 20',
    element: 'Water',
    modality: 'Mutable',
    ruler: 'Neptune & Jupiter',
    keywords: ['Imagination', 'Compassion', 'Resonance'],
    sunSummary:
      'Your core essence bridges the seen and unseen—you carry poetic empathy, creative intuition, and a gift for sensing meaning beneath noise.',
    moonSummary:
      'Your inner world is porous, musical, and richly symbolic; dreams, art, and quiet water restore you faster than rigid schedules.',
    risingSummary:
      'You project luminous gentleness and quiet intrigue; people often open their hearts to you within minutes because your presence feels unjudging.',
    personalityCore:
      'Where logic reaches its border, your intuition quietly takes over. You feel the emotional atmosphere of a room effortlessly and hold an artistic or spiritual imagination capable of moving people deeply when given structured form.',
    moonEmotionalLayer:
      'Because your empathy absorbs surrounding moods so vividly, gentle solitude is not withdrawal—it is how you return to your own clear signal.',
    risingOuterLens:
      'Others notice soulful eyes, fluid grace, and a disarming softness that hides remarkable quiet adaptability.',
    careerPath:
      'Music, film, visual arts, healing, psychology, maritime or humanitarian work, writing, and inspired design let your imagination serve real human needs.',
    moneyRhythm:
      'Abundance flows generously when creative intuition is paired with clear structures and trusted advisors. Avoid vague agreements and price your imaginative work boldly.',
    loveStyle:
      'Poetic, devoted, and deeply romantic, you seek soulful union and gentle kindness. You thrive beside a grounded partner who cherishes your sensitivity and helps turn dreams into reality.',
    compatibleSigns: ['Cancer', 'Scorpio', 'Capricorn'],
    healthFocus:
      'Ruled by Neptune, your sensitivity centres on sleep cycles, immune resilience, lymphatic flow, and feet. Overexposure to chaotic environments drains your clarity.',
    vitalityRitual:
      'Protect unhurried sleep, spend time near water or quiet greenery, keep a bedside notebook for insights, and favour gentle restorative movement.',
    luckyNumbers: [3, 7, 12],
    luckyColour: {
      name: 'Seafoam Pearl',
      hex: '#5D9EA8',
      meaning: 'Protects intuition, serene creativity, and restorative calm.',
    },
    luckyDay: {
      day: 'Thursday',
      ruler: 'Jupiter',
      note: 'Favours creative breakthroughs, reflection, and compassionate connection.',
    },
  },
];

export interface DailyHoroscopePools {
  themes: string[];
  openings: string[];
  opportunities: string[];
  guidance: string[];
  mantras: string[];
}

export const DAILY_HOROSCOPE_POOLS: Record<ElementType, DailyHoroscopePools> = {
  Fire: {
    themes: [
      'Decisive Spark',
      'Bold Horizon',
      'Solar Momentum',
      'Creative Ignition',
      'Courageous Pivot',
      'Clear Conviction',
      'Warm Initiative',
      'Fresh Ascent',
    ],
    openings: [
      'A crisp alignment awakens your natural initiative today, turning a lingering question into an unmistakable call to move.',
      'Today carries warm forward current for your Fire nature—clarity arrives the moment you take the first deliberate step.',
      'Your creative flame runs especially clean today, favouring candid conversations and bold simplification over waiting.',
      'An unexpected spark of insight trims away hesitation today, illuminating which endeavour deserves your strongest energy.',
      'Momentum gathers quietly behind your intentions today; trust direct action over second-guessing.',
      'Today rewards heartfelt leadership—when you speak plainly and warmly, stalled threads snap neatly into place.',
    ],
    opportunities: [
      'Lean into the single conversation or creative leap you have postponed all week; timing favours swift honesty.',
      'A collaborator or peer responds warmly to your enthusiasm—invite them into a shared milestone rather than pushing solo.',
      'Focus your midday energy on one visible deliverable; finishing it opens surprising breathing room before evening.',
      'Look for an unconventional shortcut that saves effort without sacrificing pride in your craft.',
      'Share an unfinished idea with someone you respect; their perspective adds fuel rather than friction.',
      'Step briefly out of routine this afternoon—fresh scenery brings the exact breakthrough your project needs.',
    ],
    guidance: [
      'Pace your fire after sunset so excitement turns into satisfaction rather than restless fatigue.',
      'Listen for the quiet detail beneath someone else’s words before charging ahead with a fix.',
      'Choose precision over volume; one well-aimed move outshines five scattered bursts.',
      'Leave ten minutes of stillness between commitments to keep your instincts razor sharp.',
      'Protect your optimism from minor delays—an early pause is clearing the runway for a smoother evening.',
    ],
    mantras: [
      'Clarity follows courageous motion.',
      'Warmth and focus make an unstoppable pair.',
      'One bold step reshapes the entire week.',
      'Lead with heart; refine with patience.',
      'My energy is sharpest where my purpose is clear.',
    ],
  },
  Earth: {
    themes: [
      'Quiet Mastery',
      'Steady Harvest',
      'Grounded Clarity',
      'Refined Craft',
      'Enduring Value',
      'Patient Architecture',
      'Practical Grace',
      'Solid Momentum',
    ],
    openings: [
      'Today favours tangible progress—small, methodical refinements yield a noticeably calmer and richer result than rushing.',
      'A grounded planetary rhythm highlights your eye for lasting value, helping you separate real substance from passing noise.',
      'Your patience pays visible dividends today as a slow-moving thread finally clicks into reliable alignment.',
      'Today brings crisp practical lucidity; trust your instinct for quality, proportion, and measured timing.',
      'A calm, constructive current supports your work and finances today, rewarding steady follow-through.',
      'Everything improves today when simplified—trim one unnecessary obligation and watch your best craft breathe.',
    ],
    opportunities: [
      'Review a financial plan, agreement, or long-term goal; a small structural adjustment today compounds gracefully.',
      'Complete a tactile task you can see and touch—tangible completion restores both pride and peace of mind.',
      'Offer steady counsel to someone navigating uncertainty; your calm perspective becomes their anchor.',
      'Upgrade one daily tool or workspace detail so your routine feels effortlessly supportive.',
      'Follow up on a dormant opportunity from earlier this season; conditions are far riper now.',
      'Invest an uninterrupted hour into your highest-value skill—depth beats speed all day.',
    ],
    guidance: [
      'Release the urge to perfect every corner before sharing your progress; good work grows stronger in daylight.',
      'Keep your body moving gently between focused blocks so diligence does not stiffen into tension.',
      'Allow a pleasant detour this evening—nourishing your senses is part of productivity, not a break from it.',
      'Say no cleanly to an obligation that drains your reserves without serving your real priorities.',
      'Trust the slow pace of genuine growth; roots deepen quietly before anything blooms.',
    ],
    mantras: [
      'Steady craft builds what haste cannot touch.',
      'Simplicity restores my deepest strength.',
      'What I tend with patience endures.',
      'Calm precision turns effort into ease.',
      'Today I honour both discipline and grace.',
    ],
  },
  Air: {
    themes: [
      'Lucid Synthesis',
      'Clever Alignment',
      'Open Dialogue',
      'Fresh Perspective',
      'Silver Timing',
      'Connected Currents',
      'Bright Curiosity',
      'Airborne Clarity',
    ],
    openings: [
      'Your mind is especially luminous today, effortlessly connecting two ideas that others treat as separate worlds.',
      'Today moves on nimble conversational currents—a brief exchange or message could unlock a surprisingly helpful door.',
      'Mental fog lifts cleanly today, giving you crisp altitude to view a tricky choice with calm objectivity.',
      'Curiosity leads you to fortunate timing today; follow the question that keeps lightly tapping your shoulder.',
      'A witty, observant energy surrounds your day, making collaboration, writing, and negotiation flow with unusual ease.',
      'Fresh air enters a stale routine today—rearranging the order of your priorities immediately restores spark.',
    ],
    opportunities: [
      'Send the thoughtful message or introduction you have been drafting in your head; receptivity is unusually high.',
      'Write down three raw ideas before lunch—one of them holds the seed of an exciting upcoming chapter.',
      'Bridge two viewpoints in a discussion; your knack for fairness turns debate into genuine alignment.',
      'Learn something outside your usual lane today; a cross-disciplinary spark refreshes your main work.',
      'Refine how you explain your value in one crisp sentence—clarity attracts the right allies fast.',
      'Revisit an old note or half-written plan; today’s vantage point reveals the missing piece immediately.',
    ],
    guidance: [
      'Choose two priorities and close extra tabs—your brilliance shines brightest when not split ten ways.',
      'Check in with your body and breath mid-afternoon; grounded lungs keep a swift mind serene.',
      'Avoid over-explaining when a simple, gracious yes or no says everything needed.',
      'Give yourself quiet, screen-free air before sleep so insights settle neatly overnight.',
      'Balance analysis with feeling; a small gut nudge today is wiser than another spreadsheet.',
    ],
    mantras: [
      'Clear words open quiet doors.',
      'Curiosity keeps my compass true.',
      'Focus turns bright ideas into reality.',
      'I breathe deeply and see the whole horizon.',
      'Ease and elegance belong in my thinking.',
    ],
  },
  Water: {
    themes: [
      'Deep Resonance',
      'Intuitive Tide',
      'Quiet Renewal',
      'Soulful Clarity',
      'Gentle Turning',
      'Luminous Instinct',
      'Still Waters',
      'Heartfelt Alignment',
    ],
    openings: [
      'Your intuition runs with remarkable clarity today, sensing subtle emotional currents long before they reach the surface.',
      'A gentle, restorative tide surrounds your day—quiet observation reveals far more than forcing an answer.',
      'Today deepens your creative and emotional resonance, turning an ordinary moment into meaningful insight.',
      'Trust the first quiet impression you receive today; your inner compass is finely calibrated right now.',
      'Soft persistence moves mountains today—leading with empathy opens doors that pressure leaves locked.',
      'Today invites soulful alignment between what you feel privately and how you spend your precious hours.',
    ],
    opportunities: [
      'Check in with someone close to your heart; a sincere, unhurried conversation strengthens a lasting bond.',
      'Carve out quiet time for creative expression, music, or reflection—your imagination is unusually fertile today.',
      'Notice a recurring dream, symbol, or hunch; journaling it for five minutes reveals practical direction.',
      'Bring warmth and care into a technical or busy task—human touch is your unmistakable advantage today.',
      'Let go of an outdated emotional weight with quiet grace; releasing it immediately frees fresh energy.',
      'Create a calm corner in your evening for nourishment and restorative rest.',
    ],
    guidance: [
      'Distinguish your own feelings from the moods of the room around you; kind boundaries preserve your peace.',
      'Do not rush a decision that asks for one more night of reflection—clarity ripens naturally by morning.',
      'Stay hydrated and step near natural light or water if afternoon energy dips.',
      'Speak your needs softly and directly rather than hoping loved ones guess them.',
      'Honour sensitivity as precision radar, not something to apologise for.',
    ],
    mantras: [
      'My quiet intuition knows the clearest shore.',
      'Gentleness and strength flow together in me.',
      'I honour my depth while keeping clear boundaries.',
      'Stillness reveals what haste overlooks.',
      'I move in harmony with my own true tide.',
    ],
  },
};
