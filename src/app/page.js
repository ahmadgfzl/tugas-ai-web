import HeroSection from "@/components/HeroSection";
import MatchPredictor from "@/components/MatchPredictor";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      <HeroSection />
      <MatchPredictor />
    </main>
  );
}
