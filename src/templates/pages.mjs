import {
  SITE, ROOMS, OFFERS, PRICE_PERIOD, icon, img, imgMeta, esc, fmtPrice, btn, bookBtn, leadBtn, callLink, eyebrow,
  sectionHead, roomCard, offerList, includedBlock, extrasList, rulesAccordion, rulesGrid, leadForm, pageHero,
  ctaBand, guestsLabel, breadcrumbs, helpCard,
} from './components.mjs';
import { ROOM_FILTERS, SERVICES, MASSAGES, SAUNA_BENEFITS, GALLERY_TABS, EXTRAS } from '../data/site.mjs';
import { readFileSync } from 'node:fs';

const MEDIA = JSON.parse(readFileSync(new URL('../data/media.json', import.meta.url)));

const roomFilter = () => `
  <div class="filter" role="group" aria-label="Фільтр номерів" data-filter-group>
    ${ROOM_FILTERS.map((f, i) => `<button type="button" class="filter__btn" data-filter-btn="${f.id}" aria-pressed="${i === 0}">${f.label}<span class="filter__count">${f.id === 'all' ? ROOMS.length : ROOMS.filter((r) => r.filter === f.id).length}</span></button>`).join('')}
  </div>`;

const servicesGrid = () => `
  <ul class="svc-grid">
    ${SERVICES.map((s) => `<li class="svc reveal">${icon(s.icon)}<span>${s.label}</span></li>`).join('')}
  </ul>`;

const mapBlock = () => {
  const q = encodeURIComponent(SITE.mapQuery);
  return `
  <div class="map" data-map>
    <iframe title="Готель GUK на карті" src="about:blank" data-src="https://www.google.com/maps?q=${q}&z=14&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
    <div class="map__cover">
      ${icon('pin')}
      <p><strong>${SITE.address.short}</strong></p>
      <button class="btn btn--light btn--sm" type="button" data-map-load>Показати карту</button>
    </div>
  </div>`;
};

const routeBlock = (h = 'h3') => `
  <div class="route">
    <div class="route__item">
      <span class="route__ic">${icon('bus')}</span>
      <div><${h}>Громадським транспортом</${h}><p>Від автовокзалу в Івано-Франківську (розташований поряд із залізничним вокзалом) — автобусом Івано-Франківськ — Поляниця (Буковель). Вийти в центрі Поляниці.</p></div>
    </div>
    <div class="route__item">
      <span class="route__ic">${icon('car')}</span>
      <div><${h}>Власним автомобілем</${h}><p>По трасі Львів — Рахів — Мукачево (H-09) біля села Татарів зверніть за вказівником на Буковель. Проїдьте центр Поляниці та поверніть праворуч на вулицю Стаїще.</p></div>
    </div>
    <div class="route__item">
      <span class="route__ic">${icon('route')}</span>
      <div><${h}>Трансфер</${h}><p>Трансфер до садиби або в інші куточки краю — за попередньою домовленістю з персоналом.</p></div>
    </div>
  </div>`;

