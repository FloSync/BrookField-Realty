/** Midnight 7 January 2027, Africa/Lagos (WAT, UTC+1). */
export const FESTIVE_EXPIRES_AT_MS = Date.parse("2027-01-07T00:00:00+01:00");

export const FESTIVE_SESSION_KEY = "brookfield-festive-welcome-2027";

export const FESTIVE_GREETING = {
  title: "Merry Christmas & A Prosperous New Year 2027!",
  body: "May the New Year bring you joy, prosperity and new opportunities to build your dreams.",
  signOff: "With love from Brookfield Realty & Investment Ltd.",
} as const;

export function isFestiveSeasonActive(now = Date.now()): boolean {
  return now < FESTIVE_EXPIRES_AT_MS;
}
