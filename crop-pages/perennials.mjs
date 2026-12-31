// What the pages of the perennials say in their own words, a file for each crop in perennials/, from the guides its
// comments name (their texts are in crops-sources/ of the app repository). The app counts planting from the last
// spring frost alone; of a plant sold with bare roots the guides say more, and in Belarus and Russia often autumn.
//
// In each language:
// - lead: when to plant, in one to three sentences; also the page's description, at most 155 characters;
// - packet: the same in a few words, for the packet on the page of all crops;
// - planting: [what, when], with the days from the last spring frost it lasts from and to where a guide counts so;
// - harvest: the name of the harvest's line, `usual` and, of a crop with kinds, each by its id in the app;
// - facts: [name, value], in place of the app's fact of that name or besides them;
// - plant: [heading, words], how to plant, in the order of the work;
// - watering: when water matters most and how much; null where no guide says;
// - care: [heading, words], what else the year asks: food, mulch, winter, birds; may be missing;
// - pruning: about; from, the publisher followed, its source in the app and its name as the sentence needs it; kinds,
//   each with its name and its tell (null where there is one), and its year: the ids of the app's guides, shown with
//   pictures, and [heading, [words, ...]] for a work without them; steps, by the app's ids, said in place of its words (the whole step); when, a guide's
//   own heading in place of its time in the app; heading, where the work is
//   no pruning;
// - sources: the ids of the guides behind these words, which the page lists.
import aronia from './perennials/aronia.mjs';
import blackberry from './perennials/blackberry.mjs';
import blackcurrant from './perennials/blackcurrant.mjs';
import blueberry from './perennials/blueberry.mjs';
import gooseberry from './perennials/gooseberry.mjs';
import grape from './perennials/grape.mjs';
import haskap from './perennials/haskap.mjs';
import raspberry from './perennials/raspberry.mjs';
import redCurrant from './perennials/red-currant.mjs';
import seaBuckthorn from './perennials/sea-buckthorn.mjs';
import strawberry from './perennials/strawberry.mjs';

export const PERENNIALS = {
  aronia,
  blackberry,
  blackcurrant,
  blueberry,
  gooseberry,
  grape,
  haskap,
  raspberry,
  'red-currant': redCurrant,
  'sea-buckthorn': seaBuckthorn,
  strawberry,
};