/* ================================================================ ГОЛОВНА */
export function home(r) {
  const prices = [...ROOMS].sort((a, b) => a.price - b.price);
  const minPrice = prices[0].price;
  const galleryPick = ['202309-img-9999-237', '201907-restoran-19', '202303-lyuks-1', '202312-obshchye-4', '202305-baseyn-2', '201907-obshchye-4'];
  return `
<section class="hero">
  <div class="container hero__grid">
    <div class="hero__text">
      ${eyebrow('Поляниця · Буковель · Карпати')}
      <h1 class="display">Карпатський готель за&nbsp;<em>1&nbsp;км</em> від підйомників Буковеля</h1>
      <p class="lead">Відпочивайте в тиші, поодаль від шумного курорту: затишні номери й котеджі з екологічно чистих матеріалів, ресторан з авторською кухнею, літній басейн з підігрівом, сауна та джакузі.</p>
      <div class="actions">
        ${bookBtn('Обрати номер та забронювати', 'primary', 'btn--lg')}
        ${callLink('link-phone link-phone--lg')}
      </div>
    </div>
    <div class="hero__media">
      <figure class="hero__main">
        ${img(r, '202309-img-9999-331', { alt: 'Готель GUK у Поляниці: дерев’яний фасад, тераса та літній басейн', sizes: '(min-width: 1100px) 640px, (min-width: 800px) 55vw, 100vw', eager: true, priority: true })}
      </figure>
      <figure class="hero__sub">
        ${img(r, '201907-obshchye-4', { alt: 'Краєвид на Карпатські гори з балкона', sizes: '240px', eager: true })}
      </figure>
      <div class="hero__badge"><strong>1 км</strong><span>до найближчого підйомника</span></div>
    </div>
  </div>
  <div class="container">
    <form class="quick" data-quick aria-label="Перевірити наявність номерів">
      <div class="quick__field">
        <label for="q-in">${icon('calendar')}Заїзд</label>
        <input id="q-in" type="date" name="checkin" data-date="in" required>
      </div>
      <div class="quick__field">
        <label for="q-out">${icon('calendar')}Виїзд</label>
        <input id="q-out" type="date" name="checkout" data-date="out" required>
      </div>
      <div class="quick__field">
        <label for="q-guests">${icon('users')}Гостей</label>
        <select id="q-guests" name="guests">${['1', '2', '3', '4', '5', '6', '7–10', '11–19', '20+'].map((g) => `<option${g === '2' ? ' selected' : ''}>${g}</option>`).join('')}</select>
      </div>
      <button class="btn btn--primary quick__submit" type="submit"><span>Перевірити наявність</span>${icon('arrow')}</button>
      <p class="quick__hint">Залиште дати — адміністратор підбере номер і зв’яжеться з вами. Або <a href="${SITE.bookingUrl}" target="_blank" rel="noopener">бронюйте онлайн</a>.</p>
    </form>
  </div>
  <div class="container">
    <ul class="facts">
      <li class="reveal"><strong>1 км</strong><span>до найближчого підйомника Буковеля</span></li>
      <li class="reveal"><strong>${ROOMS.length}</strong><span>варіантів розміщення — від номера на двох до котеджу на 25 гостей</span></li>
      <li class="reveal"><strong>24/7</strong><span>адміністратор на зв’язку з будь-яких питань</span></li>
      <li class="reveal"><strong>0 грн</strong><span>проживання дітей до 7 років без додаткового місця</span></li>
    </ul>
  </div>
</section>

<section class="section section--tight offers-sec" aria-labelledby="offers-h">
  <div class="container">
    ${sectionHead({ kicker: 'Акції та спецпропозиції', title: 'Вигідніше, ніж здається', id: 'offers-h', cta: `<a class="link-arrow" href="${r}discounts/">Усі акції ${icon('arrow')}</a>` })}
    ${offerList(r)}
  </div>
</section>

<section class="section about" aria-labelledby="about-h">
  <div class="container about__grid">
    <div class="about__media reveal">
      ${img(r, '201907-obshchye-3', { alt: 'Триповерховий готель GUK серед карпатських луків', sizes: '(min-width: 900px) 44vw, 100vw' })}
      <figure class="about__inset">${img(r, '201907-obshchye-5', { alt: 'Краєвид Поляниці з території готелю', sizes: '260px' })}</figure>
    </div>
    <div class="about__text">
      ${eyebrow('Про готель')}
      <h2 class="h2" id="about-h">Поряд із Буковелем — і водночас далеко від його шуму</h2>
      <p class="lead">Готель Guk розташований у мальовничому карпатському селі Поляниця поряд з відомим гірськолижним курортом Буковель.</p>
      <p>Відстань до найближчого підйомника — лише 1 км: ви швидко дістаєтеся схилів, а відпочиваєте в тиші. Триповерховий готель компактно вміщує номери, їдальню та камінну залу. Гості обирають дво-, три-, чотири-, шестимісні номери або окремі котеджі.</p>
      <blockquote class="quote">Буковель відомий не лише красою природи й чистим повітрям, а й гостинністю: тут раді гостям цілий рік, на яку б пору не випала ваша відпустка.</blockquote>
      <ul class="adv">
        <li class="reveal"><span class="adv__ic">${icon('utensils')}</span><div><h3>Ресторан «Guk»</h3><p>Авторські страви та український карпатський дух.</p></div></li>
        <li class="reveal"><span class="adv__ic">${icon('leaf')}</span><div><h3>Екологічні матеріали</h3><p>Усі номери та котеджі зроблені виключно з екологічно чистих матеріалів.</p></div></li>
        <li class="reveal"><span class="adv__ic">${icon('pool')}</span><div><h3>Літній басейн</h3><p>З підігрівом і підсвіткою, поряд — джакузі.</p></div></li>
        <li class="reveal"><span class="adv__ic">${icon('paw')}</span><div><h3>З улюбленцями</h3><p>Розміщення з тваринами — за попереднім узгодженням.</p></div></li>
      </ul>
    </div>
  </div>
</section>

<section class="section rooms-sec" aria-labelledby="rooms-h">
  <div class="container">
    ${sectionHead({ kicker: 'Номери та котеджі', title: 'Оберіть свій номер', id: 'rooms-h', lead: `Від затишного номера на двох до котеджу на 25 гостей. Базовий тариф від ${fmtPrice(minPrice)} грн — сніданок, Wi-Fi і паркування вже включені.`, cta: roomFilter() })}
    <div class="room-grid" data-filter-list>
      ${ROOMS.map((room) => roomCard(r, room)).join('')}
      ${helpCard(r)}
    </div>
    <p class="note">${icon('info', 'ico--sm')} Ціни базового тарифу ${PRICE_PERIOD}. Актуальну вартість на ваші дати показує <a href="${SITE.bookingUrl}" target="_blank" rel="noopener">онлайн-бронювання</a>. <a href="${r}prices/">Порівняти всі ціни</a></p>
  </div>
</section>

<section class="section comfort" aria-labelledby="comfort-h">
  <div class="container comfort__grid">
    <div class="comfort__text">
      ${eyebrow('У кожному номері')}
      <h2 class="h2" id="comfort-h">Тепло та затишок — незалежно від категорії</h2>
      <p>Хоч би який номер ви обрали, базовий комфорт однаковий для всіх.</p>
      <ul class="checklist">
        <li>${icon('check')}Телевізор, електрочайник і набір посуду</li>
        <li>${icon('check')}Душ, умивальник, фен, рушники та капці</li>
        <li>${icon('check')}Номери з балконами</li>
        <li>${icon('check')}Можна організувати додаткове спальне місце</li>
        <li>${icon('check')}Щоденне прибирання, зміна постільної білизни — раз на 3 дні</li>
        <li>${icon('check')}Відеоспостереження на території готелю</li>
      </ul>
      <p class="comfort__accent">${icon('flame')}<span><strong>Особлива родзинка</strong> — номери з піччю, на якій можна спати.</span></p>
    </div>
    <div class="comfort__media reveal">
      ${img(r, '201907-room-main', { alt: 'Чисті рушники на ліжку з карпатським покривалом', sizes: '(min-width: 900px) 50vw, 100vw' })}
    </div>
  </div>
</section>

<section class="section section--dark leisure" aria-labelledby="leisure-h">
  <div class="container">
    ${sectionHead({ kicker: 'Інфраструктура', title: 'Відпочинок не лише на схилах', id: 'leisure-h', lead: 'Після катання або прогулянки горами — басейн, лазня, масаж і вечеря біля каміна без потреби кудись їхати.', cta: `<a class="link-arrow link-arrow--light" href="${r}services/">Усі послуги та ціни ${icon('arrow')}</a>` })}
    <div class="bento">
      <a class="tile tile--xl reveal" href="${r}services/#pool">
        ${img(r, '202309-img-9999-237', { alt: 'Літній басейн з підігрівом на території готелю', sizes: '(min-width: 900px) 50vw, 100vw' })}
        <div class="tile__body">
          <h3>Літній басейн з підігрівом</h3>
          <p>12 × 4 м, глибина 1,5 м · працює з 8:00 до 22:00 · басейн і джакузі з підігрівом та підсвіткою</p>
        </div>
      </a>
      <a class="tile reveal" href="${r}services/#restaurant">
        ${img(r, '201907-restoran-19', { alt: 'Затишна зала ресторану Guk з теплим світлом', sizes: '(min-width: 900px) 25vw, 100vw' })}
        <div class="tile__body"><h3>Ресторан «Guk»</h3><p>Авторська кухня, вина, міцні напої та коктейлі</p></div>
      </a>
      <a class="tile reveal" href="${r}services/#sauna">
        ${img(r, '202504-sauna-1', { alt: 'Дерев’яна сауна готелю', sizes: '(min-width: 900px) 25vw, 100vw' })}
        <div class="tile__body"><h3>Дві сауни</h3><p>По 5–6 осіб · 1000 грн/год, від 2 годин</p></div>
      </a>
      <a class="tile reveal" href="${r}services/#massage">
        ${img(r, '202602-getty-images-rq0bezl-vmi-unsplash-1', { alt: 'Сеанс масажу спини', sizes: '(min-width: 900px) 25vw, 100vw' })}
        <div class="tile__body"><h3>Масаж</h3><p>${MASSAGES.length} видів масажу · від 400 грн</p></div>
      </a>
      <a class="tile reveal" href="${r}services/#extras">
        ${img(r, '202309-img-9999-40', { alt: 'Гості відпочивають у джакузі', sizes: '(min-width: 900px) 25vw, 100vw' })}
        <div class="tile__body"><h3>Джакузі, чан і мангал</h3><p>Чан — 2500 грн за 2 години · мангальна зона</p></div>
      </a>
    </div>
  </div>
</section>

<section class="section section--tight" aria-labelledby="svc-h">
  <div class="container">
    ${sectionHead({ kicker: 'Послуги для гостей', title: 'Подбали про дрібниці', id: 'svc-h', align: 'center' })}
    ${servicesGrid()}
  </div>
</section>

<section class="section terms" aria-labelledby="terms-h">
  <div class="container terms__grid">
    <div class="terms__prices">
      ${eyebrow('Ціни')}
      <h2 class="h2" id="terms-h">Прозорі ціни та умови</h2>
      <p class="muted">Базовий тариф ${PRICE_PERIOD}, грн за добу.</p>
      <ul class="pricelist">
        ${prices.map((room) => `<li><a href="${r}${room.slug}/"><span class="pricelist__name">${room.name}</span><span class="pricelist__dots" aria-hidden="true"></span><span class="pricelist__val">${fmtPrice(room.price)} грн</span></a></li>`).join('')}
      </ul>
      ${includedBlock()}
      <a class="link-arrow" href="${r}prices/">Детальна таблиця цін ${icon('arrow')}</a>
    </div>
    <div class="terms__rules">
      <h3 class="h3">Правила бронювання</h3>
      ${rulesAccordion(true)}
      <h3 class="h3 terms__sub">Додатково</h3>
      ${extrasList()}
    </div>
  </div>
</section>

<section class="section section--tight gallery-teaser" aria-labelledby="gal-h">
  <div class="container">
    ${sectionHead({ kicker: 'Фото', title: 'Подивіться, як у нас', id: 'gal-h', cta: `<a class="link-arrow" href="${r}photo/">Уся галерея ${icon('arrow')}</a>` })}
    <div class="mosaic" data-gallery>
      ${galleryPick.map((n, i) => `<a class="mosaic__item mosaic__item--${i + 1}" href="${r}assets/img/${n}.webp" data-lb="home" data-w="${imgMeta(n).w}" data-h="${imgMeta(n).h}">${img(r, n, { alt: 'Фото готелю GUK', sizes: '(min-width: 900px) 33vw, 50vw' })}</a>`).join('')}
    </div>
  </div>
</section>

<section class="section location" aria-labelledby="loc-h">
  <div class="container location__grid">
    <div>
      ${eyebrow('Розташування')}
      <h2 class="h2" id="loc-h">Як нас знайти</h2>
      <p class="location__addr">${icon('pin')}<span>${SITE.address.full}</span></p>
      ${routeBlock()}
    </div>
    ${mapBlock()}
  </div>
</section>

${ctaBand(r)}
`;
}

