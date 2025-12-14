export default function PredictionSummary({ result }) {
  if (!result) return null;

  const { homeTeam, awayTeam, probabilities } = result;
  const breakdown = [
    { label: `${homeTeam} menang`, value: probabilities.home, accent: "progress-home" },
    { label: "Seri", value: probabilities.draw, accent: "progress-draw" },
    { label: `${awayTeam} menang`, value: probabilities.away, accent: "progress-away" },
  ];

  return (
    <div className="glass-card p-4 prediction-summary-card">
      <p className="text-uppercase text-muted small mb-2 fw-semibold" style={{letterSpacing: '0.1em'}}>Persentase Kemenangan</p>
      <h4 className="mb-4 fw-bold" style={{fontSize: '1.35rem', color: 'var(--brand-indigo)'}}>Key Metrics & Top Outcome</h4>

      {breakdown.map((item) => (
        <div className="mb-4" key={item.label}>
          <div className="d-flex justify-content-between align-items-center mb-2">
            <span className="fw-semibold" style={{fontSize: '0.95rem', color: 'var(--text-dark)'}}>{item.label}</span>
            <strong className="fs-5 fw-bold" style={{color: 'var(--brand-indigo)'}}>{item.value}%</strong>
          </div>
          <progress className={`prediction-progress-bar ${item.accent}`} value={item.value} max="100" />
        </div>
      ))}

      <div className="d-flex justify-content-between mt-4 p-3 rounded-4" style={{
        background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.08), rgba(251, 146, 60, 0.08))',
        border: '2px solid rgba(124, 58, 237, 0.15)'
      }}>
        <div>
          <p className="text-uppercase text-muted small mb-1 fw-semibold" style={{letterSpacing: '0.08em'}}>Confidence</p>
          <h5 className="mb-0 fw-bold" style={{color: 'var(--brand-indigo)', fontSize: '1.5rem'}}>{result.confidence}%</h5>
        </div>
        <div>
          <p className="text-uppercase text-muted small mb-1 fw-semibold" style={{letterSpacing: '0.08em'}}>Top Faktor</p>
          <h6 className="mb-0 fw-bold" style={{color: 'var(--brand-coral)', fontSize: '1.1rem'}}>{result.keyFactor}</h6>
        </div>
      </div>
    </div>
  );
}
