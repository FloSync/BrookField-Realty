import styles from "./festive.module.css";

export function FestiveHeaderDecor() {
  return (
    <div className={styles.decorLayer} aria-hidden="true">
      <svg
        className={styles.garland}
        viewBox="0 0 1200 16"
        preserveAspectRatio="none"
      >
        <path
          d="M0 4 C 80 14, 140 14, 220 4 S 360 14, 440 4 S 580 14, 660 4 S 800 14, 880 4 S 1020 14, 1100 4 S 1180 12, 1200 6"
          fill="none"
          stroke="#b8922e"
          strokeWidth="1.5"
        />
        <path
          d="M0 6 C 80 15, 140 15, 220 6 S 360 15, 440 6 S 580 15, 660 6 S 800 15, 880 6 S 1020 15, 1100 6 S 1180 13, 1200 8"
          fill="none"
          stroke="#d4ad4a"
          strokeWidth="0.7"
          opacity="0.9"
        />
        {Array.from({ length: 16 }, (_, i) => {
          const x = 48 + i * 74;
          return <circle key={x} cx={x} cy="11" r="1.7" fill="#d4ad4a" />;
        })}
      </svg>
    </div>
  );
}
