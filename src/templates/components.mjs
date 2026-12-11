import { SITE, NAV, ROOMS, OFFERS, INCLUDED, EXTRAS, RULES, PRICE_PERIOD } from '../data/site.mjs';
import { icon, iconSprite } from './icons.mjs';
import { readFileSync } from 'node:fs';

const IMG = JSON.parse(readFileSync(new URL('../data/images.json', import.meta.url)));

export const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const fmtPrice = (n) => n.toLocaleString('uk-UA').replace(/ | /g, ' ');

/** Адаптивне зображення з плейсхолдером кольору та явними розмірами (без CLS). */
export function img(r, name, { alt = '', sizes = '100vw', cls = '', eager = false, priority = false } = {}) {
  const m = IMG[name];
  if (!m) throw new Error(`Unknown image: ${name}`);
  const base = `${r}assets/img/${name}`;
  const srcset = m.sm ? ` srcset="${base}-480.webp 480w, ${base}.webp ${m.w}w" sizes="${sizes}"` : '';
  return `<img src="${base}.webp"${srcset} width="${m.w}" height="${m.h}" alt="${esc(alt)}"${cls ? ` class="${cls}"` : ''} loading="${eager ? 'eager' : 'lazy'}" decoding="${eager ? 'sync' : 'async'}"${priority ? ' fetchpriority="high"' : ''} style="background-color:${m.c}">`;
}
export const imgMeta = (name) => IMG[name];

export const btn = (href, label, { variant = 'primary', ic = '', ext = false, cls = '', attrs = '' } = {}) =>
  `<a class="btn btn--${variant}${cls ? ' ' + cls : ''}" href="${href}"${ext ? ' target="_blank" rel="noopener"' : ''}${attrs ? ' ' + attrs : ''}>${ic ? icon(ic) : ''}<span>${label}</span>${ext ? icon('arrowUpRight', 'ico--sm') : ''}</a>`;

export const bookBtn = (label = 'Забронювати онлайн', variant = 'primary', cls = '') =>
  btn(SITE.bookingUrl, label, { variant, ext: true, cls, attrs: 'data-track="booking"' });

export const leadBtn = (label = 'Залишити заявку', variant = 'outline', room = '', cls = '') =>
  `<button type="button" class="btn btn--${variant}${cls ? ' ' + cls : ''}" data-lead${room ? ` data-room="${esc(room)}"` : ''}>${label}</button>`;

export const callLink = (cls = 'link-phone', p = SITE.phoneMain) =>
  `<a class="${cls}" href="tel:${p.tel}" data-track="call">${icon('phone')}<span>${p.label}</span></a>`;

export const eyebrow = (t, cls = '') => `<p class="eyebrow${cls ? ' ' + cls : ''}">${t}</p>`;

export const sectionHead = ({ kicker, title, lead, align = 'left', id = '' , cta = ''}) => `
  <header class="shead shead--${align}">
    <div class="shead__text">
      ${kicker ? eyebrow(kicker) : ''}
      <h2 class="h2"${id ? ` id="${id}"` : ''}>${title}</h2>
      ${lead ? `<p class="lead">${lead}</p>` : ''}
    </div>
    ${cta ? `<div class="shead__cta">${cta}</div>` : ''}
  </header>`;

/* ---------- Номери ---------- */
export const guestsLabel = (r) => `${r.guests} ${/^[234]$/.test(r.guests) ? 'місця' : 'місць'}${r.extraBed ? ' + 1 дод.' : ''}`;

