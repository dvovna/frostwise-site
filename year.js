// The arithmetic of the garden's year for home.js: which week's picture stands at a place in the
// year, which month it is there, and how much of each season. A place is 0 to 1 from the first of
// January of the north.

// A picture a week: week 0 begins on December 28, and the year closes on it again.
export const WEEKS = 51;

// Where each week's picture stands in the year, and the first one again at its end.
export const at = Array.from({ length: WEEKS }, (_, week) => Math.max(0, (week * 7 - 0.5) / 365));
at.push(1);

// South of the equator the same garden is half a year ahead: its January is midsummer.
export function isSouth(timeZone) {
  return /^(Australia|Antarctica)\/|^Pacific\/(Auckland|Chatham)$/.test(timeZone ?? '');
}

// The end of July, where the page stands as it comes and the year waits when less motion is asked for.
export const JULY = 0.57;

// The place of a day in the garden's year; the month counts from 0, as a Date gives it.
export function placeOf(month, day, south) {
  return ((month + (day - 1) / 31) / 12 + (south ? 0.5 : 0)) % 1;
}

// The week whose picture is at a place or the last before it: the place lies between it and the next.
export function weekAt(place) {
  let week = 0;
  while (week < WEEKS - 1 && at[week + 1] <= place) week += 1;
  return week;
}

// How far a place is from its week's picture towards the next, 0 to 1.
export function mixAt(place) {
  const week = weekAt(place);
  return Math.min(1, Math.max(0, (place - at[week]) / (at[week + 1] - at[week])));
}

// The month of the garden at a place, 0 for the January of the north.
export function monthAt(place) {
  return Math.min(11, Math.floor(place * 12));
}

// The month the calendar of the visitor shows for it.
export function monthNamed(month, south) {
  return south ? (month + 6) % 12 : month;
}

// How much of a place is winter, spring, summer and autumn; the four add up to one.
export function seasons(place) {
  const weights = [0.5, 3.8, 6.6, 9.4].map(
    (middle) => Math.max(0, Math.cos(((place * 12 - middle) / 12) * 2 * Math.PI)) ** 1.6,
  );
  const sum = weights.reduce((a, b) => a + b, 0);
  return weights.map((weight) => weight / sum);
}
