import { onePiece } from './onePiece.js';
import { heroAcademia } from './heroAcademia.js';
import { otherSeries } from './otherSeries.js';
import { additionalFigures } from './additionalFigures.js';

export { series } from './series.js';
export { sets } from './sets.js';
export { stock } from './stock.js';

// Keep the original catalogue order for previous and next navigation.
export const figures = [
  ...onePiece,
  ...heroAcademia,
  ...otherSeries,
  ...additionalFigures,
];
