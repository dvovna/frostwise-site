import { readFileSync } from 'node:fs';

const { order } = JSON.parse(readFileSync(new URL('data/problems.json', import.meta.url), 'utf8'));

/** The problems with a page in each language: only sources of Belarus and Russia tell of the mole cricket. */
export const SHOWN = { ru: order, en: order.filter((id) => id !== 'mole-cricket') };
