import Link from "next/link";
import VideoBackground from "../common/VideoBackground";
import styles from "./HeroSection.module.scss";

export default function HeroSection() {
  return (
    <>
      <section className={styles.hero}>
        <VideoBackground videoUrl="/1.mp4" overlayOpacity={0.08} />
        {/* Exact KarrasAgro left-to-right gradient shadow — keeps video vivid & clear */}
        <div className={styles.heroOverlay} />

        <div className={`container ${styles.heroContainer}`}>
          <div className={styles.content}>
            <h4 className={styles.eyebrow}>
              ISO 9001:2015 &mdash; Empowering Farmers With Science
            </h4>

            <h1 className={styles.title}>
              Growing Smarter{" "}
              <strong className={styles.highlightWord}>Agriculture</strong>
              <br className={styles.breakDesktop} /> for a Sustainable Tomorrow
            </h1>

            <p className={styles.subtitle}>
              Empowering Indian farmers and agribusinesses with ISO-certified crop protection solutions,
              high-efficacy formulations, and dedicated field support to boost productivity and secure future harvests.
            </p>

            <div className={styles.buttonGroup}>
              <Link href="/products" className={styles.limeBtn}>
                Explore Products
              </Link>
              <Link href="/distributorship/apply" className={styles.ghostBtn}>
                Apply for Distributorship
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Exact KarrasAgro Fun-Factor Area */}
      <section className={styles.statsSection}>
        <div className={styles.shapeLeft} aria-hidden="true" />
        <div className="container">
          <div className={styles.statsInner}>
            <div className={styles.shapeRight} aria-hidden="true" />
            <div className={styles.statsHeadingCol}>
              <span className={styles.statsSubTitle}>Achievements</span>
              <h2 className={styles.statsTitle}>
                Delivering value <br /> across India
              </h2>
            </div>
            <div className={styles.statsGrid}>
              <div className={styles.statCard}>
                <div className={styles.statNumber}>50+</div>
                <div className={styles.statLabel}>Agrochemical Formulations</div>
              </div>
              <div className={styles.statCard}>
                <div className={styles.statNumber}>15+</div>
                <div className={styles.statLabel}>Major Agricultural States</div>
              </div>
              <div className={styles.statCard}>
                <div className={styles.statNumber}>10K+</div>
                <div className={styles.statLabel}>Farmers &amp; Agribusinesses</div>
              </div>
              <div className={styles.statCard}>
                <div className={styles.statNumber}>ISO</div>
                <div className={styles.statLabel}>9001:2015 Certified Quality</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
