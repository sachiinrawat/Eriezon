import VideoBackground from "./VideoBackground";
import styles from "./PageHero.module.scss";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  videoUrl: string;
}

export default function PageHero({ title, subtitle, videoUrl }: PageHeroProps) {
  return (
    <section className={styles.pageHero}>
      <VideoBackground videoUrl={videoUrl} />
      <div className={`container ${styles.content}`}>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {/* Organic wave/brush divider matching KarrasAgro transition */}
      <div className={styles.waveDivider} aria-hidden="true">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,28 C240,68 480,0 720,26 C960,52 1200,4 1440,34 L1440,60 L0,60 Z" fill="#ffffff" />
        </svg>
      </div>
    </section>
  );
}
