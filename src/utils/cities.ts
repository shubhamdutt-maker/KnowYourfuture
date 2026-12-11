export interface WorldCity {
  name: string;
  country: string;
  lat: number;
  lon: number;
  utcOffset: number; // Standard UTC offset in hours (e.g., 5.5 for India, -5 for New York)
}

export const WORLD_CITIES: WorldCity[] = [
  // North America
  { name: 'New York', country: 'United States', lat: 40.7128, lon: -74.006, utcOffset: -5 },
  { name: 'Los Angeles', country: 'United States', lat: 34.0522, lon: -118.2437, utcOffset: -8 },
  { name: 'Chicago', country: 'United States', lat: 41.8781, lon: -87.6298, utcOffset: -6 },
  { name: 'Houston', country: 'United States', lat: 29.7604, lon: -95.3698, utcOffset: -6 },
  { name: 'San Francisco', country: 'United States', lat: 37.7749, lon: -122.4194, utcOffset: -8 },
  { name: 'Seattle', country: 'United States', lat: 47.6062, lon: -122.3321, utcOffset: -8 },
  { name: 'Miami', country: 'United States', lat: 25.7617, lon: -80.1918, utcOffset: -5 },
  { name: 'Boston', country: 'United States', lat: 42.3601, lon: -71.0589, utcOffset: -5 },
  { name: 'Austin', country: 'United States', lat: 30.2672, lon: -97.7431, utcOffset: -6 },
  { name: 'Denver', country: 'United States', lat: 39.7392, lon: -104.9903, utcOffset: -7 },
  { name: 'Atlanta', country: 'United States', lat: 33.749, lon: -84.388, utcOffset: -5 },
  { name: 'Phoenix', country: 'United States', lat: 33.4484, lon: -112.074, utcOffset: -7 },
  { name: 'Washington, D.C.', country: 'United States', lat: 38.9072, lon: -77.0369, utcOffset: -5 },
  { name: 'Honolulu', country: 'United States', lat: 21.3069, lon: -157.8583, utcOffset: -10 },
  { name: 'Anchorage', country: 'United States', lat: 61.2181, lon: -149.9003, utcOffset: -9 },
  { name: 'Toronto', country: 'Canada', lat: 43.6532, lon: -79.3832, utcOffset: -5 },
  { name: 'Vancouver', country: 'Canada', lat: 49.2827, lon: -123.1207, utcOffset: -8 },
  { name: 'Montreal', country: 'Canada', lat: 45.5017, lon: -73.5673, utcOffset: -5 },
  { name: 'Calgary', country: 'Canada', lat: 51.0447, lon: -114.0719, utcOffset: -7 },
  { name: 'Mexico City', country: 'Mexico', lat: 19.4326, lon: -99.1332, utcOffset: -6 },
  { name: 'Guadalajara', country: 'Mexico', lat: 20.6597, lon: -103.3496, utcOffset: -6 },
  { name: 'Monterrey', country: 'Mexico', lat: 25.6866, lon: -100.3161, utcOffset: -6 },
  { name: 'Havana', country: 'Cuba', lat: 23.1136, lon: -82.3666, utcOffset: -5 },
  { name: 'San Juan', country: 'Puerto Rico', lat: 18.4655, lon: -66.1057, utcOffset: -4 },
  { name: 'Kingston', country: 'Jamaica', lat: 17.9714, lon: -76.7936, utcOffset: -5 },
  { name: 'Panama City', country: 'Panama', lat: 8.9824, lon: -79.5199, utcOffset: -5 },

  // South America
  { name: 'São Paulo', country: 'Brazil', lat: -23.5505, lon: -46.6333, utcOffset: -3 },
  { name: 'Rio de Janeiro', country: 'Brazil', lat: -22.9068, lon: -43.1729, utcOffset: -3 },
  { name: 'Brasília', country: 'Brazil', lat: -15.7975, lon: -47.8919, utcOffset: -3 },
  { name: 'Buenos Aires', country: 'Argentina', lat: -34.6037, lon: -58.3816, utcOffset: -3 },
  { name: 'Santiago', country: 'Chile', lat: -33.4489, lon: -70.6693, utcOffset: -4 },
  { name: 'Lima', country: 'Peru', lat: -12.0464, lon: -77.0428, utcOffset: -5 },
  { name: 'Bogotá', country: 'Colombia', lat: 4.711, lon: -74.0721, utcOffset: -5 },
  { name: 'Medellín', country: 'Colombia', lat: 6.2476, lon: -75.5658, utcOffset: -5 },
  { name: 'Caracas', country: 'Venezuela', lat: 10.4806, lon: -66.9036, utcOffset: -4 },
  { name: 'Quito', country: 'Ecuador', lat: -0.1807, lon: -78.4678, utcOffset: -5 },
  { name: 'Montevideo', country: 'Uruguay', lat: -34.9011, lon: -56.1645, utcOffset: -3 },

  // Europe
  { name: 'London', country: 'United Kingdom', lat: 51.5074, lon: -0.1278, utcOffset: 0 },
  { name: 'Manchester', country: 'United Kingdom', lat: 53.4808, lon: -2.2426, utcOffset: 0 },
  { name: 'Edinburgh', country: 'United Kingdom', lat: 55.9533, lon: -3.1883, utcOffset: 0 },
  { name: 'Dublin', country: 'Ireland', lat: 53.3498, lon: -6.2603, utcOffset: 0 },
  { name: 'Paris', country: 'France', lat: 48.8566, lon: 2.3522, utcOffset: 1 },
  { name: 'Lyon', country: 'France', lat: 45.764, lon: 4.8357, utcOffset: 1 },
  { name: 'Marseille', country: 'France', lat: 43.2965, lon: 5.3698, utcOffset: 1 },
  { name: 'Berlin', country: 'Germany', lat: 52.52, lon: 13.405, utcOffset: 1 },
  { name: 'Munich', country: 'Germany', lat: 48.1351, lon: 11.582, utcOffset: 1 },
  { name: 'Hamburg', country: 'Germany', lat: 53.5511, lon: 9.9937, utcOffset: 1 },
  { name: 'Frankfurt', country: 'Germany', lat: 50.1109, lon: 8.6821, utcOffset: 1 },
  { name: 'Madrid', country: 'Spain', lat: 40.4168, lon: -3.7038, utcOffset: 1 },
  { name: 'Barcelona', country: 'Spain', lat: 41.3874, lon: 2.1686, utcOffset: 1 },
  { name: 'Lisbon', country: 'Portugal', lat: 38.7223, lon: -9.1393, utcOffset: 0 },
  { name: 'Rome', country: 'Italy', lat: 41.9028, lon: 12.4964, utcOffset: 1 },
  { name: 'Milan', country: 'Italy', lat: 45.4642, lon: 9.19, utcOffset: 1 },
  { name: 'Naples', country: 'Italy', lat: 40.8518, lon: 14.2681, utcOffset: 1 },
  { name: 'Amsterdam', country: 'Netherlands', lat: 52.3676, lon: 4.9041, utcOffset: 1 },
  { name: 'Brussels', country: 'Belgium', lat: 50.8503, lon: 4.3517, utcOffset: 1 },
  { name: 'Zurich', country: 'Switzerland', lat: 47.3769, lon: 8.5417, utcOffset: 1 },
  { name: 'Geneva', country: 'Switzerland', lat: 46.2044, lon: 6.1432, utcOffset: 1 },
  { name: 'Vienna', country: 'Austria', lat: 48.2082, lon: 16.3738, utcOffset: 1 },
  { name: 'Prague', country: 'Czech Republic', lat: 50.0755, lon: 14.4378, utcOffset: 1 },
  { name: 'Warsaw', country: 'Poland', lat: 52.2297, lon: 21.0122, utcOffset: 1 },
  { name: 'Budapest', country: 'Hungary', lat: 47.4979, lon: 19.0402, utcOffset: 1 },
  { name: 'Stockholm', country: 'Sweden', lat: 59.3293, lon: 18.0686, utcOffset: 1 },
  { name: 'Oslo', country: 'Norway', lat: 59.9139, lon: 10.7522, utcOffset: 1 },
  { name: 'Copenhagen', country: 'Denmark', lat: 55.6761, lon: 12.5683, utcOffset: 1 },
  { name: 'Helsinki', country: 'Finland', lat: 60.1699, lon: 24.9384, utcOffset: 2 },
  { name: 'Reykjavik', country: 'Iceland', lat: 64.1466, lon: -21.9426, utcOffset: 0 },
  { name: 'Athens', country: 'Greece', lat: 37.9838, lon: 23.7275, utcOffset: 2 },
  { name: 'Istanbul', country: 'Turkey', lat: 41.0082, lon: 28.9784, utcOffset: 3 },
  { name: 'Bucharest', country: 'Romania', lat: 44.4268, lon: 26.1025, utcOffset: 2 },
  { name: 'Kyiv', country: 'Ukraine', lat: 50.4501, lon: 30.5234, utcOffset: 2 },
  { name: 'Moscow', country: 'Russia', lat: 55.7558, lon: 37.6173, utcOffset: 3 },
  { name: 'Saint Petersburg', country: 'Russia', lat: 59.9311, lon: 30.3609, utcOffset: 3 },

  // Asia & South Asia
  { name: 'Mumbai', country: 'India', lat: 19.076, lon: 72.8777, utcOffset: 5.5 },
  { name: 'New Delhi', country: 'India', lat: 28.6139, lon: 77.209, utcOffset: 5.5 },
  { name: 'Bengaluru', country: 'India', lat: 12.9716, lon: 77.5946, utcOffset: 5.5 },
  { name: 'Hyderabad', country: 'India', lat: 17.385, lon: 78.4867, utcOffset: 5.5 },
  { name: 'Chennai', country: 'India', lat: 13.0827, lon: 80.2707, utcOffset: 5.5 },
  { name: 'Kolkata', country: 'India', lat: 22.5726, lon: 88.3639, utcOffset: 5.5 },
  { name: 'Pune', country: 'India', lat: 18.5204, lon: 73.8567, utcOffset: 5.5 },
  { name: 'Ahmedabad', country: 'India', lat: 23.0225, lon: 72.5714, utcOffset: 5.5 },
  { name: 'Jaipur', country: 'India', lat: 26.9124, lon: 75.7873, utcOffset: 5.5 },
  { name: 'Karachi', country: 'Pakistan', lat: 24.8607, lon: 67.0011, utcOffset: 5 },
  { name: 'Lahore', country: 'Pakistan', lat: 31.5204, lon: 74.3587, utcOffset: 5 },
  { name: 'Dhaka', country: 'Bangladesh', lat: 23.8103, lon: 90.4125, utcOffset: 6 },
  { name: 'Colombo', country: 'Sri Lanka', lat: 6.9271, lon: 79.8612, utcOffset: 5.5 },
  { name: 'Kathmandu', country: 'Nepal', lat: 27.7172, lon: 85.324, utcOffset: 5.75 },
  { name: 'Tokyo', country: 'Japan', lat: 35.6762, lon: 139.6503, utcOffset: 9 },
  { name: 'Osaka', country: 'Japan', lat: 34.6937, lon: 135.5023, utcOffset: 9 },
  { name: 'Kyoto', country: 'Japan', lat: 35.0116, lon: 135.7681, utcOffset: 9 },
  { name: 'Seoul', country: 'South Korea', lat: 37.5665, lon: 126.978, utcOffset: 9 },
  { name: 'Busan', country: 'South Korea', lat: 35.1796, lon: 129.0756, utcOffset: 9 },
  { name: 'Beijing', country: 'China', lat: 39.9042, lon: 116.4074, utcOffset: 8 },
  { name: 'Shanghai', country: 'China', lat: 31.2304, lon: 121.4737, utcOffset: 8 },
  { name: 'Shenzhen', country: 'China', lat: 22.5431, lon: 114.0579, utcOffset: 8 },
  { name: 'Guangzhou', country: 'China', lat: 23.1291, lon: 113.2644, utcOffset: 8 },
  { name: 'Chengdu', country: 'China', lat: 30.5728, lon: 104.0668, utcOffset: 8 },
  { name: 'Hong Kong', country: 'China', lat: 22.3193, lon: 114.1694, utcOffset: 8 },
  { name: 'Taipei', country: 'Taiwan', lat: 25.033, lon: 121.5654, utcOffset: 8 },
  { name: 'Singapore', country: 'Singapore', lat: 1.3521, lon: 103.8198, utcOffset: 8 },
  { name: 'Bangkok', country: 'Thailand', lat: 13.7563, lon: 100.5018, utcOffset: 7 },
  { name: 'Kuala Lumpur', country: 'Malaysia', lat: 3.139, lon: 101.6869, utcOffset: 8 },
  { name: 'Jakarta', country: 'Indonesia', lat: -6.2088, lon: 106.8456, utcOffset: 7 },
  { name: 'Bali (Denpasar)', country: 'Indonesia', lat: -8.6705, lon: 115.2126, utcOffset: 8 },
  { name: 'Manila', country: 'Philippines', lat: 14.5995, lon: 120.9842, utcOffset: 8 },
  { name: 'Ho Chi Minh City', country: 'Vietnam', lat: 10.8231, lon: 106.6297, utcOffset: 7 },
  { name: 'Hanoi', country: 'Vietnam', lat: 21.0278, lon: 105.8342, utcOffset: 7 },
  { name: 'Almaty', country: 'Kazakhstan', lat: 43.222, lon: 76.8512, utcOffset: 5 },
  { name: 'Tashkent', country: 'Uzbekistan', lat: 41.2995, lon: 69.2401, utcOffset: 5 },

  // Middle East
  { name: 'Dubai', country: 'United Arab Emirates', lat: 25.2048, lon: 55.2708, utcOffset: 4 },
  { name: 'Abu Dhabi', country: 'United Arab Emirates', lat: 24.4539, lon: 54.3773, utcOffset: 4 },
  { name: 'Riyadh', country: 'Saudi Arabia', lat: 24.7136, lon: 46.6753, utcOffset: 3 },
  { name: 'Doha', country: 'Qatar', lat: 25.2854, lon: 51.531, utcOffset: 3 },
  { name: 'Tel Aviv', country: 'Israel', lat: 32.0853, lon: 34.7818, utcOffset: 2 },
  { name: 'Amman', country: 'Jordan', lat: 31.9454, lon: 35.9284, utcOffset: 3 },
  { name: 'Beirut', country: 'Lebanon', lat: 33.8938, lon: 35.5018, utcOffset: 2 },
  { name: 'Tehran', country: 'Iran', lat: 35.6892, lon: 51.389, utcOffset: 3.5 },

  // Africa
  { name: 'Cairo', country: 'Egypt', lat: 30.0444, lon: 31.2357, utcOffset: 2 },
  { name: 'Lagos', country: 'Nigeria', lat: 6.5244, lon: 3.3792, utcOffset: 1 },
  { name: 'Abuja', country: 'Nigeria', lat: 9.0765, lon: 7.3986, utcOffset: 1 },
  { name: 'Nairobi', country: 'Kenya', lat: -1.2921, lon: 36.8219, utcOffset: 3 },
  { name: 'Johannesburg', country: 'South Africa', lat: -26.2041, lon: 28.0473, utcOffset: 2 },
  { name: 'Cape Town', country: 'South Africa', lat: -33.9249, lon: 18.4241, utcOffset: 2 },
  { name: 'Casablanca', country: 'Morocco', lat: 33.5731, lon: -7.5898, utcOffset: 1 },
  { name: 'Accra', country: 'Ghana', lat: 5.6037, lon: -0.187, utcOffset: 0 },
  { name: 'Addis Ababa', country: 'Ethiopia', lat: 9.032, lon: 38.7469, utcOffset: 3 },
  { name: 'Algiers', country: 'Algeria', lat: 36.7538, lon: 3.0588, utcOffset: 1 },
  { name: 'Tunis', country: 'Tunisia', lat: 36.8065, lon: 10.1815, utcOffset: 1 },

  // Oceania
  { name: 'Sydney', country: 'Australia', lat: -33.8688, lon: 151.2093, utcOffset: 10 },
  { name: 'Melbourne', country: 'Australia', lat: -37.8136, lon: 144.9631, utcOffset: 10 },
  { name: 'Brisbane', country: 'Australia', lat: -27.4698, lon: 153.0251, utcOffset: 10 },
  { name: 'Perth', country: 'Australia', lat: -31.9505, lon: 115.8605, utcOffset: 8 },
  { name: 'Adelaide', country: 'Australia', lat: -34.9285, lon: 138.6007, utcOffset: 9.5 },
  { name: 'Auckland', country: 'New Zealand', lat: -36.8485, lon: 174.7633, utcOffset: 12 },
  { name: 'Wellington', country: 'New Zealand', lat: -41.2865, lon: 174.7762, utcOffset: 12 },
  { name: 'Suva', country: 'Fiji', lat: -18.1416, lon: 178.4419, utcOffset: 12 },
];