export function roomCard(r, room, { headingLevel = 3, sizes = '(min-width: 1100px) 380px, (min-width: 700px) 45vw, 92vw' } = {}) {
  const h = `h${headingLevel}`;
  return `
  <article class="room-card reveal" data-filter="${room.filter}">
    <a class="room-card__media" href="${r}${room.slug}/" tabindex="-1" aria-hidden="true">
      ${img(r, room.cover, { alt: '', sizes })}
      <span class="room-card__badge">${room.building}</span>
      ${room.highlight ? `<span class="room-card__flag">${room.highlight}</span>` : ''}
    </a>
    <div class="room-card__body">
      <${h} class="room-card__title"><a href="${r}${room.slug}/">${room.name}</a></${h}>
      <p class="room-card__type">${room.type}</p>
      <ul class="specs" aria-label="Характеристики">
        <li>${icon('area')}<span>${room.area} м²</span></li>
        <li>${icon('users')}<span>${guestsLabel(room)}</span></li>
        <li>${icon('door')}<span>${room.rooms.split(' ')[0]} ${room.rooms.startsWith('1') ? 'кімната' : room.rooms.startsWith('8') ? 'кімнат' : 'кімнати'}</span></li>
      </ul>
      <div class="room-card__foot">
        <p class="price"><span class="price__val">${fmtPrice(room.price)}</span> <span class="price__cur">грн</span><span class="price__per">/ доба</span></p>
        <a class="link-arrow" href="${r}${room.slug}/" aria-label="Детальніше про ${esc(room.name)}">Детальніше ${icon('arrow')}</a>
      </div>
    </div>
  </article>`;
}

export const helpCard = (r) => `
  <article class="room-card room-card--help reveal" data-filter="*">
    <svg class="room-card__orn" viewBox="0 0 120 120" aria-hidden="true"><use href="#orn-diamond"/></svg>
    <div class="room-card__body">
      ${eyebrow('Допоможемо з вибором', 'eyebrow--light')}
      <h3 class="room-card__title">Не знаєте, який номер обрати?</h3>
      <p>Розкажіть, скільки вас і на які дати, — адміністратор підбере варіант і назве вартість.</p>
      <div class="room-card__help-actions">
        ${leadBtn('Підібрати номер', 'light', '', 'btn--block')}
        ${callLink('link-phone link-phone--light')}
      </div>
    </div>
  </article>`;

/* ---------- Акції ---------- */
export function offerList(r, { limit = 99, headingLevel = 3 } = {}) {
  const h = `h${headingLevel}`;
  const [featured, ...rest] = OFFERS;
  return `
  <div class="offers">
    <article class="offer offer--featured reveal">
      <span class="offer__tag">${featured.tag}</span>
      <${h} class="offer__title">${featured.title}</${h}>
      <p>${featured.text}</p>
      <div class="offer__actions">
        ${bookBtn('Обрати номер та забронювати', 'light')}
      </div>
      <svg class="offer__orn" viewBox="0 0 120 120" aria-hidden="true"><use href="#orn-diamond"/></svg>
    </article>
    <div class="offer-grid">
      ${rest
        .slice(0, limit)
        .map(
          (o) => `
      <article class="offer reveal">
        <span class="offer__tag">${o.tag}</span>
        <${h} class="offer__title">${o.title}</${h}>
        <p>${o.text}</p>
        ${o.note ? `<p class="offer__note">${icon('check', 'ico--sm')}${o.note}</p>` : ''}
      </article>`
        )
        .join('')}
    </div>
  </div>
  <p class="offers__hint">${icon('info', 'ico--sm')} Деталі та актуальність акцій уточнюйте за телефоном <a href="tel:${SITE.phoneMain.tel}">${SITE.phoneMain.label}</a> — менеджер перерахує ваше бронювання.</p>`;
}

/* ---------- Умови: що входить, доп. послуги, правила ---------- */
export const includedBlock = () => `
  <div class="included">
    <p class="included__title">${icon('check')} До базового тарифу входить</p>
    <ul class="chips">${INCLUDED.map((i) => `<li>${i}</li>`).join('')}</ul>
  </div>`;

export const extrasList = () => `
  <dl class="extras">
    ${EXTRAS.map(
      (e) => `<div class="extras__row"><dt>${e.label}${e.hint ? `<small>${e.hint}</small>` : ''}</dt><dd>${e.value}</dd></div>`
    ).join('')}
  </dl>`;