/* ================================================================ НОМЕРИ */
export function rooms(r) {
  return `
${pageHero(r, {
  crumbs: [{ label: 'Номери', href: 'rooms/' }],
  kicker: `${ROOMS.length} варіантів розміщення`,
  title: 'Номери та котеджі',
  lead: 'Двомісні номери в готелі й котеджі, сімейні та дворівневі номери, люкс з каміном і котедж повністю — для компанії до 25 гостей. До базового тарифу входять сніданок, інтернет і паркування.',
  actions: `${bookBtn('Перевірити наявність онлайн')} ${leadBtn('Допоможіть підібрати')}`,
})}
<section class="section section--flush-top">
  <div class="container">
    <div class="rooms-toolbar">${roomFilter()}<a class="link-arrow" href="${r}prices/">Порівняти ціни ${icon('arrow')}</a></div>
    <div class="room-grid" data-filter-list>
      ${ROOMS.map((room) => roomCard(r, room, { headingLevel: 2 })).join('')}
      ${helpCard(r)}
    </div>
    <p class="note">${icon('info', 'ico--sm')} Ціни базового тарифу ${PRICE_PERIOD}. Актуальну вартість на ваші дати показує <a href="${SITE.bookingUrl}" target="_blank" rel="noopener">онлайн-бронювання</a>.</p>
  </div>
</section>
<section class="section section--soft" aria-labelledby="ro-h">
  <div class="container">
    ${sectionHead({ kicker: 'Акції', title: 'Спецпропозиції', id: 'ro-h' })}
    ${offerList(r)}
  </div>
</section>
<section class="section" aria-labelledby="rr-h">
  <div class="container">
    ${sectionHead({ kicker: 'Умови', title: 'Що варто знати до бронювання', id: 'rr-h' })}
    ${rulesGrid()}
    <div class="split-2">
      <div>${includedBlock()}</div>
      <div><h3 class="h3">Додаткові послуги</h3>${extrasList()}</div>
    </div>
  </div>
</section>
${ctaBand(r)}
`;
}