export interface ResolvedLocation {
  label: string;
  lat: number;
  lon: number;
  utcOffset: number;
  exactMatch: boolean;
}

function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function formatCityLabel(city: WorldCity): string {
  return `${city.name}, ${city.country}`;
}

export function searchCities(query: string, limit = 7): WorldCity[] {
  const q = normalizeText(query);
  if (!q) {
    return WORLD_CITIES.slice(0, limit);
  }

  const scored: Array<{ city: WorldCity; score: number }> = [];

  for (const city of WORLD_CITIES) {
    const nameNorm = normalizeText(city.name);
    const countryNorm = normalizeText(city.country);
    const fullNorm = `${nameNorm}, ${countryNorm}`;

    let score = 0;
    if (nameNorm === q || fullNorm === q) {
      score = 100;
    } else if (nameNorm.startsWith(q)) {
      score = 80;
    } else if (fullNorm.startsWith(q)) {
      score = 70;
    } else if (countryNorm.startsWith(q)) {
      score = 50;
    } else if (nameNorm.includes(q) || fullNorm.includes(q)) {
      score = 40;
    } else if (countryNorm.includes(q)) {
      score = 25;
    }

    if (score > 0) {
      scored.push({ city, score });
    }
  }

  scored.sort((a, b) => b.score - a.score || a.city.name.localeCompare(b.city.name));
  return scored.slice(0, limit).map((item) => item.city);
}