export const rulesAccordion = (open = false) => `
  <div class="accordion">
    ${RULES.map(
      (x, i) => `
    <details class="acc"${open && i === 0 ? ' open' : ''}>
      <summary><span>${x.title}</span>${icon('chevronDown')}</summary>
      <div class="acc__body"><p>${x.text}</p></div>
    </details>`
    ).join('')}
  </div>`;

export const rulesGrid = () => `
  <ul class="rules">
    ${RULES.map((x, i) => `<li class="rules__item reveal"><span class="rules__n">0${i + 1}</span><h3>${x.title}</h3><p>${x.text}</p></li>`).join('')}
  </ul>`;

/* ---------- Форма заявки ---------- */
export function leadForm({ id = 'lead', compact = false, title = '', dark = false, room = '' } = {}) {
  const roomOptions = ROOMS.map((r) => `<option value="${esc(r.name)}"${r.name === room ? ' selected' : ''}>${r.name} — ${r.guests}${r.extraBed ? '+1' : ''} гост.</option>`).join('');
  return `
  <form class="lead-form${dark ? ' lead-form--dark' : ''}${compact ? ' lead-form--compact' : ''}" data-lead-form novalidate>
    ${title ? `<p class="lead-form__title">${title}</p>` : ''}
    <div class="fgrid">
      <div class="field">
        <label for="${id}-in">Заїзд</label>
        <input id="${id}-in" name="checkin" type="date" required data-date="in">
      </div>
      <div class="field">
        <label for="${id}-out">Виїзд</label>
        <input id="${id}-out" name="checkout" type="date" required data-date="out">
      </div>
      <div class="field">
        <label for="${id}-guests">Гостей</label>
        <select id="${id}-guests" name="guests">
          ${['1', '2', '3', '4', '5', '6', '7–10', '11–19', '20+'].map((g) => `<option${g === '2' ? ' selected' : ''}>${g}</option>`).join('')}
        </select>
      </div>
      <div class="field">
        <label for="${id}-room">Номер</label>
        <select id="${id}-room" name="room">
          <option value="">Допоможіть підібрати</option>
          ${roomOptions}
        </select>
      </div>
      <div class="field">
        <label for="${id}-name">Ім’я</label>
        <input id="${id}-name" name="name" type="text" autocomplete="name" required placeholder="Як до вас звертатися">
      </div>
      <div class="field">
        <label for="${id}-phone">Телефон</label>
        <input id="${id}-phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" required placeholder="+38 (0__) ___-__-__">
      </div>
      ${compact ? '' : `<div class="field field--full">
        <label for="${id}-msg">Побажання <span class="opt">(необов’язково)</span></label>
        <textarea id="${id}-msg" name="message" rows="2" placeholder="Діти, домашній улюбленець, трансфер, акція…"></textarea>
      </div>`}
    </div>
    <input type="text" name="_honey" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
    <div class="lead-form__foot">
      <button class="btn btn--primary btn--lg" type="submit">${icon('send')}<span>Надіслати заявку</span></button>
      <p class="lead-form__note">Без передоплати на цьому кроці. Адміністратор зв’яжеться з вами, щоб підтвердити наявність і вартість.</p>
    </div>
    <p class="lead-form__status" role="status" aria-live="polite"></p>
  </form>`;
}

