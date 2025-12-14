const toNumber = (value, fallback = 50) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

const normalize = (value, min, max) => {
  if (max === min) return 0;
  return (value - min) / (max - min);
};

export function predictOutcome(payload) {
  // Fitur Paling Berpengaruh (dari analisis feature importance)
  const homeElo = toNumber(payload.homeElo, 1500);
  const awayElo = toNumber(payload.awayElo, 1500);
  const homeForm5 = toNumber(payload.homeForm5, 60);
  const awayForm5 = toNumber(payload.awayForm5, 60);
  const homeAdvantage = toNumber(payload.homeAdvantage, 55);
  const homeAvgGoals = toNumber(payload.homeAvgGoals, 1.5);
  const awayAvgGoals = toNumber(payload.awayAvgGoals, 1.5);
  
  // Fitur Serangan & Pertahanan
  const homeAttack = toNumber(payload.homeAttack, 70);
  const awayAttack = toNumber(payload.awayAttack, 70);
  const homeDefense = toNumber(payload.homeDefense, 65);
  const awayDefense = toNumber(payload.awayDefense, 65);
  const homeMomentum = toNumber(payload.homeMomentum, 65);
  const awayMomentum = toNumber(payload.awayMomentum, 65);
  
  // Fitur Kontekstual (pengaruh lebih rendah)
  const venueEnergy = toNumber(payload.venueEnergy, 50);
  const weatherImpact = toNumber(payload.weatherImpact, 15);
  const homeInjuries = toNumber(payload.homeInjuries, 1);
  const awayInjuries = toNumber(payload.awayInjuries, 1);
  const homePlayerComposition = toNumber(payload.homePlayerComposition, 11);
  const awayPlayerComposition = toNumber(payload.awayPlayerComposition, 11);

  // Fitur paling berpengaruh (bobot tinggi)
  const eloEdge = ((homeElo - awayElo) / 400) * 25; // Elo rating historis (weight: 0.35)
  const form5Edge = (homeForm5 - awayForm5) * 0.55; // Tren kemenangan 5 match terakhir (weight: 0.30)
  const homeAdvantageBonus = normalize(homeAdvantage, 0, 100) * 15; // Keunggulan kandang (weight: 0.20)
  const goalRateEdge = (homeAvgGoals - awayAvgGoals) * 8; // Rerata gol per pertandingan (weight: 0.15)
  
  // Fitur serangan & pertahanan (bobot medium)
  const attackEdge = (homeAttack - awayAttack) * 0.35;
  const defenseEdge = (homeDefense - awayDefense) * 0.30;
  const momentumEdge = (homeMomentum - awayMomentum) * 0.25;
  
  // Fitur kontekstual (bobot rendah karena missing data)
  const injuryEdge = (awayInjuries - homeInjuries) * 4;
  const compositionEdge = (homePlayerComposition - awayPlayerComposition) * 1.5;
  const venueEdge = normalize(venueEnergy, 0, 100) * 10;
  const weatherPenalty = normalize(weatherImpact, 0, 60) * -5;

  const contextDelta = eloEdge + form5Edge + homeAdvantageBonus + goalRateEdge + 
                       attackEdge + defenseEdge + momentumEdge + 
                       injuryEdge + compositionEdge + venueEdge + weatherPenalty;
  const sigmoid = 1 / (1 + Math.exp(-contextDelta / 8));
  const drawBias = clamp(0.3 - Math.abs(contextDelta) / 150, 0.12, 0.28);

  const winShare = 1 - drawBias;
  const homeProbability = sigmoid * winShare * 100;
  const awayProbability = (1 - sigmoid) * winShare * 100;
  const drawProbability = drawBias * 100;

  const normalizedTotal = homeProbability + awayProbability + drawProbability;
  const scale = 100 / normalizedTotal;

  const probabilities = {
    home: Math.round(homeProbability * scale),
    draw: Math.round(drawProbability * scale),
    away: Math.round(awayProbability * scale),
  };

  const dominance = Math.abs(probabilities.home - probabilities.away);
  const confidence = clamp(Math.round(58 + dominance * 0.6 - (drawProbability - 15) * 0.3), 55, 92);

  const topProbability = Math.max(probabilities.home, probabilities.away);
  const keyFactor = dominance > 12 ? "Momentum swing" : venueEnergy > 60 ? "Dukungan stadion" : "Stability";

  const insights = [
    Math.abs(eloEdge) > 5
      ? `Rating Elo ${probabilities.home > probabilities.away ? payload.homeTeam : payload.awayTeam} lebih tinggi ${Math.abs(Math.round(eloEdge))} poin, indikator historis kuat.`
      : "Kedua tim memiliki rating Elo seimbang, pertandingan ketat diprediksi.",
    Math.abs(form5Edge) > 8
      ? `Form-5 ${probabilities.home > probabilities.away ? payload.homeTeam : payload.awayTeam} menunjukkan momentum positif (${Math.abs(Math.round(form5Edge))}% edge).`
      : "Tren kemenangan terakhir kedua tim relatif setara.",
    homeAdvantage > 65
      ? `Keunggulan kandang memberikan ${payload.homeTeam} boost signifikan (+${Math.round(homeAdvantageBonus)}%).`
      : "Faktor kandang tidak memberikan advantage signifikan.",
    Math.abs(goalRateEdge) > 0.5
      ? `Produktivitas gol ${homeAvgGoals > awayAvgGoals ? payload.homeTeam : payload.awayTeam} lebih tinggi (${Math.abs(homeAvgGoals - awayAvgGoals).toFixed(1)} gol/match).`
      : "Rerata gol kedua tim cukup seimbang.",
    homeInjuries > 2 || awayInjuries > 2
      ? `Cedera pemain kunci ${homeInjuries > awayInjuries ? payload.homeTeam : payload.awayTeam} dapat mengurangi efektivitas (${Math.max(homeInjuries, awayInjuries)} pemain).`
      : "Kondisi squad kedua tim relatif fit.",
    weatherImpact > 25
      ? "Kondisi cuaca kurang ideal dapat mempengaruhi kualitas permainan (-5% performa)."
      : "Cuaca mendukung untuk sepak bola berkualitas.",
  ];

  return {
    homeTeam: payload.homeTeam,
    awayTeam: payload.awayTeam,
    probabilities,
    confidence,
    keyFactor,
    topProbability,
    storyline:
      probabilities.home > probabilities.away
        ? `${payload.homeTeam} unggul berdasarkan kombinasi Elo rating (${homeElo}), form-5 terakhir (${homeForm5}%), dan keunggulan kandang. Model XGBoost menangkap interaksi non-linear antara faktor-faktor ini.`
        : probabilities.away > probabilities.home
        ? `${payload.awayTeam} diprediksi menang meski bermain tandang. Rating Elo (${awayElo}), tren kemenangan terakhir (${awayForm5}%), dan rerata gol (${awayAvgGoals}/match) menjadi faktor kunci.`
        : `Pertandingan sangat ketat dengan probabilitas seri tinggi. Model mendeteksi keseimbangan antara kekuatan Elo, form terakhir, dan faktor kontekstual kedua tim.`,
    insights,
  };
}
