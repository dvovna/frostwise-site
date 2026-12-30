/** @jest-environment node */
// Draws the demo garden with a house by day, at dusk and at night, by the app's own code. See README.md.
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { cropLookup } from '@/data/cropCatalogue';
import { kindsSaid } from '@/domain/plantKind';
import { groundOfRows } from '@/domain/inGround';
import { calendarRows } from '@/domain/seasonCalendar';
import { plantLooks } from '@/domain/plantLook';
import { colors, daylightColors, sceneColors } from '@/theme/tokens';
import { scatterOf } from './brush';
import { drawLights } from './drawLights';
import { drawOn, picturesOf } from './drawScene';
import { plantSpots } from './plantSpots';
import { sceneView } from './projection';
import { perchIn, birdScaleIn, scarecrowSpot } from './scarecrow';
import { signsOf } from './signs';
import { drawnBy, loadSkia, pictureFrom } from './testing/skia';
import { lightOf, skyOf } from './weatherLight';
jest.mock('@shopify/react-native-skia', () => { const m = jest.requireActual('./testing/skia').skiaModule(); return { ...m, createPicture: (draw: any, size: any) => { const r = m.Skia.PictureRecorder(); draw(r.beginRecording(m.Skia.XYWHRect(0, 0, size.width, size.height))); return r.finishRecordingAsPicture(); } }; });
jest.mock('./heights', () => { const real = jest.requireActual('./heights'); return { ...real, heightsOf: (b: any) => b.kind === 'building' ? { ...real.heightsOf(b), eaves: 2.6, top: 2.6 + 0.95 } : real.heightsOf(b) }; });
jest.mock('./sceneItems', () => { const r = jest.requireActual('./sceneItems'); return { ...r, sceneItems: (...a: any[]) => r.sceneItems(...a).map((i: any) => ({ ...i, seenThrough: i.object?.kind === 'greenhouse' ? i.seenThrough : false })) }; });
beforeAll(loadSkia);
const S = process.env.SITE_OUT!;
const { Skia, TileMode, vec } = jest.requireMock('@shopify/react-native-skia');
test.each(['ru', 'en'])('%s', (lang) => {
  const season = JSON.parse(readFileSync(`${S}/season-${lang}.json`, 'utf8'));
  const u = season.garden.cellSize / 0.3;
  const spec = JSON.parse(readFileSync(`${S}/spec.json`, 'utf8'));
  season.garden.plot.height = spec.plot * u;
  const bushes = season.objects.filter((o: any) => o.kind === 'bush' || o.kind === 'tree');
  bushes.forEach((o: any, i: number) => { o.center = { x: spec.bushes[i][0] * u, y: spec.bushes[i][1] * u }; });
  // The house stands at the back, and everything else moves nearer to make room for it.
  for (const o of season.objects) if (o.origin) o.origin = { ...o.origin, y: o.origin.y + spec.down * u };
  const [x, y, w, h] = spec.house;
  season.objects.push({ kind: 'building', id: 'house', name: null, origin: { x: x * u, y: y * u }, width: w * u, height: h * u });
  const today = lang === 'ru' ? '2027-07-29' : '2027-07-22';
  const states = new Map(JSON.parse(readFileSync(`${S}/states-${lang}.json`, 'utf8')).map((r: any) => [r.task_key, { status: r.status, until: r.until, updatedAt: r.updated_at }]));
  const cropOf = cropLookup(season);
  const W = 432, view = sceneView(season, W, spec.tall), H = spec.top + view.height + 16;
  const scarecrow = scarecrowSpot(season, view), spots = plantSpots(season, cropOf, view.scale);
  const looks = new Map(plantLooks(season, cropOf, states as any, today as any));
  const rows = calendarRows(season, cropOf, kindsSaid(states as any));
  const grounds = groundOfRows(rows, season.objects, states as any, today as any);
  const signs = signsOf(season, spots, grounds, view, scarecrow);
  for (const [key, { kind }] of grounds as any) if (kind === 'ahead') looks.set(key, null as any);
  const scene: any = { season, view, today, snow: false, scarecrow, spots, looks, signs };
  const read = (n: string) => pictureFrom(new Uint8Array(readFileSync(join(__dirname, `../../assets/images/plants/${n}.webp`))))!;
  const images = new Map(picturesOf(scene).map((n) => [n, read(n)] as const));
  const lights = drawLights(season, view, true, signs);
  const paint = () => Skia.Paint();
  for (const day of ['day', 'low', 'night'] as const) {
    const out = drawnBy({ width: W, height: 768 }, (c: any) => {
      c.drawColor(Skia.Color(colors.cream));
      const { top, foot } = skyOf(null, day), sky = paint();
      const held = day === 'night' ? Math.min(Math.max((spec.words) / H, 0), 0.7) : 0;
      sky.setShader(day === 'day' ? Skia.Shader.MakeLinearGradient(vec(0, 0), vec(0, H * 0.72), [top, foot].map(Skia.Color), [0, 1], TileMode.Clamp)
        : Skia.Shader.MakeLinearGradient(vec(0, 0), vec(0, H), [top, top, foot, colors.cream].map(Skia.Color), [0, held, Math.max(0.72, held + 0.2), 1], TileMode.Clamp));
      c.drawRect(Skia.XYWHRect(0, 0, W, H), sky);
      if (day !== 'night') { const low = day === 'low', sun = low ? vec(W * 0.8, H * 0.3) : vec(W * 0.62, H * 0.13), g = paint();
        g.setShader(Skia.Shader.MakeRadialGradient(sun, W * 0.42, (low ? [daylightColors.low.sun, daylightColors.low.sunFar] : [sceneColors.sun, sceneColors.sunFar]).map(Skia.Color), [0, 1], TileMode.Clamp)); c.drawCircle(sun.x, sun.y, W * 0.42, g); }
      else { const s = scatterOf(9); for (let i = 0; i < 26; i++) { const cx = s(0, W), cy = s(0, H * 0.32), r = s(0.5, 1.2), p = paint(); p.setColor(Skia.Color(daylightColors.night.star)); p.setAlphaf(s(0.3, 0.9)); c.drawCircle(cx, cy, r, p); } }
      const cloud = (cx: number, cy: number) => { const l = paint(); l.setAlphaf(day === 'night' ? 0.11 : 1); c.saveLayer(l); for (const q of [{ x: 0, y: 18, w: 62, h: 26 }, { x: 24, y: 4, w: 56, h: 36 }, { x: 58, y: 14, w: 66, h: 28 }]) { const m = vec(cx + q.x + q.w / 2, cy + q.y + q.h / 2), p = paint(); p.setShader(Skia.Shader.MakeRadialGradient(m, q.w / 2, [sceneColors.cloud, sceneColors.cloud, sceneColors.cloudFar].map(Skia.Color), [0, 0.3, 1], TileMode.Clamp)); c.drawOval(Skia.XYWHRect(cx + q.x, cy + q.y, q.w, q.h), p); } c.restore(); };
      cloud(W * 0.7, -6); cloud(-46, H * 0.2);
      const layer = paint(), light = lightOf(null, day); if (light) layer.setColorFilter(Skia.ColorFilter.MakeMatrix(light));
      c.save(); c.translate(0, spec.top); c.saveLayer(layer); drawOn(c, scene, images); c.restore();
      if (day === 'night') { c.saveLayer(paint()); c.drawPicture(lights); c.restore(); } c.restore();
    }, 3);
    writeFileSync(`${S}/${lang}-${day}.png`, Buffer.from(out.png(), 'base64'));
  }
  const perch = perchIn(season, view, scarecrow as any);
  console.log(lang, JSON.stringify({ view, H, perch, bird: birdScaleIn(view) }));
});