/* ---------- Каркас сторінки ---------- */
function header(r, active) {
  return `
<a class="skip" href="#main">Перейти до вмісту</a>
<header class="site-header" data-header>
  <div class="container site-header__row">
    <a class="brand" href="${r}" aria-label="${SITE.name} — на головну">
      <img src="${r}assets/logo.svg" width="48" height="48" alt="">
      <span class="brand__text"><strong>GUK</strong><small>Буковель · Поляниця</small></span>
    </a>
    <nav class="nav" aria-label="Головна навігація">
      <ul>
        ${NAV.map((n) => `<li><a href="${r}${n.href}"${active === n.href ? ' aria-current="page"' : ''}>${n.label}</a></li>`).join('')}
      </ul>
    </nav>
    <div class="site-header__actions">
      ${callLink('header-phone')}
      ${bookBtn('Забронювати', 'primary', 'btn--sm header-book')}
      <button class="burger" type="button" aria-expanded="false" aria-controls="mnav" aria-label="Відкрити меню" data-burger>${icon('menu')}</button>
    </div>
  </div>
</header>
<div class="mnav" id="mnav" data-mnav hidden>
  <div class="mnav__inner">
    <div class="mnav__top">
      <a class="brand brand--light" href="${r}"><img src="${r}assets/logo.svg" width="44" height="44" alt=""><span class="brand__text"><strong>GUK</strong><small>Буковель · Поляниця</small></span></a>
      <button class="burger burger--close" type="button" aria-label="Закрити меню" data-burger-close>${icon('close')}</button>
    </div>
    <nav aria-label="Мобільна навігація">
      <ul class="mnav__list">
        <li><a href="${r}"${active === '' ? ' aria-current="page"' : ''}>Головна</a></li>
        ${NAV.map((n) => `<li><a href="${r}${n.href}"${active === n.href ? ' aria-current="page"' : ''}>${n.label}</a></li>`).join('')}
      </ul>
    </nav>
    <div class="mnav__foot">
      ${bookBtn('Забронювати онлайн', 'primary', 'btn--block')}
      ${leadBtn('Залишити заявку', 'ghost-light', '', 'btn--block')}
      <a class="mnav__phone" href="tel:${SITE.phoneMain.tel}">${SITE.phoneMain.label}</a>
      <p class="mnav__addr">${SITE.address.short}</p>
    </div>
  </div>
</div>`;
}

function footer(r) {
  return `
<footer class="site-footer">
  <div class="orn-band" aria-hidden="true"></div>
  <div class="container site-footer__grid">
    <div class="site-footer__brand">
      <a class="brand brand--light" href="${r}"><img src="${r}assets/logo.svg" width="56" height="56" alt=""><span class="brand__text"><strong>GUK</strong><small>Готельно-ресторанний комплекс</small></span></a>
      <p>Готель у мальовничому карпатському селі Поляниця — за 1 км від найближчого підйомника курорту Буковель.</p>
      <div class="social">
        <a href="${SITE.social.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${icon('instagram')}</a>
        <a href="${SITE.social.tiktok}" target="_blank" rel="noopener" aria-label="TikTok">${icon('tiktok')}</a>
      </div>
    </div>
    <div>
      <p class="site-footer__h">Контакти</p>
      <ul class="site-footer__list">
        ${SITE.phones.map((p) => `<li><a href="tel:${p.tel}">${p.label}</a></li>`).join('')}
        <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
      </ul>
    </div>
    <div>
      <p class="site-footer__h">Розташування</p>
      <address>${SITE.address.resort},<br>${SITE.address.locality},<br>${SITE.address.street}</address>
      <p class="site-footer__meta">Заїзд після ${SITE.checkIn} · виїзд до ${SITE.checkOut}</p>
      <a class="link-arrow link-arrow--light" href="${r}contacts/#route">Як дістатися ${icon('arrow')}</a>
    </div>
    <div>
      <p class="site-footer__h">Гостям</p>
      <ul class="site-footer__list">
        ${NAV.map((n) => `<li><a href="${r}${n.href}">${n.label}</a></li>`).join('')}
        <li><a href="${SITE.bookingUrl}" target="_blank" rel="noopener">Онлайн-бронювання</a></li>
      </ul>
    </div>
  </div>
  <div class="container site-footer__bottom">
    <p>© <span data-year>2026</span> ${SITE.name}. Офіційний сайт.</p>
    <p>Ціни та умови акцій уточнюйте в адміністратора.</p>
  </div>
</footer>`;
}

