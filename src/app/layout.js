import { Geist, Geist_Mono } from "next/font/google";
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "AI Persentase Bola",
  description:
    "Prediksi presentase kemenangan sepak bola dengan dukungan AI dan data match context.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} app-body`}>
        <header className="site-nav">
          <div className="container d-flex align-items-center justify-content-between gap-3">
            <a href="#beranda" className="brand-logo">AI Bola</a>
            <nav className="nav-links d-flex align-items-center gap-3">
              <a href="#beranda" className="nav-link">Beranda</a>
              <a href="#predictor" className="nav-link">Prediksi</a>
              <a href="https://nextjs.org" target="_blank" rel="noopener noreferrer" className="nav-link">Docs</a>
            </nav>
          </div>
        </header>
        {children}
        <footer className="site-footer mt-auto">
          <div className="container">
            <div className="footer-grid">
              <div className="footer-brand">
                <h5 className="text-black mb-2">AI Bola Insight</h5>
                <p className="text-black-50 small mb-3">Prediksi probabilitas kemenangan yang terus diperbarui untuk pengalaman analisa pertandingan lebih dalam.</p>
                <a href="#predictor" className="btn btn-sm btn-primary rounded-pill px-3">Mulai Prediksi</a>
              </div>
              <div className="footer-links">
                <p className="text-uppercase text-muted small mb-2">Navigasi</p>
                <ul className="list-unstyled footer-list">
                  <li><a href="#beranda">Beranda</a></li>
                  <li><a href="#predictor">Prediksi</a></li>
                  <li><a href="https://nextjs.org/learn" target="_blank" rel="noopener noreferrer">Belajar Next.js</a></li>
                </ul>
              </div>
              <div className="footer-status">
                <p className="text-uppercase text-muted small mb-2">Status Model</p>
                <div className="d-flex flex-column gap-1">
                  <span className="badge bg-success-subtle text-success-emphasis rounded-pill model-pill">Stable</span>
                  <span className="badge bg-info-subtle text-info-emphasis rounded-pill model-pill">Real-time feed</span>
                </div>
              </div>
            </div>
            <div className="footer-bottom text-center mt-4 pt-3">
              <p className="small text-white-50 mb-0">&copy; {new Date().getFullYear()} AI Bola. Dibangun dengan Next.js.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
