export default function HistoryPanel({ history = [] }) {
  return (
    <div className="glass-card p-4 match-history-card">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <p className="text-uppercase text-muted small mb-1 fw-semibold" style={{letterSpacing: '0.1em'}}>Riwayat Cek</p>
          <h6 className="mb-0 fw-bold" style={{fontSize: '1.15rem', color: 'var(--brand-indigo)'}}>Prediksi terbaru</h6>
        </div>
        <span className="badge rounded-pill px-3 py-2" style={{
          background: 'linear-gradient(135deg, var(--brand-coral), var(--brand-pink))',
          color: 'white',
          fontSize: '0.85rem',
          fontWeight: '600'
        }}>{history.length} / 5</span>
      </div>

      {history.length === 0 ? (
        <div className="text-center py-4" style={{
          background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.05), rgba(251, 146, 60, 0.05))',
          borderRadius: '1rem',
          border: '2px dashed rgba(124, 58, 237, 0.2)'
        }}>
          <p className="mb-0" style={{color: 'var(--text-muted)', fontSize: '0.95rem'}}>
            Belum ada riwayat. Jalankan simulasi untuk melihat tren.
          </p>
        </div>
      ) : (
        <ul className="list-group list-group-flush">
          {history.map((item, idx) => (
            <li className="list-group-item match-history-item py-3" key={item.id}>
              <div className="d-flex justify-content-between align-items-center gap-3">
                <div className="flex-grow-1">
                  <div className="d-flex align-items-center gap-2 mb-1">
                    <span style={{
                      width: '6px',
                      height: '6px',
                      borderRadius: '50%',
                      background: idx === 0 ? 'var(--brand-indigo)' : 'var(--text-muted)',
                      display: 'inline-block'
                    }}></span>
                    <p className="mb-0 fw-bold" style={{color: 'var(--text-dark)', fontSize: '1rem'}}>{item.winner}</p>
                  </div>
                  <small style={{color: 'var(--text-muted)', fontSize: '0.875rem'}}>{item.headline}</small>
                </div>
                <span className="badge rounded-pill px-3 py-2" style={{
                  background: idx === 0 
                    ? 'linear-gradient(135deg, var(--brand-indigo), var(--brand-purple))'
                    : 'linear-gradient(135deg, rgba(124, 58, 237, 0.2), rgba(168, 85, 247, 0.2))',
                  color: idx === 0 ? 'white' : 'var(--brand-indigo)',
                  fontSize: '0.85rem',
                  fontWeight: '700'
                }}>{item.confidence}%</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