const mobileBar = () => `
<div class="mbar" data-mbar>
  <a class="mbar__call" href="tel:${SITE.phoneMain.tel}" data-track="call">${icon('phone')}<span>Подзвонити</span></a>
  <button class="mbar__lead" type="button" data-lead>${icon('calendar')}<span>Заявка</span></button>
  <a class="mbar__book" href="${SITE.bookingUrl}" target="_blank" rel="noopener" data-track="booking"><span>Забронювати</span></a>
</div>`;

const leadDialog = () => `
<dialog class="modal" data-modal aria-labelledby="modal-title">
  <div class="modal__box">
    <button class="modal__close" type="button" data-modal-close aria-label="Закрити">${icon('close')}</button>
    <div class="modal__head">
      ${eyebrow('Заявка на проживання')}
      <h2 class="h3" id="modal-title">Підберемо номер на ваші дати</h2>
      <p>Залиште контакти — адміністратор перевірить наявність і зв’яжеться з вами. Або <a href="${SITE.bookingUrl}" target="_blank" rel="noopener">забронюйте онлайн самостійно</a>.</p>
    </div>
    ${leadForm({ id: 'm', compact: false })}
    <p class="modal__alt">Швидше телефоном: <a href="tel:${SITE.phoneMain.tel}">${SITE.phoneMain.label}</a></p>
  </div>
</dialog>`;

const lightbox = () => `
<div class="lightbox" data-lightbox-root hidden role="dialog" aria-modal="true" aria-label="Перегляд фото">
  <button class="lightbox__close" type="button" data-lb-close aria-label="Закрити">${icon('close')}</button>
  <button class="lightbox__nav lightbox__nav--prev" type="button" data-lb-prev aria-label="Попереднє фото">${icon('chevronLeft')}</button>
  <figure class="lightbox__fig"><img alt="" data-lb-img><figcaption data-lb-cap></figcaption></figure>
  <button class="lightbox__nav lightbox__nav--next" type="button" data-lb-next aria-label="Наступне фото">${icon('chevronRight')}</button>
</div>`;

const ornaments = () => `
<svg xmlns="http://www.w3.org/2000/svg" style="display:none" aria-hidden="true">
  <symbol id="orn-diamond" viewBox="0 0 120 120"><g fill="none" stroke="currentColor" stroke-width="1.2"><path d="M60 4 116 60 60 116 4 60Z"/><path d="M60 22 98 60 60 98 22 60Z"/><path d="M60 40 80 60 60 80 40 60Z"/><path d="M60 4v112M4 60h112"/></g></symbol>
</svg>`;

export function layout({ r, path, active = null, title, desc, body, schema = null, ogImage = '202309-img-9999-331', bodyClass = '' }) {
  const url = `${SITE.domain}/${path}`;
  const og = `${SITE.domain}/assets/img/${ogImage}.webp`;
  return `<!DOCTYPE html>
<html lang="uk">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#291512">
<meta property="og:type" content="website">
<meta property="og:locale" content="uk_UA">
<meta property="og:site_name" content="${esc(SITE.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${og}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${r}assets/logo.svg" type="image/svg+xml">
<link rel="icon" href="${r}assets/favicon.png" type="image/png" sizes="64x64">
<link rel="apple-touch-icon" href="${r}assets/logo-180.png">
<link rel="manifest" href="${r}site.webmanifest">
<link rel="preload" href="${r}assets/fonts/sourceserif4-normal-cyrillic.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${r}assets/fonts/manrope-normal-cyrillic.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${r}assets/css/main.css">
${schema ? `<script type="application/ld+json">${JSON.stringify(schema)}</script>` : ''}
<script>document.documentElement.classList.add('js')</script>
</head>
<body${bodyClass ? ` class="${bodyClass}"` : ''} data-root="${r}" data-endpoint="${SITE.formEndpoint}">
${iconSprite()}
${ornaments()}
${header(r, active)}
<main id="main">
${body}
</main>
${footer(r)}
${mobileBar()}
${leadDialog()}
${lightbox()}
<script src="${r}assets/js/main.js" defer></script>
</body>
</html>
`;
}

