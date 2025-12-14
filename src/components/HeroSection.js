const quickStats = [
  {
    value: "32K",
    label: "Simulasi pertandingan",
    detail: "+12% dibanding bulan lalu",
  },
  {
    value: "91%",
    label: "Akurasi historis",
    detail: "Validasi dari 1.200 laga Eropa",
  },
  {
    value: "< 3s",
    label: "Waktu inferensi",
    detail: "Prediksi real-time",
  },
];

const timeline = [
  { label: "Kick-off", value: "20:00 WIB", state: "Selesai" },
  { label: "HT Update", value: "+4% Garuda", state: "Live" },
  { label: "FT Projection", value: "+2 gol", state: "Prediksi" },
];

const partnerBadges = ["Opta Live", "Liga 1 ID", "Stats Perform", "Super Soccer"];

export default function HeroSection() {
  const featureMatch = {
    homeTeam: "Garuda FC",
    awayTeam: "Samudra United",
    homeProb: 68,
    drawProb: 21,
    awayProb: 11,
  };

  return (
    <section className="hero-section" id="beranda">
      <div className="container hero-container py-5 py-lg-5">
        <div className="hero-grid">
          <div className="hero-primary">
            <span className="soft-badge">AI Bola Insight</span>
            <h1 className="hero-title mt-4">
              Prediksi persentase kemenangan sepak bola dengan sentuhan <span>AI</span>
            </h1>
            <p className="hero-subtitle mt-3">
              Sistem kami memadukan xG, tempo pressing, kondisi cuaca, hingga mood stadion
              untuk memunculkan probabilitas kemenangan yang terus diperbarui secara real-time.
            </p>
            <div className="hero-cta mt-4">
              <a href="#predictor" className="btn btn-primary hero-btn">
                Coba prediksi
              </a>
              
            </div>
            <div className="hero-chip-list mt-4">
              <span className="chip">Model expected goals</span>
              <span className="chip">Form & injuries</span>
              <span className="chip">Cuaca & venue</span>
            </div>
            <div className="hero-metrics mt-4">
              {quickStats.map((stat) => (
                <article className="hero-metric" key={stat.label}>
                  <p className="metric-label">{stat.label}</p>
                  <h3>{stat.value}</h3>
                  <p className="metric-detail">{stat.detail}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="hero-widget glass-card p-4">
            <div className="hero-widget-header">
              <div>
                <p className="text-uppercase text-muted small mb-1">Simulasi unggulan</p>
                <h4 className="text-black mb-0">
                  {featureMatch.homeTeam} vs {featureMatch.awayTeam}
                </h4>
              </div>
              <span className="badge text-bg-primary">Live</span>
            </div>
            <div className="hero-scoreboard mt-3">
              {[featureMatch.homeTeam, "Seri", featureMatch.awayTeam].map((label, index) => {
                const value = [featureMatch.homeProb, featureMatch.drawProb, featureMatch.awayProb][index];
                const accent = ["progress-home", "progress-draw", "progress-away"][index];
                return (
                  <div className="hero-score-row" key={label}>
                    <div>
                      <p className="hero-score-label">{label}</p>
                    </div>
                    <strong>{value}%</strong>
                    <progress className={`hero-score-progress ${accent}`} value={value} max="100" />
                  </div>
                );
              })}
            </div>
            <div className="hero-timeline mt-4">
              {timeline.map((event) => (
                <div className="hero-timeline-item" key={event.label}>
                  <p className="small text-muted mb-1">{event.label}</p>
                  <p className="text-black mb-0">{event.value}</p>
                  <span>{event.state}</span>
                </div>
              ))}
            </div>
            <p className="text-black-50 small mt-3 mb-0">
              Model akan memperbarui angka setiap 5 menit pertandingan berjalan berdasarkan feed data Opta Live.
            </p>
          </div>
        </div>

        <div className="hero-partners mt-5">
          <p className="text-uppercase text-muted small mb-2">Dipercaya analis data liga</p>
          <div className="hero-partner-list">
            {partnerBadges.map((partner) => (
              <span className="partner-pill" key={partner}>
                {partner}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
