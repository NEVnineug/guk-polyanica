// Генератор статичного сайту: node build.mjs → ./docs
import { mkdirSync, writeFileSync, rmSync, cpSync, readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { layout, hotelSchema, breadcrumbSchema, SITE, ROOMS, fmtPrice } from './src/templates/components.mjs';
import * as P from './src/templates/pages.mjs';

const OUT = 'docs';
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

// Статика
cpSync('src/assets', join(OUT, 'assets'), { recursive: true });
mkdirSync(join(OUT, 'assets/css'), { recursive: true });
mkdirSync(join(OUT, 'assets/js'), { recursive: true });
const css = readFileSync('src/css/_fonts.css', 'utf8') + readFileSync('src/css/main.css', 'utf8');
writeFileSync(join(OUT, 'assets/css/main.css'), minifyCss(css));
writeFileSync(join(OUT, 'assets/js/main.js'), readFileSync('src/js/main.js', 'utf8'));
rmSync(join(OUT, 'assets/fonts/.keep'), { force: true });

const pages = [];
function page(path, opts) {
  const depth = path === '' || path === '404.html' ? 0 : path.split('/').filter(Boolean).length;
  const r = depth === 0 ? './' : '../'.repeat(depth);
  const html = layout({ ...opts, r, path: path === '404.html' ? '' : path, body: opts.body(r) });
  const file = path.endsWith('.html') ? join(OUT, path) : join(OUT, path, 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
  if (!path.endsWith('.html')) pages.push(path);
}

const T = (s) => `${s} — Готель Гук (Guk Bukovel) Буковель, Поляниця`;

page('', {
  active: '',
  title: 'Готель Гук Буковель (Guk Bukovel) — офіційний сайт | Поляниця, Карпати',
  desc: 'Офіційний сайт готелю GUK у Поляниці — 1 км до підйомників Буковеля. Номери та котеджі, ресторан, басейн з підігрівом, сауна, масаж. Ціни, фото, акції та онлайн-бронювання.',
  schema: hotelSchema(),
  body: P.home,
});
page('rooms/', {
  active: 'rooms/',
  title: T('Номери та котеджі'),
  desc: `Номери готелю GUK у Буковелі (Поляниця): двомісні, сімейні, Duplex, люкс з каміном і котедж на 20–25 гостей. Площа, ліжка, фото та ціни від ${fmtPrice(Math.min(...ROOMS.map((r) => r.price)))} грн.`,
  schema: breadcrumbSchema([{ label: 'Номери', href: 'rooms/' }]),
  body: P.rooms,
});
for (const room of ROOMS) {
  page(`${room.slug}/`, {
    active: 'rooms/',
    title: T(`${room.name} — ${room.type.toLowerCase()}`),
    desc: `${room.name} у готелі GUK, Буковель: ${room.type.toLowerCase()}, ${room.area} м², ${room.guests} місць, ${room.beds.toLowerCase()}. Базовий тариф ${fmtPrice(room.price)} грн. Фото, комплектація та бронювання онлайн.`,
    ogImage: room.cover,
    schema: [
      breadcrumbSchema([{ label: 'Номери', href: 'rooms/' }, { label: room.name, href: `${room.slug}/` }]),
      {
        '@context': 'https://schema.org',
        '@type': 'HotelRoom',
        name: room.name,
        description: room.type,
        floorSize: { '@type': 'QuantitativeValue', value: room.area, unitCode: 'MTK' },
        occupancy: { '@type': 'QuantitativeValue', value: room.guests },
        bed: room.beds,
        image: `${SITE.domain}/assets/img/${room.cover}.webp`,
        containedInPlace: { '@type': 'Hotel', name: 'Готель GUK Буковель' },
      },
    ],
    body: (r) => P.room(r, room),
  });
}
page('prices/', {
  active: 'prices/',
  title: T('Ціни на проживання'),
  desc: 'Ціни на номери готелю GUK у Буковелі (Поляниця): базовий тариф зі сніданком, Wi-Fi та паркуванням. Додаткові послуги, правила бронювання та акції.',
  schema: breadcrumbSchema([{ label: 'Ціни', href: 'prices/' }]),
  body: P.prices,
});
page('discounts/', {
  active: 'discounts/',
  title: T('Акції та спецпропозиції'),
  desc: 'Акції готелю GUK у Буковелі: All inclusive, оксамитовий сезон від 600 грн, групові тури від 20 осіб, знижка військовим 10%, Barter Hotel.',
  schema: breadcrumbSchema([{ label: 'Акції', href: 'discounts/' }]),
  body: P.discounts,
});
page('services/', {
  active: 'services/',
  title: T('Послуги: басейн, ресторан, сауна, масаж'),
  desc: 'Послуги готелю GUK у Поляниці: літній басейн з підігрівом, ресторан «Guk», дві сауни, джакузі, чан, масажі, трансфер, паркування. Ціни на додаткові послуги.',
  ogImage: '202309-img-9999-237',
  schema: breadcrumbSchema([{ label: 'Послуги', href: 'services/' }]),
  body: P.services,
});
page('photo/', {
  active: 'photo/',
  title: T('Фото'),
  desc: 'Фото готелю GUK у Буковелі: територія, номери, ресторан, літній басейн і сауна.',
  schema: breadcrumbSchema([{ label: 'Фото', href: 'photo/' }]),
  body: P.photo,
});
page('contacts/', {
  active: 'contacts/',
  title: T('Контакти та як дістатися'),
  desc: 'Контакти готелю GUK: +38 (098) 827-02-43, guk.polyanica@gmail.com. Адреса: с. Поляниця (Буковель), ур. Стаїще, 265. Як дістатися автобусом і автомобілем.',
  schema: breadcrumbSchema([{ label: 'Контакти', href: 'contacts/' }]),
  body: P.contacts,
});
page('404.html', {
  title: 'Сторінку не знайдено — Готель GUK Буковель',
  desc: 'Сторінку не знайдено.',
  body: P.notFound,
});
// 404 має працювати з будь-якого шляху → абсолютні посилання на корінь недоступні на GitHub Pages у підпапці,
// тому всередині 404 використовуємо <base>, що визначається скриптом.
{
  const f = join(OUT, '404.html');
  let s = readFileSync(f, 'utf8')
    .replace(/<link rel="preload"[^>]*>\n/g, '')
    .replace('<link rel="stylesheet" href="./assets/css/main.css">', '<script>document.write(\'<link rel="stylesheet" href="assets/css/main.css">\')</script>')
    .replace('<script src="./assets/js/main.js" defer></script>', '<script>document.write(\'<script src="assets/js/main.js" defer><\\/script>\')</script>');
  s = s.replace(
    '<meta charset="utf-8">',
    `<meta charset="utf-8">\n<meta name="robots" content="noindex">\n<script>(function(){var p=location.pathname,i=p.indexOf('/',1);var b=(location.hostname.endsWith('github.io')&&i>0)?p.slice(0,i+1):'/';document.write('<base href="'+b+'">');})();</script>`
  );
  writeFileSync(f, s);
}

// Карта сайту, robots, manifest
const today = new Date().toISOString().slice(0, 10);
writeFileSync(
  join(OUT, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
    .map((p) => `  <url><loc>${SITE.domain}/${p}</loc><lastmod>${today}</lastmod><priority>${p === '' ? '1.0' : p.split('/').length > 2 || ROOMS.some((r) => r.slug + '/' === p) ? '0.7' : '0.8'}</priority></url>`)
    .join('\n')}\n</urlset>\n`
);
writeFileSync(join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE.domain}/sitemap.xml\n`);
writeFileSync(
  join(OUT, 'site.webmanifest'),
  JSON.stringify({ name: SITE.name, short_name: 'GUK', lang: 'uk', start_url: './', display: 'standalone', background_color: '#f8f2ec', theme_color: '#291512', icons: [{ src: 'assets/logo-192.png', sizes: '192x192', type: 'image/png' }, { src: 'assets/logo-512.png', sizes: '512x512', type: 'image/png' }] }, null, 2)
);
writeFileSync(join(OUT, '.nojekyll'), '');

console.log(`Built ${pages.length} pages + 404 → ${OUT}/`);

function minifyCss(s) {
  return s
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([{};,])\s*/g, '$1').replace(/\s*:\s*/g, ':').replace(/:(is|where|not|has)\(/g, ':$1(')
    .replace(/;}/g, '}')
    .replace(/\(\s+/g, '(')
    .replace(/\s+\)/g, ')')
    .trim();
}
