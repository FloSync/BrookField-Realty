import { FESTIVE_GREETING } from "./festive-season";
import styles from "./festive.module.css";

export function FestiveBanner() {
  return (
    <aside className={styles.banner} aria-label="Festive greeting">
      <div className={styles.bannerGlow} />
      <div className={styles.bannerInner}>
        <p className={styles.bannerEyebrow}>Season&apos;s greetings</p>
        <p className={styles.bannerTitle}>{FESTIVE_GREETING.title}</p>
        <p className={styles.bannerBody}>{FESTIVE_GREETING.body}</p>
        <p className={styles.bannerSignOff}>{FESTIVE_GREETING.signOff}</p>
      </div>
    </aside>
  );
}