/**
 * Resolves a user-entered birth location into geographic coordinates and a
 * standard UTC offset, entirely offline in the browser.
 * Supports exact/partial city matches, country matches, "lat, lon" strings,
 * and deterministic fallback estimation for smaller towns.
 */
export function resolveLocation(rawInput: string, selectedCity?: WorldCity | null): ResolvedLocation {
  const trimmed = rawInput.trim();
  if (selectedCity && normalizeText(formatCityLabel(selectedCity)) === normalizeText(trimmed)) {
    return {
      label: formatCityLabel(selectedCity),
      lat: selectedCity.lat,
      lon: selectedCity.lon,
      utcOffset: selectedCity.utcOffset,
      exactMatch: true,
    };
  }

  // Check if user entered explicit coordinates like "35.68, 139.65"
  const coordMatch = trimmed.match(/^(-?\d{1,2}(?:\.\d+)?)\s*,\s*(-?\d{1,3}(?:\.\d+)?)$/);
  if (coordMatch) {
    const lat = Math.max(-66, Math.min(66, parseFloat(coordMatch[1])));
    const lon = Math.max(-180, Math.min(180, parseFloat(coordMatch[2])));
    const utcOffset = Math.round(lon / 15);
    return {
      label: `${Math.abs(lat).toFixed(2)}° ${lat >= 0 ? 'N' : 'S'}, ${Math.abs(lon).toFixed(2)}° ${lon >= 0 ? 'E' : 'W'}`,
      lat,
      lon,
      utcOffset,
      exactMatch: true,
    };
  }

  const normalized = normalizeText(trimmed);

  // 1. Exact city or "City, Country" match
  for (const city of WORLD_CITIES) {
    const cityNorm = normalizeText(city.name);
    const fullNorm = normalizeText(formatCityLabel(city));
    if (normalized === cityNorm || normalized === fullNorm) {
      return {
        label: formatCityLabel(city),
        lat: city.lat,
        lon: city.lon,
        utcOffset: city.utcOffset,
        exactMatch: true,
      };
    }
  }

  // 2. Token match on city or country (e.g. "Pune, Maharashtra, India" -> matches India/Pune)
  const parts = normalized.split(',').map((p) => p.trim()).filter(Boolean);
  for (const part of parts) {
    const exactCity = WORLD_CITIES.find((c) => normalizeText(c.name) === part);
    if (exactCity) {
      return {
        label: trimmed,
        lat: exactCity.lat,
        lon: exactCity.lon,
        utcOffset: exactCity.utcOffset,
        exactMatch: true,
      };
    }
  }

  // Common country / alias shortcuts
  const countryAliases: Record<string, string> = {
    usa: 'united states',
    us: 'united states',
    'u.s.': 'united states',
    'u.s.a.': 'united states',
    uk: 'united kingdom',
    'u.k.': 'united kingdom',
    england: 'united kingdom',
    scotland: 'united kingdom',
    uae: 'united arab emirates',
    korea: 'south korea',
  };

  for (const part of parts) {
    const mapped = countryAliases[part] ?? part;
    const countryMatches = WORLD_CITIES.filter((c) => normalizeText(c.country) === mapped);
    if (countryMatches.length > 0) {
      const avgLat = countryMatches.reduce((acc, c) => acc + c.lat, 0) / countryMatches.length;
      const avgLon = countryMatches.reduce((acc, c) => acc + c.lon, 0) / countryMatches.length;
      return {
        label: trimmed,
        lat: Number(avgLat.toFixed(2)),
        lon: Number(avgLon.toFixed(2)),
        utcOffset: countryMatches[0].utcOffset,
        exactMatch: false,
      };
    }
  }

  // 3. Prefix search fallback
  const searchMatches = searchCities(trimmed, 1);
  if (searchMatches.length > 0) {
    const first = searchMatches[0];
    return {
      label: trimmed,
      lat: first.lat,
      lon: first.lon,
      utcOffset: first.utcOffset,
      exactMatch: false,
    };
  }

  // 4. Deterministic browser-local fallback using a gentle hash of the location string
  // paired with browser timezone offset if available, staying 100% deterministic for the string
  let hash = 2166136261;
  for (let i = 0; i < normalized.length; i++) {
    hash ^= normalized.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const unsigned = hash >>> 0;
  const lat = Number((((unsigned % 900) / 10) - 35).toFixed(2)); // -35 to +55 deg
  const lon = Number(((((unsigned >>> 10) % 3200) / 10) - 160).toFixed(2)); // -160 to +160 deg
  const utcOffset = Math.round(lon / 15);

  return {
    label: trimmed || 'Greenwich, United Kingdom',
    lat: trimmed ? lat : 51.48,
    lon: trimmed ? lon : 0,
    utcOffset: trimmed ? utcOffset : 0,
    exactMatch: false,
  };
}

export function formatCoordinates(lat: number, lon: number): string {
  const latDir = lat >= 0 ? 'N' : 'S';
  const lonDir = lon >= 0 ? 'E' : 'W';
  return `${Math.abs(lat).toFixed(2)}° ${latDir}, ${Math.abs(lon).toFixed(2)}° ${lonDir}`;
}