/* ================================================================ СТОРІНКА НОМЕРА */
export function room(r, room) {
  const imgs = MEDIA.rooms[room.slug];
  const all = [room.cover, ...imgs.filter((x) => x !== room.cover)];
  const others = ROOMS.filter((x) => x.slug !== room.slug);
  const similar = [...others.filter((x) => x.filter === room.filter), ...others.filter((x) => x.filter !== room.filter)].slice(0, 3);
  const shown = all.slice(0, 5);
  return `
<section class="rhero">
  <div class="container">
    ${breadcrumbs(r, [{ label: 'Номери', href: 'rooms/' }, { label: room.name, href: room.slug + '/' }])}
    <div class="rhero__head">
      <div>
        ${eyebrow(room.building === 'Котедж' ? 'Котедж' : 'Готель')}
        <h1 class="h1">${room.name}</h1>
        <p class="lead">${room.type}</p>
      </div>
      <p class="price price--lg"><span class="price__from">Базовий тариф</span><span class="price__val">${fmtPrice(room.price)}</span> <span class="price__cur">грн</span><span class="price__per">/ доба</span></p>
    </div>
    <div class="rgallery rgallery--${Math.min(shown.length, 5)}" data-gallery>
      ${shown.map((n, i) => `<a class="rgallery__item" href="${r}assets/img/${n}.webp" data-lb="room" data-w="${imgMeta(n).w}" data-h="${imgMeta(n).h}" aria-label="Відкрити фото ${i + 1} з ${all.length}">${img(r, n, { alt: `${room.name} — фото ${i + 1}`, sizes: i === 0 ? '(min-width: 900px) 50vw, 100vw' : '(min-width: 900px) 25vw, 50vw', eager: i < 3, priority: i === 0 })}${i === shown.length - 1 && all.length > shown.length ? `<span class="rgallery__more">${icon('photo')} Усі фото · ${all.length}</span>` : ''}</a>`).join('')}
      ${all.slice(shown.length).map((n, i) => `<a hidden href="${r}assets/img/${n}.webp" data-lb="room" data-w="${imgMeta(n).w}" data-h="${imgMeta(n).h}" aria-label="Фото ${shown.length + i + 1}"></a>`).join('')}
    </div>
  </div>
</section>

<section class="section section--flush-top">
  <div class="container rlayout">
    <div class="rlayout__main">
      <ul class="rspecs">
        <li>${icon('area')}<span><small>Площа</small>${room.area} м²</span></li>
        <li>${icon('door')}<span><small>Кімнат</small>${room.rooms}</span></li>
        <li>${icon('users')}<span><small>Місць</small>${guestsLabel(room)}</span></li>
        <li>${icon('bed')}<span><small>Ліжка</small>${room.beds}</span></li>
      </ul>

      <h2 class="h3">Комплектація номера</h2>
      <ul class="amen">
        ${room.amenities.map((a) => `<li>${icon('check')}<span>${a}</span></li>`).join('')}
      </ul>

      <div class="rblock">${includedBlock()}</div>

      <h2 class="h3">Правила бронювання</h2>
      ${rulesAccordion(false)}

      <h2 class="h3 rblock">Додаткові послуги</h2>
      ${extrasList()}
    </div>

    <aside class="rlayout__side">
      <div class="bookcard">
        <p class="price price--lg"><span class="price__from">Базовий тариф</span><span class="price__val">${fmtPrice(room.price)}</span> <span class="price__cur">грн</span><span class="price__per">/ доба</span></p>
        <p class="bookcard__period">Ціни ${PRICE_PERIOD}. Сніданок, Wi-Fi і паркування включено.</p>
        ${bookBtn('Забронювати онлайн', 'primary', 'btn--block btn--lg')}
        ${leadBtn('Залишити заявку на цей номер', 'outline', room.name, 'btn--block')}
        <div class="bookcard__call">
          <span>Або зателефонуйте адміністратору</span>
          ${callLink('link-phone')}
        </div>
        <ul class="bookcard__facts">
          <li>${icon('clock')}Заїзд після ${SITE.checkIn}, виїзд до ${SITE.checkOut}</li>
          <li>${icon('card')}Передоплата 30%</li>
          <li>${icon('users')}Діти до 7 років — безкоштовно</li>
        </ul>
      </div>
    </aside>
  </div>
</section>

<section class="section section--soft" aria-labelledby="other-h">
  <div class="container">
    ${sectionHead({ kicker: 'Також може сподобатись', title: 'Інші номери', id: 'other-h', cta: `<a class="link-arrow" href="${r}rooms/">Усі номери ${icon('arrow')}</a>` })}
    <div class="room-grid room-grid--3">
      ${similar.map((x) => roomCard(r, x)).join('')}
    </div>
  </div>
</section>
${ctaBand(r, { room: room.name, title: `Забронюйте ${room.name}`, text: 'Перевірте вільні дати онлайн або залиште заявку — адміністратор підтвердить наявність і вартість на ваші дати.' })}
`;
}

