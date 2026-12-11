/* GUK Bukovel — інтерактивність. Без залежностей. */
(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const body = document.body;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- шапка: стан при скролі, мобільна панель ----------
     Без scroll-обробника: стан відстежують IntersectionObserver-и,
     тож під час прокрутки немає жодних перерахунків розмітки. */
  const header = $('[data-header]');
  const mbar = $('[data-mbar]');
  if ('IntersectionObserver' in window) {
    if (header) {
      const sentinel = document.createElement('div');
      sentinel.setAttribute('aria-hidden', 'true');
      sentinel.style.cssText = 'position:absolute;top:0;left:0;width:1px;height:8px;pointer-events:none';
      body.prepend(sentinel);
      new IntersectionObserver(([e]) => header.classList.toggle('is-scrolled', !e.isIntersecting)).observe(sentinel);
    }
    const foot = $('.site-footer');
    if (mbar && foot) {
      // ховаємо панель, коли видно футер (щоб не перекривати контакти)
      new IntersectionObserver(([e]) => mbar.classList.toggle('is-hidden', e.isIntersecting), { rootMargin: '0px 0px -40px 0px' }).observe(foot);
    }
  } else if (header) {
    header.classList.add('is-scrolled');
  }

  /* ---------- мобільне меню ---------- */
  const mnav = $('[data-mnav]');
  const burger = $('[data-burger]');
  let lastFocus = null;
  const openMenu = () => {
    lastFocus = document.activeElement;
    mnav.hidden = false;
    requestAnimationFrame(() => mnav.classList.add('is-open'));
    burger.setAttribute('aria-expanded', 'true');
    body.style.overflow = 'hidden';
    const first = $('a, button', mnav);
    first && first.focus();
  };
  const closeMenu = () => {
    mnav.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    body.style.overflow = '';
    setTimeout(() => { mnav.hidden = true; }, reduced ? 0 : 300);
    lastFocus && lastFocus.focus();
  };
  if (mnav && burger) {
    burger.addEventListener('click', openMenu);
    $('[data-burger-close]', mnav).addEventListener('click', closeMenu);
    mnav.addEventListener('click', (e) => { if (e.target.closest('a')) closeMenu(); });
    mnav.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
      if (e.key === 'Tab') trapFocus(e, mnav);
    });
  }
  function trapFocus(e, root) {
    const f = $$('a[href], button:not([disabled]), input, select, textarea', root).filter((el) => el.offsetParent !== null);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* ---------- поява блоків ---------- */
  const reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !reduced) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    // невелика затримка для елементів в одному ряду
    reveals.forEach((el) => {
      const sibs = Array.from(el.parentElement ? el.parentElement.children : []).filter((c) => c.classList.contains('reveal'));
      const i = sibs.indexOf(el);
      if (i > 0) el.style.setProperty('--d', `${Math.min(i % 4, 3) * 0.07}s`);
      io.observe(el);
    });
  } else {
    reveals.forEach((el) => el.classList.add('is-in'));
  }

  /* ---------- фільтр номерів ---------- */
  $$('[data-filter-group]').forEach((group) => {
    const section = group.closest('section');
    const list = $('[data-filter-list]', section);
    if (!list) return;
    group.addEventListener('click', (e) => {
      const b = e.target.closest('[data-filter-btn]');
      if (!b) return;
      const id = b.dataset.filterBtn;
      $$('[data-filter-btn]', group).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      $$('.room-card', list).forEach((card) => {
        const show = id === 'all' || card.dataset.filter === id || card.dataset.filter === '*';
        card.classList.toggle('is-hidden', !show);
        if (show) card.classList.add('is-in');
      });
    });
  });

  /* ---------- вкладки галереї ---------- */
  $$('[data-tabs]').forEach((tabs) => {
    const btns = $$('[role="tab"]', tabs);
    const select = (b, focus) => {
      btns.forEach((x) => {
        const on = x === b;
        x.setAttribute('aria-selected', String(on));
        x.tabIndex = on ? 0 : -1;
        document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
      });
      focus && b.focus();
    };
    tabs.addEventListener('click', (e) => { const b = e.target.closest('[role="tab"]'); b && select(b); });
    tabs.addEventListener('keydown', (e) => {
      const i = btns.indexOf(document.activeElement);
      if (i < 0) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); select(btns[(i + 1) % btns.length], true); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); select(btns[(i - 1 + btns.length) % btns.length], true); }
    });
  });

  /* ---------- підменю на сторінці послуг: активний пункт ---------- */
  const subnav = $('.subnav');
  if (subnav && 'IntersectionObserver' in window) {
    const links = $$('a', subnav);
    const map = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
    const so = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          links.forEach((l) => l.classList.remove('is-active'));
          const a = map.get(en.target.id);
          if (a) {
            a.classList.add('is-active');
            // прокручуємо лише горизонтальний список, не сторінку
            const ul = a.parentElement.parentElement;
            const left = a.offsetLeft;
            if (left < ul.scrollLeft || left + a.offsetWidth > ul.scrollLeft + ul.clientWidth) ul.scrollTo({ left: Math.max(0, left - 16), behavior: 'smooth' });
          }
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    map.forEach((_, id) => { const s = document.getElementById(id); s && so.observe(s); });
  }

  /* ---------- лайтбокс ---------- */
  const lb = $('[data-lightbox-root]');
  if (lb) {
    const lbImg = $('[data-lb-img]', lb);
    const lbCap = $('[data-lb-cap]', lb);
    let items = [], idx = 0, opener = null;
    const show = (i) => {
      idx = (i + items.length) % items.length;
      const a = items[idx];
      const im = $('img', a);
      lbImg.style.opacity = '0';
      lbImg.onload = () => { lbImg.style.opacity = '1'; };
      lbImg.src = a.getAttribute('href');
      lbImg.alt = (im && im.alt) || '';
      if (a.dataset.w) { lbImg.width = a.dataset.w; lbImg.height = a.dataset.h; }
      lbCap.textContent = `${idx + 1} / ${items.length}`;
      // попереднє завантаження сусідніх
      [1, -1].forEach((d) => { const n = items[(idx + d + items.length) % items.length]; if (n) { const p = new Image(); p.src = n.getAttribute('href'); } });
    };
    const open = (a) => {
      opener = a;
      const group = a.dataset.lb;
      items = $$(`[data-lb="${group}"]`);
      lb.hidden = false;
      requestAnimationFrame(() => lb.classList.add('is-open'));
      body.style.overflow = 'hidden';
      show(items.indexOf(a));
      $('[data-lb-close]', lb).focus();
    };
    const close = () => {
      lb.classList.remove('is-open');
      body.style.overflow = '';
      setTimeout(() => { lb.hidden = true; lbImg.removeAttribute('src'); }, 200);
      opener && opener.focus();
    };
    document.addEventListener('click', (e) => {
      const a = e.target.closest('[data-lb]');
      if (!a) return;
      e.preventDefault();
      open(a);
    });
    $('[data-lb-close]', lb).addEventListener('click', close);
    $('[data-lb-prev]', lb).addEventListener('click', () => show(idx - 1));
    $('[data-lb-next]', lb).addEventListener('click', () => show(idx + 1));
    lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
    lb.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') show(idx + 1);
      else if (e.key === 'ArrowLeft') show(idx - 1);
      else if (e.key === 'Tab') trapFocus(e, lb);
    });
    let x0 = null;
    lb.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 45) show(idx + (dx < 0 ? 1 : -1));
      x0 = null;
    });
  }

  /* ---------- карта: завантаження за кліком ---------- */
  $$('[data-map]').forEach((m) => {
    const frame = $('iframe', m);
    const load = () => { if (frame.dataset.src) { m.classList.add('is-loading'); frame.addEventListener('load', () => m.classList.add('is-loaded'), { once: true }); frame.src = frame.dataset.src; delete frame.dataset.src; } };
    // карта вантажиться лише за кліком: важкий iframe не гальмує прокрутку
    $('[data-map-load]', m).addEventListener('click', load);
  });

  /* ---------- дати: мінімум сьогодні, виїзд після заїзду ---------- */
  const iso = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const today = iso(new Date());
  const linkDates = (root) => {
    const inp = $('[data-date="in"]', root), out = $('[data-date="out"]', root);
    if (!inp || !out) return;
    inp.min = today;
    out.min = today;
    inp.addEventListener('change', () => {
      if (!inp.value) return;
      const next = new Date(inp.value); next.setDate(next.getDate() + 1);
      out.min = iso(next);
      if (!out.value || out.value <= inp.value) out.value = iso(next);
    });
  };
  $$('form').forEach(linkDates);

  /* ---------- модальне вікно заявки ---------- */
  const modal = $('[data-modal]');
  const modalForm = modal && $('form', modal);
  const openModal = (prefill = {}) => {
    if (!modal) return;
    resetForm(modalForm);
    Object.entries(prefill).forEach(([k, v]) => { const el = modalForm.elements[k]; if (el && v) el.value = v; });
    const inp = modalForm.elements.checkin;
    if (inp && inp.value) inp.dispatchEvent(new Event('change'));
    if (prefill.checkout) modalForm.elements.checkout.value = prefill.checkout;
    if (typeof modal.showModal === 'function') modal.showModal(); else modal.setAttribute('open', '');
    body.style.overflow = 'hidden';
    const focusEl = prefill.checkin ? modalForm.elements.name : modalForm.elements.checkin;
    setTimeout(() => focusEl && focusEl.focus(), 50);
  };
  if (modal) {
    modal.addEventListener('close', () => { body.style.overflow = ''; });
    $('[data-modal-close]', modal).addEventListener('click', () => modal.close());
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.close(); });
  }
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-lead]');
    if (!t) return;
    e.preventDefault();
    if (mnav && !mnav.hidden) closeMenu();
    openModal({ room: t.dataset.room || '' });
  });

  // Швидка форма в hero → модальне вікно з датами
  const quick = $('[data-quick]');
  if (quick) {
    quick.addEventListener('submit', (e) => {
      e.preventDefault();
      const f = quick.elements;
      openModal({ checkin: f.checkin.value, checkout: f.checkout.value, guests: f.guests.value });
    });
  }

  /* ---------- валідація та відправка форм ---------- */
  const phoneOk = (v) => v.replace(/\D/g, '').length >= 10;
  const setErr = (el, msg) => {
    const field = el.closest('.field');
    if (!field) return;
    field.classList.toggle('is-invalid', !!msg);
    let err = $('.field__err', field);
    if (msg) {
      if (!err) { err = document.createElement('span'); err.className = 'field__err'; err.id = el.id + '-err'; field.appendChild(err); }
      err.textContent = msg;
      el.setAttribute('aria-invalid', 'true');
      el.setAttribute('aria-describedby', err.id);
    } else {
      err && err.remove();
      el.removeAttribute('aria-invalid');
      el.removeAttribute('aria-describedby');
    }
  };
  const validate = (form) => {
    let firstBad = null;
    const f = form.elements;
    const checks = [
      [f.checkin, !f.checkin.value ? 'Оберіть дату заїзду' : ''],
      [f.checkout, !f.checkout.value ? 'Оберіть дату виїзду' : (f.checkin.value && f.checkout.value <= f.checkin.value ? 'Виїзд має бути пізніше заїзду' : '')],
      [f.name, f.name.value.trim().length < 2 ? 'Вкажіть ваше ім’я' : ''],
      [f.phone, !phoneOk(f.phone.value) ? 'Вкажіть номер телефону' : ''],
    ];
    checks.forEach(([el, msg]) => { if (!el) return; setErr(el, msg); if (msg && !firstBad) firstBad = el; });
    return firstBad;
  };
  function resetForm(form) {
    if (!form) return;
    form.classList.remove('is-done', 'is-sending');
    const st = $('.lead-form__status', form);
    st.textContent = ''; st.className = 'lead-form__status';
    $$('.field', form).forEach((fd) => { const el = $('input,select,textarea', fd); el && setErr(el, ''); });
  }
  // Маска телефону: +38 (0XX) XXX-XX-XX
  const fmtPhone = (v) => {
    let d = v.replace(/\D/g, '');
    if (d.startsWith('38')) d = d.slice(2);
    if (d.startsWith('00')) d = d.slice(1);
    if (!d) return v.trim().startsWith('+') ? '+38 (' : '';
    if (d[0] !== '0') d = '0' + d;
    d = d.slice(0, 10);
    let out = '+38 (' + d.slice(0, 3);
    if (d.length >= 3) out += ') ' + d.slice(3, 6);
    if (d.length >= 6) out += '-' + d.slice(6, 8);
    if (d.length >= 8) out += '-' + d.slice(8, 10);
    return out;
  };

  $$('[data-lead-form]').forEach((form) => {
    const phone = form.elements.phone;
    phone.addEventListener('input', () => {
      const f = fmtPhone(phone.value);
      if (f !== phone.value) phone.value = f;
      if (phone.closest('.is-invalid') && phoneOk(phone.value)) setErr(phone, '');
    });
    phone.addEventListener('blur', () => { if (phone.value.replace(/\D/g, '').length <= 3) phone.value = ''; });
    $$('input,select', form).forEach((el) => el.addEventListener('change', () => { if (el.closest('.is-invalid')) validate(form); }));

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const bad = validate(form);
      if (bad) { bad.focus(); return; }
      if (form.elements._honey && form.elements._honey.value) return;
      const st = $('.lead-form__status', form);
      const data = Object.fromEntries(new FormData(form).entries());
      delete data._honey;
      const fmt = (d) => d ? d.split('-').reverse().join('.') : '';
      const payload = {
        _subject: `Заявка з сайту GUK: ${fmt(data.checkin)}–${fmt(data.checkout)}, ${data.guests} гост.`,
        'Ім’я': data.name,
        'Телефон': data.phone,
        'Заїзд': fmt(data.checkin),
        'Виїзд': fmt(data.checkout),
        'Гостей': data.guests,
        'Номер': data.room || 'Допомогти підібрати',
        'Побажання': data.message || '—',
        'Сторінка': location.href,
        _template: 'table',
        _captcha: 'false',
      };
      form.classList.add('is-sending');
      st.className = 'lead-form__status';
      st.textContent = 'Надсилаємо заявку…';
      const endpoint = body.dataset.endpoint;
      let ok = false;
      try {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 12000);
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
          signal: ctrl.signal,
        });
        clearTimeout(timer);
        ok = res.ok;
      } catch (_) { ok = false; }
      form.classList.remove('is-sending');
      if (ok) {
        form.classList.add('is-done');
        st.classList.add('is-ok');
        st.innerHTML = `Дякуємо, ${escapeHtml(data.name)}! Заявку отримано — адміністратор зв’яжеться з вами за номером ${escapeHtml(data.phone)}.`;
        window.dataLayer && window.dataLayer.push({ event: 'lead_submit', room: data.room || '' });
      } else {
        // запасний шлях: лист через поштовий клієнт + телефон
        const mailBody = Object.entries(payload).filter(([k]) => !k.startsWith('_')).map(([k, v]) => `${k}: ${v}`).join('\n');
        const mail = `mailto:guk.polyanica@gmail.com?subject=${encodeURIComponent(payload._subject)}&body=${encodeURIComponent(mailBody)}`;
        st.classList.add('is-err');
        st.innerHTML = `Не вдалося надіслати заявку автоматично. <a href="${mail}">Надішліть її листом</a> або зателефонуйте: <a href="tel:+380988270243">+38 (098) 827-02-43</a>.`;
      }
    });
  });
  function escapeHtml(s) { return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

  /* ---------- рік у футері ---------- */
  $$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
})();
