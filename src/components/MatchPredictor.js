"use client";

import { useMemo, useState, useEffect } from "react";
import MatchForm from "./MatchForm";
import PredictionSummary from "./PredictionSummary";
import InsightList from "./InsightList";
import HistoryPanel from "./HistoryPanel";
import { predictOutcome } from "@/lib/predictor";
import { fetchMatches } from "@/lib/api";

const defaultPayload = {
  homeTeam: "Garuda FC",
  awayTeam: "Samudra United",
  // Fitur paling berpengaruh
  homeElo: 1620,
  awayElo: 1580,
  homeForm5: 75,
  awayForm5: 65,
  homeAdvantage: 68,
  homeAvgGoals: 1.8,
  awayAvgGoals: 1.5,
  // Fitur serangan & pertahanan
  homeMomentum: 78,
  awayMomentum: 69,
  homeAttack: 82,
  awayAttack: 75,
  homeDefense: 71,
  awayDefense: 68,
  // Fitur kontekstual
  venueEnergy: 64,
  weatherImpact: 22,
  homeInjuries: 1,
  awayInjuries: 2,
  homePlayerComposition: 11,
  awayPlayerComposition: 10,
};

const randomWithin = (min, max) => Math.round(Math.random() * (max - min) + min);

export default function MatchPredictor() {
  const [formData, setFormData] = useState(defaultPayload);
  const [result, setResult] = useState(() => predictOutcome(defaultPayload));
  const [history, setHistory] = useState([]);
  const [matches, setMatches] = useState([]);
  const [selectedMatchId, setSelectedMatchId] = useState("");
  const [isLoadingMatches, setIsLoadingMatches] = useState(true);
  const [fetchMessage, setFetchMessage] = useState("");
  const [fetchError, setFetchError] = useState("");

  useEffect(() => {
    let active = true;
    const apiUrl = process.env.NEXT_PUBLIC_MATCH_API || "";

    const loadMatches = async () => {
      setIsLoadingMatches(true);
      setFetchError("");
      setFetchMessage("");
      try {
        const payload = await fetchMatches(apiUrl);
        if (!active) return;

        const {
          matches: incomingMatches = [],
          isFallback = false,
          error = "",
          notice = "",
        } = payload || {};

        setMatches(incomingMatches);
        setFetchError(error || "");
        setFetchMessage(
          error
            ? ""
            : notice ||
                (isFallback
                  ? "Menggunakan data sample bawaan. Set NEXT_PUBLIC_MATCH_API untuk data live."
                  : "")
        );

        if (incomingMatches.length > 0) {
          setSelectedMatchId((prev) => prev || incomingMatches[0]?.id || "");
        }
      } catch (err) {
        if (!active) return;
        setMatches([]);
        setFetchError("Gagal memuat data match. Gunakan input manual sementara waktu.");
        setFetchMessage("");
      } finally {
        if (active) {
          setIsLoadingMatches(false);
        }
      }
    };

    loadMatches();

    return () => {
      active = false;
    };
  }, []);

  const headline = useMemo(() => {
    if (!result) return "";
    return result.probabilities.home > result.probabilities.away
      ? `${result.homeTeam} unggul dengan ${result.probabilities.home}% peluang`
      : `${result.awayTeam} siap membuat kejutan (${result.probabilities.away}% peluang)`;
  }, [result]);

  const updatePrediction = (payload) => {
    const inference = predictOutcome(payload);
    setFormData(payload);
    setResult(inference);
    setHistory((prev) => {
      const nextHistory = [
        {
          id: Date.now(),
          headline:
            inference.probabilities.home === inference.topProbability
              ? `${inference.homeTeam} dominan`
              : `${inference.awayTeam} dominan`,
          winner:
            inference.probabilities.home > inference.probabilities.away
              ? inference.homeTeam
              : inference.awayTeam,
          confidence: inference.confidence,
        },
        ...prev,
      ];
      return nextHistory.slice(0, 5);
    });
  };

  const handlePredict = () => updatePrediction({ ...formData });

  const handleRandomize = () => {
    const randomized = {
      ...formData,
      // Fitur paling berpengaruh
      homeElo: randomWithin(1200, 2000),
      awayElo: randomWithin(1200, 2000),
      homeForm5: randomWithin(30, 100),
      awayForm5: randomWithin(30, 100),
      homeAdvantage: randomWithin(40, 90),
      homeAvgGoals: (randomWithin(5, 35) / 10),
      awayAvgGoals: (randomWithin(5, 35) / 10),
      // Fitur serangan & pertahanan
      homeMomentum: randomWithin(55, 95),
      awayMomentum: randomWithin(45, 90),
      homeAttack: randomWithin(60, 98),
      awayAttack: randomWithin(55, 95),
      homeDefense: randomWithin(50, 95),
      awayDefense: randomWithin(50, 92),
      // Fitur kontekstual
      venueEnergy: randomWithin(20, 95),
      weatherImpact: randomWithin(5, 40),
      homeInjuries: randomWithin(0, 4),
      awayInjuries: randomWithin(0, 4),
      homePlayerComposition: randomWithin(9, 11),
      awayPlayerComposition: randomWithin(9, 11),
    };
    updatePrediction(randomized);
  };

  const handleSelectMatch = (matchId) => {
    setSelectedMatchId(matchId);
    const m = matches.find((x) => x.id === matchId);
    if (!m) return;
    const payload = {
      homeTeam: m.homeTeam ?? formData.homeTeam,
      awayTeam: m.awayTeam ?? formData.awayTeam,
      // Fitur paling berpengaruh
      homeElo: m.homeElo ?? formData.homeElo,
      awayElo: m.awayElo ?? formData.awayElo,
      homeForm5: m.homeForm5 ?? formData.homeForm5,
      awayForm5: m.awayForm5 ?? formData.awayForm5,
      homeAdvantage: m.homeAdvantage ?? formData.homeAdvantage,
      homeAvgGoals: m.homeAvgGoals ?? formData.homeAvgGoals,
      awayAvgGoals: m.awayAvgGoals ?? formData.awayAvgGoals,
      // Fitur serangan & pertahanan
      homeMomentum: m.homeMomentum ?? formData.homeMomentum,
      awayMomentum: m.awayMomentum ?? formData.awayMomentum,
      homeAttack: m.homeAttack ?? formData.homeAttack,
      awayAttack: m.awayAttack ?? formData.awayAttack,
      homeDefense: m.homeDefense ?? formData.homeDefense,
      awayDefense: m.awayDefense ?? formData.awayDefense,
      // Fitur kontekstual
      venueEnergy: m.venueEnergy ?? formData.venueEnergy,
      weatherImpact: m.weatherImpact ?? formData.weatherImpact,
      homeInjuries: m.homeInjuries ?? formData.homeInjuries,
      awayInjuries: m.awayInjuries ?? formData.awayInjuries,
      homePlayerComposition: m.homePlayerComposition ?? formData.homePlayerComposition,
      awayPlayerComposition: m.awayPlayerComposition ?? formData.awayPlayerComposition,
    };
    updatePrediction(payload);
  };

  const edgeGap = Math.abs(result?.probabilities.home - result?.probabilities.away || 0);
  const eloGap = Math.abs(formData.homeElo - formData.awayElo);
  const form5Gap = Math.abs(formData.homeForm5 - formData.awayForm5);
  const detailStats = [
    { label: "Edge gap", value: `${edgeGap}%` },
    { label: "Elo Δ", value: `${eloGap}` },
    { label: "Form-5 Δ", value: `${form5Gap}%` },
    { label: "Home adv", value: `${formData.homeAdvantage}%` },
  ];

  return (
    <section className="py-5 match-predictor-section" id="predictor">
      <div className="container">
        <div className="glass-card p-4 match-select-card mb-4" style={{
          background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.98), rgba(255, 255, 255, 0.92))',
          border: '2px solid rgba(124, 58, 237, 0.2)'
        }}>
          <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-2">
            <div>
              <p className="text-uppercase text-muted small mb-1 fw-semibold" style={{letterSpacing: '0.1em'}}>Data pertandingan</p>
              <h4 className="mb-0 fw-bold" style={{color: 'var(--brand-indigo)', fontSize: '1.4rem'}}>Pilih match atau input manual</h4>
            </div>
            {matches.length > 0 && !isLoadingMatches && (
              <span className="badge rounded-pill px-3 py-2" style={{
                background: 'linear-gradient(135deg, #10b981, #34d399)',
                color: 'white',
                fontSize: '0.85rem',
                fontWeight: '600'
              }}>{matches.length} tersedia</span>
            )}
          </div>

          {isLoadingMatches && (
            <div className="skeleton-group mt-3">
              <div className="skeleton-bar"></div>
              <div className="skeleton-bar medium"></div>
              <div className="skeleton-bar short"></div>
            </div>
          )}

          {!isLoadingMatches && (fetchMessage || fetchError) && (
            <div className={`alert ${fetchError ? "alert-warning" : "alert-info"} match-alert small mt-3 mb-0`}>
              {fetchError || fetchMessage}
            </div>
          )}

          {!isLoadingMatches && matches.length > 0 && (
            <div className="match-select-input mt-3">
              <select
                className="form-select"
                value={selectedMatchId}
                onChange={(e) => handleSelectMatch(e.target.value)}
              >
                {matches.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.homeTeam} vs {m.awayTeam}
                  </option>
                ))}
              </select>
              <button
                className="btn btn-outline-secondary btn-sm"
                type="button"
                onClick={() => updatePrediction(formData)}
              >
                Load
              </button>
            </div>
          )}
        </div>

        <div className="glass-card p-4 mb-4" style={{
          background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.98), rgba(255, 255, 255, 0.92))',
          border: '2px solid rgba(124, 58, 237, 0.2)',
          boxShadow: '0 8px 32px rgba(124, 58, 237, 0.12)'
        }}>
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-3 mb-4">
            <div className="flex-grow-1">
              <p className="text-uppercase text-muted small mb-2 fw-semibold" style={{letterSpacing: '0.1em'}}>Prediksi Real-Time</p>
              <h3 className="mb-2 fw-bold" style={{
                color: 'var(--brand-indigo)',
                fontSize: '1.5rem',
                lineHeight: '1.3'
              }}>{headline}</h3>
              <p className="small mb-0" style={{
                color: 'var(--text-muted)',
                lineHeight: '1.6',
                fontSize: '0.95rem'
              }}>{result?.storyline}</p>
            </div>
            <span className="badge rounded-pill px-4 py-3" style={{
              background: 'linear-gradient(135deg, var(--brand-indigo), var(--brand-purple))',
              color: 'white',
              fontSize: '1rem',
              fontWeight: '700',
              boxShadow: '0 4px 12px rgba(124, 58, 237, 0.25)',
              minWidth: '120px',
              textAlign: 'center'
            }}>
              {result?.confidence}%
            </span>
          </div>

          <div className="match-meta-bar">
            {detailStats.map((stat) => (
              <div className="match-meta-pill" key={stat.label}>
                <p className="text-uppercase text-muted small mb-0">{stat.label}</p>
                <h6 className="mb-0">{stat.value}</h6>
              </div>
            ))}
          </div>
        </div>

        <div className="match-grid">
          <div className="match-grid-form">
            <MatchForm
              data={formData}
              onChange={setFormData}
              onPredict={handlePredict}
              onRandomize={handleRandomize}
            />
          </div>
          <div className="match-grid-intel">
            <div className="match-intel-stack">
              <PredictionSummary result={result} />
              <InsightList insights={result?.insights || []} confidence={result?.confidence || 0} />
              <HistoryPanel history={history} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
