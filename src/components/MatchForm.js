const groupConfig = [
  {
    title: "Identitas Tim",
    fields: [
      { name: "homeTeam", label: "Tim Tuan Rumah", type: "text", placeholder: "Contoh: Garuda FC" },
      { name: "awayTeam", label: "Tim Tamu", type: "text", placeholder: "Contoh: Samudra United" },
    ],
  },
  {
    title: "Fitur Paling Berpengaruh",
    subtitle: "Rating Elo, Form-5, Home Advantage, Rerata Gol",
    fields: [
      { name: "homeElo", label: "Rating Elo Tuan Rumah", type: "number", min: 1000, max: 2500, help: "Rating kekuatan historis (1000-2500)" },
      { name: "awayElo", label: "Rating Elo Tim Tamu", type: "number", min: 1000, max: 2500, help: "Rating kekuatan historis (1000-2500)" },
      { name: "homeForm5", label: "Form-5 Tuan Rumah (%)", type: "number", min: 0, max: 100, help: "% kemenangan 5 match terakhir" },
      { name: "awayForm5", label: "Form-5 Tim Tamu (%)", type: "number", min: 0, max: 100, help: "% kemenangan 5 match terakhir" },
      { name: "homeAdvantage", label: "Keunggulan Kandang (%)", type: "number", min: 0, max: 100, help: "Dukungan & familiaritas stadion" },
      { name: "homeAvgGoals", label: "Rerata Gol Tuan Rumah", type: "number", min: 0, max: 5, step: "0.1", help: "Gol per pertandingan" },
      { name: "awayAvgGoals", label: "Rerata Gol Tim Tamu", type: "number", min: 0, max: 5, step: "0.1", help: "Gol per pertandingan" },
    ],
  },
  {
    title: "Kekuatan Serangan & Pertahanan",
    subtitle: "Metrik performa tim",
    fields: [
      { name: "homeAttack", label: "Serangan Tuan Rumah", type: "number", min: 40, max: 100 },
      { name: "awayAttack", label: "Serangan Tim Tamu", type: "number", min: 40, max: 100 },
      { name: "homeDefense", label: "Pertahanan Tuan Rumah", type: "number", min: 40, max: 100 },
      { name: "awayDefense", label: "Pertahanan Tim Tamu", type: "number", min: 40, max: 100 },
      { name: "homeMomentum", label: "Momentum Tuan Rumah", type: "number", min: 40, max: 100 },
      { name: "awayMomentum", label: "Momentum Tim Tamu", type: "number", min: 40, max: 100 },
    ],
  },
  {
    title: "Fitur Kontekstual",
    subtitle: "Cuaca, cedera, komposisi (pengaruh lebih rendah)",
    fields: [
      { name: "venueEnergy", label: "Energi Dukungan Stadion", type: "number", min: 0, max: 100 },
      { name: "weatherImpact", label: "Gangguan Cuaca", type: "number", min: 0, max: 50 },
      { name: "homeInjuries", label: "Cedera Tuan Rumah", type: "number", min: 0, max: 6, help: "Jumlah pemain kunci cedera" },
      { name: "awayInjuries", label: "Cedera Tim Tamu", type: "number", min: 0, max: 6, help: "Jumlah pemain kunci cedera" },
      { name: "homePlayerComposition", label: "Pemain Inti Tuan Rumah", type: "number", min: 7, max: 11, help: "Jumlah starter tersedia" },
      { name: "awayPlayerComposition", label: "Pemain Inti Tim Tamu", type: "number", min: 7, max: 11, help: "Jumlah starter tersedia" },
    ],
  },
];

export default function MatchForm({ data, onChange, onPredict, onRandomize }) {
  const handleInput = (event) => {
    const { name, value, type } = event.target;
    const parsedValue = type === "number" ? Number(value) : value;
    onChange({ ...data, [name]: parsedValue });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onPredict();
  };

  return (
    <form className="glass-card p-4 match-form-card" onSubmit={handleSubmit}>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <p className="text-uppercase text-muted small mb-1 fw-semibold" style={{letterSpacing: '0.1em'}}>Setup Pertandingan</p>
          <h3 className="mb-1 fw-bold" style={{color: 'var(--brand-indigo)', fontSize: '1.5rem'}}>Masukkan data match</h3>
          <p className="small text-muted mt-1 mb-0" style={{fontSize: '0.875rem', lineHeight: '1.5'}}>Dataset: 10+ fitur berdasarkan analisis feature importance</p>
        </div>
        <span className="badge rounded-pill px-3 py-2" style={{
          background: 'linear-gradient(135deg, var(--brand-indigo), var(--brand-purple))',
          color: 'white',
          fontSize: '0.8rem',
          fontWeight: '700',
          letterSpacing: '0.05em'
        }}>XGBoost Model</span>
      </div>

      {groupConfig.map((group) => (
        <fieldset className="mb-4" key={group.title}>
          <legend className="text-muted fs-6 mb-1">{group.title}</legend>
          {group.subtitle && <p className="small text-muted mb-3 fst-italic">{group.subtitle}</p>}
          <div className="row g-3">
            {group.fields.map((field) => (
              <div className="col-sm-6 match-form-field" key={field.name}>
                <label htmlFor={field.name} className="form-label small">
                  {field.label}
                  {field.help && <span className="text-muted ms-1">({field.help})</span>}
                </label>
                <input
                  id={field.name}
                  name={field.name}
                  type={field.type}
                  min={field.min}
                  max={field.max}
                  step={field.step}
                  placeholder={field.placeholder}
                  value={data[field.name]}
                  onChange={handleInput}
                  className="form-control"
                  required={field.type === "text"}
                />
              </div>
            ))}
          </div>
        </fieldset>
      ))}

      <div className="d-flex flex-column flex-md-row gap-3 mt-4">
        <button type="submit" className="btn flex-grow-1" style={{
          background: 'linear-gradient(135deg, var(--brand-indigo), var(--brand-purple))',
          border: 'none',
          color: 'white',
          padding: '0.85rem 2rem',
          fontSize: '1rem',
          fontWeight: '600',
          borderRadius: '999px',
          boxShadow: '0 4px 16px rgba(124, 58, 237, 0.25)',
          transition: 'all 0.3s ease'
        }} onMouseOver={(e) => {
          e.currentTarget.style.transform = 'translateY(-2px)';
          e.currentTarget.style.boxShadow = '0 8px 24px rgba(124, 58, 237, 0.35)';
        }} onMouseOut={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 4px 16px rgba(124, 58, 237, 0.25)';
        }}>
          🎯 Hitung Prediksi
        </button>
        <button type="button" className="btn" onClick={onRandomize} style={{
          background: 'transparent',
          border: '2px solid rgba(124, 58, 237, 0.3)',
          color: 'var(--brand-indigo)',
          padding: '0.85rem 2rem',
          fontSize: '1rem',
          fontWeight: '600',
          borderRadius: '999px',
          transition: 'all 0.3s ease'
        }} onMouseOver={(e) => {
          e.currentTarget.style.background = 'rgba(124, 58, 237, 0.1)';
          e.currentTarget.style.borderColor = 'var(--brand-indigo)';
        }} onMouseOut={(e) => {
          e.currentTarget.style.background = 'transparent';
          e.currentTarget.style.borderColor = 'rgba(124, 58, 237, 0.3)';
        }}>
          🎲 Random data
        </button>
      </div>
    </form>
  );
}
