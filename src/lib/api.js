export const SAMPLE_MATCHES = [
  {
    id: "m1",
    homeTeam: "Garuda FC",
    awayTeam: "Samudra United",
    homeElo: 1620,
    awayElo: 1580,
    homeForm5: 75,
    awayForm5: 65,
    homeAdvantage: 68,
    homeAvgGoals: 1.8,
    awayAvgGoals: 1.5,
    homeMomentum: 78,
    awayMomentum: 69,
    homeAttack: 82,
    awayAttack: 75,
    homeDefense: 71,
    awayDefense: 68,
    venueEnergy: 64,
    weatherImpact: 22,
    homeInjuries: 1,
    awayInjuries: 2,
    homePlayerComposition: 11,
    awayPlayerComposition: 10,
  },
  {
    id: "m2",
    homeTeam: "Medan City",
    awayTeam: "Bali Warriors",
    homeElo: 1550,
    awayElo: 1680,
    homeForm5: 55,
    awayForm5: 80,
    homeAdvantage: 62,
    homeAvgGoals: 1.4,
    awayAvgGoals: 2.1,
    homeMomentum: 62,
    awayMomentum: 74,
    homeAttack: 70,
    awayAttack: 79,
    homeDefense: 68,
    awayDefense: 72,
    venueEnergy: 48,
    weatherImpact: 12,
    homeInjuries: 0,
    awayInjuries: 1,
    homePlayerComposition: 11,
    awayPlayerComposition: 11,
  },
];

const SHAPE_MATCHES = (payload) => {
  if (!payload) return [];
  if (Array.isArray(payload)) return payload;
  if (payload && Array.isArray(payload.matches)) return payload.matches;
  return [];
};

export async function fetchMatches(apiUrl) {
  if (!apiUrl) {
    return {
      matches: SAMPLE_MATCHES,
      isFallback: true,
      notice: "Menampilkan data contoh",
    };
  }

  try {
    const res = await fetch(apiUrl, { cache: "no-store" });
    if (!res.ok) {
      throw new Error(`Status ${res.status}`);
    }

    const data = await res.json();
    const matches = SHAPE_MATCHES(data);
    if (!matches.length) {
      throw new Error("Format response tidak valid");
    }

    return { matches, isFallback: false };
  } catch (err) {
    console.warn("fetchMatches: gagal memuat, fallback sample", err);
    return {
      matches: SAMPLE_MATCHES,
      isFallback: true,
      error: "Gagal memuat data match dari API, memakai data sample.",
    };
  }
}

export default fetchMatches;
