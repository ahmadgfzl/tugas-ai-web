export default function InsightList({ insights = [], confidence }) {
  if (!insights.length) {
    return null;
  }

  return (
    <div className="glass-card p-4 match-insight-card">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <p className="text-uppercase text-muted small mb-1 fw-semibold" style={{letterSpacing: '0.1em'}}>Faktor AI</p>
          <h5 className="mb-0 fw-bold" style={{fontSize: '1.25rem', color: 'var(--brand-indigo)'}}>Narasi pertandingan</h5>
        </div>
        <span className="badge rounded-pill px-3 py-2" style={{
          background: 'linear-gradient(135deg, var(--brand-indigo), var(--brand-purple))',
          color: 'white',
          fontSize: '0.85rem',
          fontWeight: '600'
        }}>Confidence {confidence}%</span>
      </div>
      <ul className="list-group list-group-flush">
        {insights.map((insight, index) => (
          <li className="list-group-item match-insight-item py-3" key={insight + index}>
            <div className="d-flex align-items-start gap-2">
              <span style={{
                minWidth: '24px',
                height: '24px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, var(--brand-indigo), var(--brand-purple))',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '0.75rem',
                fontWeight: '700'
              }}>{index + 1}</span>
              <span style={{
                color: 'var(--text-dark)',
                lineHeight: '1.6',
                fontSize: '0.95rem'
              }}>{insight}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