/* ================================================================ ЦІНИ */
export function prices(r) {
  return `
${pageHero(r, {
  crumbs: [{ label: 'Ціни', href: 'prices/' }],
  kicker: 'Базовий тариф',
  title: 'Ціни на проживання',
  lead: `Ціни ${PRICE_PERIOD}, грн за добу. До базового тарифу входять проживання, сніданок, інтернет і паркування.`,
  actions: `${bookBtn('Актуальні ціни на мої дати')} ${leadBtn('Запитати вартість')}`,
})}
<section class="section section--flush-top" aria-label="Таблиця цін">
  <div class="container">
    <div class="ptable-wrap">
      <table class="ptable">
        <caption class="sr-only">Ціни на номери, базовий тариф ${PRICE_PERIOD}</caption>
        <thead><tr><th scope="col">Номер</th><th scope="col">Площа</th><th scope="col">Місць</th><th scope="col">Ліжка</th><th scope="col" class="num">Ціна, грн</th><th scope="col"><span class="sr-only">Дія</span></th></tr></thead>
        <tbody>
          ${ROOMS.map((room) => `
          <tr>
            <th scope="row"><a class="ptable__room" href="${r}${room.slug}/">${img(r, room.cover, { alt: '', sizes: '96px' })}<span><strong>${room.name}</strong><small>${room.type}</small></span></a></th>
            <td data-label="Площа">${room.area} м²</td>
            <td data-label="Місць">${guestsLabel(room)}</td>
            <td data-label="Ліжка">${room.beds}</td>
            <td class="num" data-label="Ціна"><strong>${fmtPrice(room.price)}</strong></td>
            <td class="ptable__act"><a class="btn btn--outline btn--sm" href="${r}${room.slug}/">Детальніше</a></td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>
    <p class="note">${icon('info', 'ico--sm')} Вартість залежить від сезону та дат. Точну ціну показує <a href="${SITE.bookingUrl}" target="_blank" rel="noopener">онлайн-бронювання</a> або менеджер за телефоном <a href="tel:${SITE.phoneMain.tel}">${SITE.phoneMain.label}</a>.</p>
  </div>
</section>
<section class="section section--soft" aria-labelledby="pi-h">
  <div class="container split-2">
    <div>
      ${eyebrow('Включено')}
      <h2 class="h2" id="pi-h">Що входить у вартість</h2>
      ${includedBlock()}
      <h3 class="h3 terms__sub">Правила бронювання</h3>
      ${rulesAccordion(true)}
    </div>
    <div>
      ${eyebrow('Додатково')}
      <h2 class="h2">Додаткові послуги</h2>
      ${extrasList()}
    </div>
  </div>
</section>
<section class="section" aria-labelledby="po-h">
  <div class="container">
    ${sectionHead({ kicker: 'Акції', title: 'Як заощадити', id: 'po-h' })}
    ${offerList(r)}
  </div>
</section>
${ctaBand(r)}
`;
}

/* ================================================================ АКЦІЇ */
export function discounts(r) {
  return `
${pageHero(r, {
  crumbs: [{ label: 'Акції', href: 'discounts/' }],
  kicker: 'Спецпропозиції',
  title: 'Акції та спецпропозиції',
  lead: 'Групові тури, знижка військовим, All inclusive, оксамитовий сезон і проживання за бартером. Зателефонуйте — менеджер перерахує ваше бронювання з урахуванням акції.',
  actions: `${callLink('btn btn--primary')} ${leadBtn('Залишити заявку')}`,
})}
<section class="section section--flush-top">
  <div class="container">
    ${offerList(r, { headingLevel: 2 })}
  </div>
</section>
<section class="section section--soft" aria-labelledby="dr-h">
  <div class="container split-2">
    <div>
      ${eyebrow('Умови')}
      <h2 class="h2" id="dr-h">Правила бронювання</h2>
      ${rulesAccordion(true)}
    </div>
    <div>
      ${includedBlock()}
      <h3 class="h3 terms__sub">Додаткові послуги</h3>
      ${extrasList()}
    </div>
  </div>
</section>
${ctaBand(r)}
`;
}

/* ================================================================ ПОСЛУГИ */
export function services(r) {
  const poolImgs = ['202305-obshchaya', '202305-baseyn-3', '202305-baseyn-5', '202309-basseyn'];
  const restImgs = ['201907-restoran-2', '202007-7069e81', '202007-71cff8a8', '201907-restoran-21'];
  const saunaImgs = ['202504-sauna-1', '202504-sauna-2', '202504-sauna-3', '201907-spa-16'];
  const strip = (arr, group, label) => `<div class="strip" data-gallery>${arr.map((n, i) => `<a href="${r}assets/img/${n}.webp" data-lb="${group}" data-w="${imgMeta(n).w}" data-h="${imgMeta(n).h}">${img(r, n, { alt: `${label} — фото ${i + 1}`, sizes: '(min-width: 900px) 22vw, 45vw' })}</a>`).join('')}</div>`;
  return `
${pageHero(r, {
  crumbs: [{ label: 'Послуги', href: 'services/' }],
  kicker: 'Інфраструктура',
  title: 'Басейн, ресторан, сауна та масаж',
  lead: 'Усе для відпочинку — на території готелю: літній басейн з підігрівом і джакузі, ресторан «Guk», дві сауни, чан, масажі та мангальна зона.',
  image: '202309-img-9999-237',
  actions: `${bookBtn('Забронювати номер')} ${leadBtn('Поставити питання')}`,
})}
<nav class="subnav" aria-label="Розділи сторінки">
  <div class="container"><ul>
    <li><a href="#pool">Басейн</a></li><li><a href="#restaurant">Ресторан</a></li><li><a href="#sauna">Сауна</a></li><li><a href="#massage">Масаж</a></li><li><a href="#extras">Ціни на послуги</a></li><li><a href="#all">Усі послуги</a></li>
  </ul></div>
</nav>

<section class="section feature" id="pool" aria-labelledby="pool-h">
  <div class="container feature__grid">
    <div class="feature__text">
      ${eyebrow('Літній басейн')}
      <h2 class="h2" id="pool-h">Басейн з підігрівом і краєвидом на гори</h2>
      <p>Справді домашня атмосфера, затишні номери для відпочинку душі й смачні страви, а щоб відпочило й тіло — басейн і джакузі з підігрівом та підсвіткою. Сезон теплих посиденьок на літній терасі з прекрасним краєвидом.</p>
      <dl class="kv">
        <div><dt>Довжина</dt><dd>12 м</dd></div>
        <div><dt>Ширина</dt><dd>4 м</dd></div>
        <div><dt>Глибина</dt><dd>1,5 м</dd></div>
        <div><dt>Час роботи</dt><dd>8:00–22:00</dd></div>
      </dl>
    </div>
    <div class="feature__media">${img(r, '202309-img-9999-331', { alt: 'Басейн біля готелю GUK', sizes: '(min-width: 900px) 50vw, 100vw' })}</div>
  </div>
  <div class="container">${strip(poolImgs, 'pool', 'Літній басейн')}</div>
</section>

<section class="section section--soft feature feature--rev" id="restaurant" aria-labelledby="rest-h">
  <div class="container feature__grid">
    <div class="feature__text">
      ${eyebrow('Ресторан «Guk»')}
      <h2 class="h2" id="rest-h">Авторські страви з карпатським духом</h2>
      <p>Ресторан-кафе розташований на першому поверсі готелю. Зала оформлена в теплих тонах — простора й затишна, з автентичними українськими елементами декору. Приємна атмосфера та чудовий сервіс залишать незабутні враження.</p>
      <p>Уважний персонал допоможе обрати страву на будь-який смак. У ресторані — великий асортимент вин, міцних напоїв і коктейлів. Страви з ресторану можна замовити і в номер.</p>
    </div>
    <div class="feature__media">${img(r, '201907-restoran-19', { alt: 'Зала ресторану Guk', sizes: '(min-width: 900px) 50vw, 100vw' })}</div>
  </div>
  <div class="container">${strip(restImgs, 'rest', 'Ресторан «Guk»')}</div>
</section>

<section class="section feature" id="sauna" aria-labelledby="sauna-h">
  <div class="container feature__grid">
    <div class="feature__text">
      ${eyebrow('Сауна')}
      <h2 class="h2" id="sauna-h">Дві сауни на 5–6 осіб</h2>
      <p>Обов’язково загляньте в лазню й відчуйте ефект на собі — це один із найефективніших засобів для очищення душі та тіла.</p>
      <dl class="kv">
        <div><dt>Місткість</dt><dd>5–6 осіб</dd></div>
        <div><dt>Вартість</dt><dd>1000 грн/год</dd></div>
        <div><dt>Мінімум</dt><dd>2 години</dd></div>
      </dl>
      <details class="acc acc--inline">
        <summary><span>Чим корисна лазня</span>${icon('chevronDown')}</summary>
        <div class="acc__body"><ul class="dash">${SAUNA_BENEFITS.map((b) => `<li>${b}</li>`).join('')}</ul></div>
      </details>
    </div>
    <div class="feature__media">${img(r, '202504-sauna-3', { alt: 'Сауна готелю GUK', sizes: '(min-width: 900px) 50vw, 100vw' })}</div>
  </div>
  <div class="container">${strip(saunaImgs, 'sauna', 'Сауна')}</div>
</section>

<section class="section section--dark" id="massage" aria-labelledby="mas-h">
  <div class="container massage">
    <div class="massage__media reveal">${img(r, '202602-getty-images-rq0bezl-vmi-unsplash-1', { alt: 'Масаж', sizes: '(min-width: 900px) 40vw, 100vw' })}</div>
    <div>
      ${eyebrow('Масажі', 'eyebrow--light')}
      <h2 class="h2" id="mas-h">Масаж після активного дня</h2>
      <table class="mtable">
        <caption class="sr-only">Види масажу та ціни</caption>
        <thead><tr><th scope="col">Вид масажу</th><th scope="col">Тривалість</th><th scope="col" class="num">Ціна</th></tr></thead>
        <tbody>${MASSAGES.map((m) => `<tr><th scope="row">${m.name}</th><td>${m.time}</td><td class="num">${m.price}</td></tr>`).join('')}</tbody>
      </table>
    </div>
  </div>
</section>

<section class="section" id="extras" aria-labelledby="ex-h">
  <div class="container split-2">
    <div>
      ${eyebrow('Ціни')}
      <h2 class="h2" id="ex-h">Додаткові послуги</h2>
      <p class="muted">СПА, чан, джакузі, мангал та інше — оплачуються окремо від проживання.</p>
      ${includedBlock()}
    </div>
    ${extrasList()}
  </div>
</section>

<section class="section section--soft" id="all" aria-labelledby="all-h">
  <div class="container">
    ${sectionHead({ kicker: 'Для гостей', title: 'Послуги готелю', id: 'all-h', align: 'center' })}
    ${servicesGrid()}
    <div class="prose-cols">
      <p>Усі гості мають безкоштовний доступ до Wi-Fi. Можна замовити трансфер до садиби або в інші куточки краю — за попередньою домовленістю з персоналом.</p>
      <p>Власникам авто надається місце на стоянці. Цілодобово працює адміністратор, до якого можна звернутися з будь-яким питанням щодо перебування в готелі чи регіоні.</p>
      <p>У номер можна замовити страви з ресторану, попросити додаткове прибирання або заміну білизни. Для гостей доступна сушка одягу, а для найменших — дитяче ліжечко в номер. Є спеціальне приміщення для сушки гірськолижного спорядження.</p>
    </div>
  </div>
</section>
${ctaBand(r)}
`;
}

/* ================================================================ ФОТО */
export function photo(r) {
  const tabs = GALLERY_TABS.map((t) => ({ ...t, imgs: MEDIA.gallery[t.key] || [] }));
  return `
${pageHero(r, {
  crumbs: [{ label: 'Фото', href: 'photo/' }],
  kicker: 'Галерея',
  title: 'Фото готелю',
  lead: 'Територія та краєвиди, номери, ресторан, літній басейн і сауна — подивіться, де ви відпочиватимете.',
})}
<section class="section section--flush-top">
  <div class="container">
    <div class="tabs" role="tablist" aria-label="Розділи галереї" data-tabs>
      ${tabs.map((t, i) => `<button type="button" role="tab" id="tab-${t.id}" aria-controls="panel-${t.id}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${t.label}<span>${t.imgs.length}</span></button>`).join('')}
    </div>
    ${tabs.map((t, i) => `
    <div class="masonry" role="tabpanel" id="panel-${t.id}" aria-labelledby="tab-${t.id}"${i === 0 ? '' : ' hidden'} data-gallery>
      ${t.imgs.map((n, k) => `<a href="${r}assets/img/${n}.webp" data-lb="${t.id}" data-w="${imgMeta(n).w}" data-h="${imgMeta(n).h}" aria-label="${t.label}: фото ${k + 1}">${img(r, n, { alt: `${t.label} — фото ${k + 1}`, sizes: '(min-width: 1100px) 300px, (min-width: 700px) 33vw, 50vw', eager: i === 0 && k < 4 })}</a>`).join('')}
    </div>`).join('')}
  </div>
</section>
${ctaBand(r, { title: 'Сподобалось? Забронюйте номер' })}
`;
}

/* ================================================================ КОНТАКТИ */
export function contacts(r) {
  return `
${pageHero(r, {
  crumbs: [{ label: 'Контакти', href: 'contacts/' }],
  kicker: 'Контакти',
  title: 'Залишилися питання?',
  lead: 'Зв’яжіться з нами — ми з радістю відповімо. Адміністратор працює цілодобово.',
})}
<section class="section section--flush-top">
  <div class="container contacts">
    <div class="contacts__info">
      <div class="cblock">
        <h2 class="cblock__h">${icon('phone')}Телефони</h2>
        <ul class="phones">${SITE.phones.map((p, i) => `<li><a href="tel:${p.tel}"${i === 0 ? ' class="is-main"' : ''} data-track="call">${p.label}</a>${i === 0 ? '<span>з питань бронювання та акцій</span>' : ''}</li>`).join('')}</ul>
      </div>
      <div class="cblock">
        <h2 class="cblock__h">${icon('mail')}Email</h2>
        <p><a href="mailto:${SITE.email}">${SITE.email}</a></p>
      </div>
      <div class="cblock">
        <h2 class="cblock__h">${icon('pin')}Адреса</h2>
        <address>${SITE.address.resort},<br>${SITE.address.locality}, ${SITE.address.street}<br>${SITE.address.region}</address>
        <a class="link-arrow" href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(SITE.mapQuery)}" target="_blank" rel="noopener">Прокласти маршрут ${icon('arrowUpRight')}</a>
      </div>
      <div class="cblock">
        <h2 class="cblock__h">${icon('clock')}Заселення</h2>
        <p>Заїзд після ${SITE.checkIn}, виїзд до ${SITE.checkOut}</p>
      </div>
      <div class="cblock">
        <h2 class="cblock__h">${icon('instagram')}Соцмережі</h2>
        <p class="social social--dark"><a href="${SITE.social.instagram}" target="_blank" rel="noopener">${icon('instagram')}Instagram</a><a href="${SITE.social.tiktok}" target="_blank" rel="noopener">${icon('tiktok')}TikTok</a></p>
      </div>
    </div>
    <div class="contacts__form">
      <div class="formcard">
        ${eyebrow('Заявка')}
        <h2 class="h3">Напишіть нам — підберемо номер</h2>
        ${leadForm({ id: 'c' })}
      </div>
    </div>
  </div>
</section>
<section class="section section--soft" id="route" aria-labelledby="route-h">
  <div class="container location__grid">
    <div>
      ${eyebrow('Дорога')}
      <h2 class="h2" id="route-h">Як дістатися</h2>
      ${routeBlock()}
    </div>
    ${mapBlock()}
  </div>
</section>
`;
}

/* ================================================================ 404 */
export function notFound(r) {
  return `
<section class="section nf">
  <div class="container nf__inner">
    <p class="nf__code">404</p>
    <h1 class="h1">Сторінку не знайдено</h1>
    <p class="lead">Можливо, її перенесли. Почніть з головної або оберіть номер.</p>
    <div class="actions">${btn(r, 'На головну')} ${btn(r + 'rooms/', 'Переглянути номери', { variant: 'outline' })}</div>
  </div>
</section>`;
}
