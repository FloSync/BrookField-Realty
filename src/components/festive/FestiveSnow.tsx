import styles from "./festive.module.css";

const FLAKES = [
  { left: "4%", size: 5, delay: "0s", duration: "14s" },
  { left: "11%", size: 3, delay: "2.2s", duration: "18s" },
  { left: "18%", size: 6, delay: "1.1s", duration: "16s" },
  { left: "26%", size: 4, delay: "3.4s", duration: "19s" },
  { left: "33%", size: 5, delay: "0.6s", duration: "15s" },
  { left: "41%", size: 3, delay: "4.1s", duration: "17s" },
  { left: "48%", size: 7, delay: "1.8s", duration: "20s" },
  { left: "56%", size: 4, delay: "2.7s", duration: "14.5s" },
  { left: "63%", size: 5, delay: "0.3s", duration: "18.5s" },
  { left: "71%", size: 3, delay: "3.8s", duration: "16.5s" },
  { left: "78%", size: 6, delay: "1.4s", duration: "15.5s" },
  { left: "85%", size: 4, delay: "4.6s", duration: "19.5s" },
  { left: "92%", size: 5, delay: "2.9s", duration: "17.5s" },
  { left: "97%", size: 3, delay: "0.9s", duration: "13.5s" },
] as const;

const SPARKLES = [
  { left: "8%", top: "22%", delay: "0.2s", duration: "3.4s" },
  { left: "21%", top: "38%", delay: "1.1s", duration: "4.1s" },
  { left: "37%", top: "16%", delay: "0.6s", duration: "3.8s" },
  { left: "52%", top: "44%", delay: "1.7s", duration: "4.4s" },
  { left: "66%", top: "27%", delay: "0.9s", duration: "3.2s" },
  { left: "79%", top: "35%", delay: "1.4s", duration: "4.6s" },
  { left: "90%", top: "19%", delay: "0.4s", duration: "3.6s" },
] as const;

export function FestiveSnow() {
  return (
    <div className={styles.snowLayer} aria-hidden="true">
      {FLAKES.map((flake) => (
        <span
          key={`flake-${flake.left}`}
          className={styles.flake}
          style={{
            left: flake.left,
            width: flake.size,
            height: flake.size,
            animationDelay: flake.delay,
            animationDuration: flake.duration,
          }}
        />
      ))}
      {SPARKLES.map((sparkle) => (
        <span
          key={`sparkle-${sparkle.left}`}
          className={styles.sparkle}
          style={{
            left: sparkle.left,
            top: sparkle.top,
            animationDelay: sparkle.delay,
            animationDuration: sparkle.duration,
          }}
        />
      ))}
    </div>
  );
}
