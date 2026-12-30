"use client";

import { useEffect, useId, useRef } from "react";
import { X } from "lucide-react";
import { FESTIVE_GREETING } from "./festive-season";
import styles from "./festive.module.css";

interface FestiveWelcomePopupProps {
  onDismiss: () => void;
}

function PineCorner({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" aria-hidden="true">
      <path
        d="M8 112 C 22 78, 18 52, 36 28 C 30 48, 42 58, 38 78 C 52 58, 58 40, 78 18 C 70 42, 86 52, 78 74 C 96 58, 104 46, 114 34"
        fill="none"
        stroke="#1f6b45"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M18 96 C 28 78, 26 64, 40 50 M34 86 C 46 70, 48 58, 62 42 M52 92 C 64 74, 70 62, 86 48"
        fill="none"
        stroke="#2f8a58"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M28 70 C 22 62, 18 66, 16 74 C 24 72, 30 76, 28 70 Z M46 54 C 40 46, 36 50, 34 58 C 42 56, 48 60, 46 54 Z M68 40 C 62 32, 58 36, 56 44 C 64 42, 70 46, 68 40 Z"
        fill="#247a4d"
      />
      <path
        d="M22 88 C 34 84, 40 92, 34 100 C 28 94, 20 96, 22 88 Z"
        fill="#b4232c"
      />
      <path
        d="M30 92 C 38 98, 46 94, 50 102 C 40 100, 34 104, 30 92 Z"
        fill="#d13a42"
      />
      <circle cx="48" cy="78" r="5.2" fill="#d4ad4a" stroke="#f3d98a" strokeWidth="1" />
      <circle cx="48" cy="78" r="1.6" fill="#fff6d8" />
      <circle cx="70" cy="62" r="4.2" fill="#b8922e" stroke="#f3d98a" strokeWidth="0.9" />
    </svg>
  );
}

const POPUP_SNOW = [
  { left: "12%", delay: "0s", duration: "7.5s", size: 4 },
  { left: "28%", delay: "1.4s", duration: "8.4s", size: 3 },
  { left: "46%", delay: "0.6s", duration: "7.8s", size: 5 },
  { left: "63%", delay: "2.1s", duration: "9s", size: 3 },
  { left: "78%", delay: "1.1s", duration: "8.1s", size: 4 },
  { left: "90%", delay: "2.6s", duration: "7.2s", size: 3 },
] as const;

const POPUP_STARS = [
  { left: "18%", top: "22%", delay: "0.2s" },
  { left: "74%", top: "18%", delay: "0.8s" },
  { left: "84%", top: "42%", delay: "1.3s" },
  { left: "14%", top: "48%", delay: "1.7s" },
] as const;

export function FestiveWelcomePopup({ onDismiss }: FestiveWelcomePopupProps) {
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onDismiss();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onDismiss]);

  return (
    <div
      className={styles.overlay}
      role="presentation"
      onClick={onDismiss}
    >
      <div
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(event) => event.stopPropagation()}
      >
        <div className={styles.dialogSky} aria-hidden="true">
          <span className={`${styles.firework} ${styles.fireworkOne}`} />
          <span className={`${styles.firework} ${styles.fireworkTwo}`} />
          <span className={`${styles.firework} ${styles.fireworkThree}`} />
          {POPUP_STARS.map((star) => (
            <span
              key={`${star.left}-${star.top}`}
              className={styles.dialogStar}
              style={{ left: star.left, top: star.top, animationDelay: star.delay }}
            />
          ))}
          {POPUP_SNOW.map((flake) => (
            <span
              key={flake.left}
              className={styles.dialogFlake}
              style={{
                left: flake.left,
                width: flake.size,
                height: flake.size,
                animationDelay: flake.delay,
                animationDuration: flake.duration,
              }}
            />
          ))}
        </div>

        <PineCorner className={`${styles.pine} ${styles.pineTL}`} />
        <PineCorner className={`${styles.pine} ${styles.pineTR}`} />
        <PineCorner className={`${styles.pine} ${styles.pineBL}`} />
        <PineCorner className={`${styles.pine} ${styles.pineBR}`} />

        <button
          ref={closeRef}
          type="button"
          className={styles.close}
          aria-label="Close festive welcome"
          onClick={onDismiss}
        >
          <X size={18} />
        </button>

        <div className={styles.dialogContent}>
          <p className={styles.dialogEyebrow}>Brookfield Realty</p>
          <h2 id={titleId} className={styles.dialogTitle}>
            <span className="sr-only">{FESTIVE_GREETING.title}</span>
            <span aria-hidden="true">
              <span className={styles.dialogMerry}>Merry Christmas</span>
              <span className={styles.dialogTitleRest}>
                {" "}
                & A Prosperous New Year{" "}
              </span>
              <span className={styles.dialogYear}>2027!</span>
            </span>
          </h2>
          <p className={styles.dialogBody}>{FESTIVE_GREETING.body}</p>
          <p className={styles.dialogSignOff}>{FESTIVE_GREETING.signOff}</p>
          <div className={styles.dialogAction}>
            <button type="button" className={styles.dialogButton} onClick={onDismiss}>
              Continue to the site
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
