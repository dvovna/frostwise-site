// The gardens on the cover's phone: that of the store pictures, laid out in three ways that show what the
// app can hold. Each keeps the greenhouse and the bushes the tasks under it name, and the bed that waits for
// its garlic. Lengths are in metres and `unit` stretches them, since the English garden is in feet.
type Any = any;

const YEAR = 2023;

export function gardens(season: Any, unit: number) {
  const u = (metres: number) => metres * unit;
  const at = (x: number, y: number) => ({ x: u(x), y: u(y) });
  const [tomatoes, greens, roots, greenhouse, beans, strawberries] = season.objects.filter((o: Any) => 'cells' in o);
  const bushes = season.objects.filter((o: Any) => o.kind === 'bush');
  const [tree] = season.objects.filter((o: Any) => o.kind === 'tree');
  const put = (object: Any, x: number, y: number) => ({ ...object, origin: at(x, y) });
  const stand = (object: Any, x: number, y: number) => ({ ...object, center: at(x, y) });
  const path = (x: number, y: number, width: number, height: number) =>
    ({ kind: 'path', id: `path-${x}-${y}`, name: null, origin: at(x, y), width: u(width), height: u(height) });
  const house = (x: number, y: number) =>
    ({ kind: 'building', id: 'house', name: null, origin: at(x, y), width: u(3), height: u(2.2) });
  const grown = (kind: 'bush' | 'tree', cropId: string, x: number, y: number, radius: number) =>
    ({ kind, id: `${cropId}-${x}-${y}`, center: at(x, y), radius: u(radius), cropId, varietyId: null, plantedYear: YEAR - 4 });
  const pot = (cropId: string, x: number, y: number) =>
    ({ kind: 'container', id: `pot-${x}-${y}`, name: null, center: at(x, y), radius: u(0.22), plantings: [{ id: `in-${x}-${y}`, cropId, varietyId: null, plantedYear: null, count: 1 }] });
  /** A bed of `cols` by `rows` cells; each crop takes `lines` of them with a plant every `step` cells. */
  const bed = (id: string, x: number, y: number, cols: number, rows: number, crops: [string, number, number][]) => {
    let row = 0;
    const plantings = crops.flatMap(([cropId, lines, step]) => {
      const own = [];
      for (let r = row; r < row + lines; r += step) for (let col = 0; col < cols; col += step) own.push({ id: `${id}-${r}-${col}`, cropId, varietyId: null, plantedYear: null, cell: { col, row: r }, span: { cols: 1, rows: 1 }, density: 'usual' });
      row += lines;
      return own;
    });
    const cells = Array.from({ length: cols * rows }, (_, i) => ({ col: i % cols, row: Math.floor(i / cols) }));
    return { ...tomatoes, id, name: null, origin: at(x, y), cells, plantings };
  };
  const field = (crops: string[], x: number, y: number, rows: number, places: number, between: number, inRow: number) => ({
    kind: 'plantation', id: `field-${crops[0]}`, name: null, origin: at(x, y), rows, places, rowsAlong: 'width',
    spacing: { between: u(between), inRow: u(inRow) }, gone: [],
    blocks: Array.from({ length: rows }, (_, row) => ({ rows: [row, row], places: [0, places - 1], cropId: crops[row] ?? crops[0], varietyId: null, plantedYear: YEAR })),
  });

  return {
    beds: { plot: [7.5, 9.3], objects: [
      house(4.1, 0.3), stand(bushes[0], 0.75, 0.75), stand(bushes[1], 1.85, 0.7), stand(bushes[2], 0.75, 1.95), stand(tree, 2.7, 1.75),
      put(tomatoes, 0.3, 3.3), put(greens, 2.1, 3.3), put(roots, 3.9, 3.3), bed('cabbages', 5.7, 3.3, 5, 8, [['cabbage', 4, 2], ['broccoli', 2, 2], ['kale', 2, 2]]),
      path(0, 6, 7.5, 0.3),
      put(greenhouse, 0.3, 6.6), put(beans, 2.7, 6.6), put(strawberries, 4.5, 6.6), bed('squash', 5.9, 6.6, 4, 8, [['zucchini', 4, 4], ['eggplant', 4, 2]]),
    ] },
    berries: { plot: [7.5, 9.3], objects: [
      house(4.1, 0.3), stand(bushes[0], 0.75, 0.75), stand(bushes[1], 1.85, 0.7), stand(bushes[2], 0.75, 1.95), stand(tree, 2.7, 1.75),
      put(greenhouse, 0.3, 3.2), put(roots, 2.6, 3.2),
      field(['strawberry'], 4.3, 3.2, 4, 8, 0.6, 0.36),
      field(['raspberry', 'raspberry', 'blueberry'], 0.4, 6.05, 3, 8, 1.1, 0.85),
    ] },
    orchard: { plot: [7.8, 9.6], objects: [
      house(4.4, 0.3), stand(bushes[0], 0.75, 0.75), stand(bushes[1], 1.9, 0.7), stand(bushes[2], 3.1, 0.75),
      put(greenhouse, 0.3, 2.0), put(roots, 2.6, 2.9), put(strawberries, 4.3, 2.9), pot('basil', 5.7, 2.95), pot('mint', 6.3, 2.95), pot('rosemary', 6.9, 2.95),
      path(0, 5.6, 7.8, 0.3),
      grown('tree', 'cherry', 1.2, 6.7, 0.75), grown('tree', 'apple', 3.2, 6.7, 0.8), grown('tree', 'plum', 5.1, 6.7, 0.7), grown('tree', 'pear', 6.8, 6.6, 0.7),
      grown('tree', 'apple', 1.3, 8.6, 0.75), grown('tree', 'sweet-cherry', 3.2, 8.6, 0.75), grown('bush', 'red-currant', 4.8, 8.7, 0.45), grown('bush', 'blueberry', 5.9, 8.7, 0.42), grown('bush', 'gooseberry', 7, 8.7, 0.45),
    ] },
  };
}