export function hotelSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Hotel',
    name: 'Готель GUK Буковель (Гук, Guk Bukovel)',
    url: SITE.domain + '/',
    logo: SITE.domain + '/assets/logo-512.png',
    image: SITE.domain + '/assets/img/202309-img-9999-331.webp',
    description:
      'Готельно-ресторанний комплекс GUK у селі Поляниця поряд з курортом Буковель. Відстань до найближчого підйомника — 1 км.',
    telephone: SITE.phones.map((p) => p.tel),
    email: SITE.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.address.street,
      addressLocality: 'Поляниця',
      addressRegion: SITE.address.region,
      addressCountry: 'UA',
    },
    checkinTime: SITE.checkIn,
    checkoutTime: SITE.checkOut,
    petsAllowed: true,
    sameAs: [SITE.social.instagram, SITE.social.tiktok],
    amenityFeature: ['Wi-Fi', 'Безкоштовне паркування', 'Літній басейн з підігрівом', 'Сауна', 'Джакузі', 'Ресторан', 'Масаж'].map((n) => ({
      '@type': 'LocationFeatureSpecification',
      name: n,
      value: true,
    })),
  };
}

export const breadcrumbs = (r, items) => `
  <nav class="crumbs" aria-label="Хлібні крихти">
    <ol>
      <li><a href="${r}">Головна</a></li>
      ${items.map((it, i) => (i === items.length - 1 ? `<li aria-current="page">${it.label}</li>` : `<li><a href="${r}${it.href}">${it.label}</a></li>`)).join('')}
    </ol>
  </nav>`;

export const breadcrumbSchema = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [{ label: 'Головна', href: '' }, ...items].map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.label,
    item: `${SITE.domain}/${it.href}`,
  })),
});

export const pageHero = (r, { crumbs, kicker, title, lead, image, actions = '' }) => `
  <section class="phero${image ? ' phero--img' : ''}">
    <div class="container phero__grid">
      <div class="phero__text">
        ${breadcrumbs(r, crumbs)}
        ${kicker ? eyebrow(kicker) : ''}
        <h1 class="h1">${title}</h1>
        ${lead ? `<p class="lead">${lead}</p>` : ''}
        ${actions ? `<div class="actions">${actions}</div>` : ''}
      </div>
      ${image ? `<div class="phero__media">${img(r, image, { alt: '', sizes: '(min-width: 900px) 46vw, 100vw', eager: true, priority: true })}</div>` : ''}
    </div>
  </section>`;

export const ctaBand = (r, { room = '', title = 'Готові відпочити в Карпатах?', text = 'Забронюйте номер онлайн або залиште заявку — адміністратор підбере варіант під ваші дати та кількість гостей.' } = {}) => `
  <section class="cta-band">
    <div class="container cta-band__grid">
      <div class="cta-band__text reveal">
        ${eyebrow('Бронювання', 'eyebrow--light')}
        <h2 class="h2">${title}</h2>
        <p>${text}</p>
        <ul class="cta-band__facts">
          <li>${icon('check')}Передоплата лише 30%</li>
          <li>${icon('check')}Діти до 7 років — безкоштовно</li>
          <li>${icon('check')}Зміна або скасування — за 21 день</li>
        </ul>
        <div class="cta-band__contacts">
          ${bookBtn('Забронювати онлайн', 'light')}
          ${callLink('link-phone link-phone--light')}
        </div>
      </div>
      <div class="cta-band__form reveal">
        ${leadForm({ id: 'cta', dark: true, title: 'Або залиште заявку', room })}
      </div>
    </div>
  </section>`;

export { SITE, NAV, ROOMS, OFFERS, PRICE_PERIOD, icon };
