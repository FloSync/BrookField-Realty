"use client";

import {
  useCallback,
  useEffect,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { FestiveBanner } from "./FestiveBanner";
import { FestiveHeaderDecor } from "./FestiveHeaderDecor";
import { FestiveSnow } from "./FestiveSnow";
import { FestiveWelcomePopup } from "./FestiveWelcomePopup";
import {
  FESTIVE_EXPIRES_AT_MS,
  FESTIVE_SESSION_KEY,
  isFestiveSeasonActive,
} from "./festive-season";

function subscribeToSession() {
  return () => {};
}

function getPopupAllowedSnapshot() {
  try {
    return sessionStorage.getItem(FESTIVE_SESSION_KEY) !== "dismissed";
  } catch {
    return true;
  }
}

function getPopupAllowedServerSnapshot() {
  return false;
}

export function FestiveSeason({ children }: { children: ReactNode }) {
  const [active, setActive] = useState(isFestiveSeasonActive);
  const [dismissed, setDismissed] = useState(false);
  const popupAllowed = useSyncExternalStore(
    subscribeToSession,
    getPopupAllowedSnapshot,
    getPopupAllowedServerSnapshot
  );

  useEffect(() => {
    const remaining = FESTIVE_EXPIRES_AT_MS - Date.now();
    const timeoutId = window.setTimeout(
      () => setActive(false),
      remaining > 0 ? remaining : 0
    );
    return () => window.clearTimeout(timeoutId);
  }, []);

  const dismissPopup = useCallback(() => {
    try {
      sessionStorage.setItem(FESTIVE_SESSION_KEY, "dismissed");
    } catch {
      // Ignore private-mode storage failures; the popup still closes.
    }
    setDismissed(true);
  }, []);

  if (!active) return <>{children}</>;

  const showPopup = popupAllowed && !dismissed;

  return (
    <>
      <FestiveHeaderDecor />
      {children}
      <FestiveBanner />
      <FestiveSnow />
      {showPopup ? <FestiveWelcomePopup onDismiss={dismissPopup} /> : null}
    </>
  );
}
