/* ============================================================
   YN CARS — interactivity
   ============================================================ */
(function () {
  'use strict';

  /* ---------- Palettes per category ---------- */
  const PALETTES = {
    'Sports Cars':   ['#0a0a0a', '#c9a84c', '#7a1f2b', '#2b3a55', '#e7e7e7'],
    'SUVs':          ['#0a0a0a', '#c9a84c', '#1f3a2e', '#3a3a3a', '#5b6770'],
    'Pickup Trucks': ['#0a0a0a', '#c9a84c', '#4a3520', '#2b2b2b', '#6b7280']
  };
  const ICONS = { 'Sports Cars': '🏎️', 'SUVs': '🚙', 'Pickup Trucks': '🛻' };

  /* ---------- Full 25-model lineup ----------
     stat2 = the category-relevant headline spec */
  const CARS = [
    // ── SPORTS CARS (8) ──
    { cat: 'Sports Cars', name: 'Ferrari 296 GTB',        type: 'Plug-in Hybrid Berlinetta', engine: 'V6 Hybrid',       power: '830 HP',  stat2Label: '0–100', stat2: '2.9s', price: '$322,000', badge: 'Hybrid',
      blurb: 'The plug-in V6 revolution from Maranello — 830 HP of hybrid fury and pure Ferrari theatre.' },
    { cat: 'Sports Cars', name: 'Ferrari Roma',           type: 'Grand Tourer',           engine: 'V8 Twin-Turbo',      power: '620 HP',  stat2Label: '0–100', stat2: '3.4s', price: '$222,000', badge: '',
      blurb: 'La Nuova Dolce Vita. A front-engined V8 grand tourer of timeless, understated Italian elegance.' },
    { cat: 'Sports Cars', name: 'Lamborghini Huracan EVO',type: 'V10 Supercar',           engine: 'V10',                power: '640 HP',  stat2Label: '0–100', stat2: '2.9s', price: '$261,000', badge: '',
      blurb: 'The last naturally aspirated V10 bull — razor-sharp, savage, unmistakably Lamborghini.' },
    { cat: 'Sports Cars', name: 'Lamborghini Revuelto',   type: 'V12 Hybrid Flagship',    engine: 'V12 Hybrid',         power: '1001 HP', stat2Label: '0–100', stat2: '2.5s', price: '$600,000', badge: 'Flagship',
      blurb: 'The V12 reborn as a 1001 HP plug-in hybrid flagship — the future of Sant Agata, unleashed.' },
    { cat: 'Sports Cars', name: 'Mazda MX-5 Miata',       type: 'Roadster',               engine: '2.0L',               power: '181 HP',  stat2Label: '0–100', stat2: '6.5s', price: '$32,000',  badge: '',
      blurb: 'Jinba ittai, horse and rider as one — the purest, lightest roadster money can buy.' },
    { cat: 'Sports Cars', name: 'Toyota GR Supra',        type: 'Sport Coupe',            engine: '3.0L Turbo',         power: '382 HP',  stat2Label: '0–100', stat2: '4.1s', price: '$56,000',  badge: '',
      blurb: 'A legend reborn. Turbocharged inline power and rear-drive balance built for the corner.' },
    { cat: 'Sports Cars', name: 'Toyota GR86',            type: 'Sport Coupe',            engine: '2.4L',               power: '228 HP',  stat2Label: '0–100', stat2: '6.3s', price: '$31,000',  badge: '',
      blurb: 'Lightweight, boxer-powered and endlessly playful — the affordable purist sports coupe.' },
    { cat: 'Sports Cars', name: 'Ford Mustang GT500',     type: 'Muscle Coupe',           engine: 'V8 Supercharged',    power: '760 HP',  stat2Label: '0–100', stat2: '3.3s', price: '$79,000',  badge: '',
      blurb: 'Supercharged American muscle at its most ferocious — 760 HP of thunderous attitude.' },

    // ── LUXURY SUVs (9) ──
    { cat: 'SUVs', name: 'Lamborghini Urus',        type: 'Super SUV',              engine: 'V8 Twin-Turbo',  power: '657 HP', stat2Label: '0–100', stat2: '3.5s', price: '$229,000', badge: '',
      blurb: 'The first Super SUV — twin-turbo V8 savagery with genuine everyday usability.' },
    { cat: 'SUVs', name: 'Ferrari Purosangue',      type: 'Luxury Performance SUV', engine: 'V12',            power: '715 HP', stat2Label: '0–100', stat2: '3.3s', price: '$398,000', badge: 'V12',
      blurb: 'The first four-door, four-seat Ferrari — thoroughbred V12 performance, zero compromise.' },
    { cat: 'SUVs', name: 'Toyota Land Cruiser 300', type: 'Full-Size SUV',          engine: 'V6 Twin-Turbo',  power: '415 HP', stat2Label: '0–100', stat2: '6.7s', price: '$85,000',  badge: '',
      blurb: 'Legendary go-anywhere capability, now with twin-turbo V6 refinement and luxury.' },
    { cat: 'SUVs', name: 'Toyota RAV4 Premium',     type: 'Compact Hybrid SUV',     engine: '2.5L Hybrid',    power: '219 HP', stat2Label: '0–100', stat2: '7.8s', price: '$42,000',  badge: 'Hybrid',
      blurb: 'Efficient, effortless and endlessly capable — the hybrid SUV that does it all.' },
    { cat: 'SUVs', name: 'Mitsubishi Outlander PHEV', type: 'Plug-in Hybrid SUV',   engine: 'Plug-in Hybrid', power: '248 HP', stat2Label: '0–100', stat2: '8.1s', price: '$38,000',  badge: 'PHEV',
      blurb: 'Plug-in versatility with Super All-Wheel Control — silent EV miles, then seamless hybrid range.' },
    { cat: 'SUVs', name: 'Mitsubishi Pajero Sport', type: 'Mid-Size SUV',           engine: '2.4L Diesel',    power: '181 HP', stat2Label: '0–100', stat2: '9.5s', price: '$35,000',  badge: '',
      blurb: 'A rugged diesel workhorse with genuine off-road pedigree and dependable comfort.' },
    { cat: 'SUVs', name: 'Ford Explorer Platinum',  type: 'Full-Size SUV',          engine: '3.0L EcoBoost',  power: '365 HP', stat2Label: '0–100', stat2: '5.5s', price: '$58,000',  badge: '',
      blurb: 'Three rows of EcoBoost-powered luxury, engineered for the modern family adventure.' },
    { cat: 'SUVs', name: 'Ford Bronco Wildtrack',   type: 'Off-Road SUV',           engine: '2.7L EcoBoost',  power: '330 HP', stat2Label: '0–100', stat2: '6.1s', price: '$52,000',  badge: '',
      blurb: 'Built wild — EcoBoost torque and serious trail hardware for the untamed weekend.' },
    { cat: 'SUVs', name: 'Mazda CX-90',             type: 'Three-Row SUV',          engine: '3.3L Turbo',     power: '340 HP', stat2Label: '0–100', stat2: '6.0s', price: '$48,000',  badge: '',
      blurb: 'The Mazda flagship — turbocharged inline-six power and premium craftsmanship for six.' },

    // ── LUXURY PICKUP TRUCKS (8) ──
    { cat: 'Pickup Trucks', name: 'Ford F-150 Raptor R',    type: 'High-Performance Pickup', engine: 'V8 Supercharged', power: '700 HP', stat2Label: '0–100', stat2: '4.5s',  price: '$109,000', badge: 'Performance',
      blurb: 'The apex predator of the desert — a 700 HP supercharged V8 in the toughest F-150 yet.' },
    { cat: 'Pickup Trucks', name: 'Ford Ranger Wildtrak',   type: 'Mid-Size Pickup',        engine: '2.0L Turbo',      power: '213 HP', stat2Label: '0–100', stat2: '9.2s',  price: '$38,000',  badge: '',
      blurb: 'Adventure-ready and turbo-efficient — the mid-size pickup built to roam.' },
    { cat: 'Pickup Trucks', name: 'Ford F-150 Limited',     type: 'Full-Size Pickup',       engine: '3.5L EcoBoost',   power: '450 HP', stat2Label: '0–100', stat2: '5.5s',  price: '$72,000',  badge: '',
      blurb: 'The best-selling truck at its most luxurious — EcoBoost muscle meets executive comfort.' },
    { cat: 'Pickup Trucks', name: 'Toyota Hilux GR Sport',  type: 'Mid-Size Pickup',        engine: '2.8L Diesel',     power: '204 HP', stat2Label: '0–100', stat2: '9.8s',  price: '$45,000',  badge: '',
      blurb: 'Indestructible reputation, GR-tuned attitude — the diesel workhorse with a sporting edge.' },
    { cat: 'Pickup Trucks', name: 'Toyota Tundra TRD Pro',  type: 'Full-Size Pickup',       engine: '3.5L Twin-Turbo', power: '389 HP', stat2Label: '0–100', stat2: '5.8s',  price: '$65,000',  badge: '',
      blurb: 'Twin-turbo V6 power and off-road hardware — a full-size pickup ready for anything.' },
    { cat: 'Pickup Trucks', name: 'Mitsubishi Strada GT',   type: 'Mid-Size Pickup',        engine: '2.4L Diesel',     power: '181 HP', stat2Label: '0–100', stat2: '10.2s', price: '$32,000',  badge: '',
      blurb: 'Bold styling and diesel dependability — the mid-size pickup built for work and weekend.' },
    { cat: 'Pickup Trucks', name: 'Mazda BT-50 Thunder',    type: 'Mid-Size Pickup',        engine: '3.0L Diesel',     power: '190 HP', stat2Label: '0–100', stat2: '9.5s',  price: '$35,000',  badge: '',
      blurb: 'Refined diesel torque with Mazda design flair — a pickup that feels like an SUV.' },
    { cat: 'Pickup Trucks', name: 'Ford Maverick Tremor',   type: 'Compact Pickup',         engine: '2.0L EcoBoost',   power: '250 HP', stat2Label: '0–100', stat2: '7.1s',  price: '$42,000',  badge: '',
      blurb: 'Compact, clever and off-road capable — the right-sized EcoBoost pickup for city and trail.' }
  ];

  // Verified free Unsplash car photos (dark/moody), one per model, in lineup order.
  // Each card also falls back to the category icon if an image ever fails to load.
  const PHOTOS = [
    // Sports Cars (8)
    '1503376780353-7e6692767b70', '1552519507-da3b142c6e3d', '1583121274602-3e2820c69888',
    '1494976388531-d1058494cdd8', '1503736334956-4c8f8e92946d', '1517524008697-84bbe3c3fd98',
    '1526726538690-5cbf956ae2fd', '1555215695-3004980ad54e',
    // Luxury SUVs (9)
    '1519641471654-76ce0107ad1b', '1533473359331-0135ef1b58bf', '1568605117036-5fe5e7bab0b7',
    '1606664515524-ed2f786a0bd6', '1605559424843-9e4c228bf1c2', '1544636331-e26879cd4d9b',
    '1580273916550-e323be2ae537', '1502877338535-766e1452684a', '1553440569-bcc63803a83d',
    // Luxury Pickup Trucks (8)
    '1558618666-fcd25c85cd64', '1605893477799-b99e3b8b93fe', '1544620347-c4fd4a3d5957',
    '1611016186353-9af58c69a533', '1580414057403-c5f451f30e1c',
    // last 3 → Honda Civic Type R (dark/moody), per request
    '1594070319944-7c0cbebb6f58', '1570303278489-041bd897a873', '1605816988069-b11383b50717'
  ];
  const photoUrl = (id, w) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;

  // Local studio photos, mapped by exact model name. Folder names contain spaces,
  // so they are URL-encoded (%20) for use in an <img src>.
  const LOCAL = {
    // Sports car folder (6 of 8 supplied)
    'Ferrari 296 GTB':          'Sports%20car/ferrari-296-gtb.png',
    'Ferrari Roma':             'Sports%20car/ferrari-roma.png',
    'Lamborghini Revuelto':     'Sports%20car/lamborghini-revuelto.png',
    'Mazda MX-5 Miata':         'Sports%20car/mazda-mx5-miata.png',
    'Toyota GR Supra':          'Sports%20car/toyota-gr-supra.png',
    'Toyota GR86':              'Sports%20car/toyota-gr86.png',
    'Ford Mustang GT500':       'Sports%20car/ford-mustang-gt500.png',
    // SUV cars folder (all 9)
    'Lamborghini Urus':         'SUV%20cars/lamborghini-urus.png',
    'Ferrari Purosangue':       'SUV%20cars/ferrari-purosangue.png',
    'Toyota Land Cruiser 300':  'SUV%20cars/toyota-land-cruiser-300.png',
    'Toyota RAV4 Premium':      'SUV%20cars/toyota-rav4-premium.png',
    'Mitsubishi Outlander PHEV':'SUV%20cars/mitsubishi-outlander-phev.png',
    'Mitsubishi Pajero Sport':  'SUV%20cars/mitsubishi-pajero-sport.png',
    'Ford Explorer Platinum':   'SUV%20cars/ford-explorer-platinum.png',
    'Ford Bronco Wildtrack':    'SUV%20cars/ford-bronco-wildtrack.png',
    'Mazda CX-90':              'SUV%20cars/mazda-cx90.png',
    // Pick up folder (all 8)
    'Ford F-150 Raptor R':      'Pick%20up/ford-f150-raptor-r.png',
    'Ford Ranger Wildtrak':     'Pick%20up/ford-ranger-wildtrak.png',
    'Ford F-150 Limited':       'Pick%20up/ford-f150-limited.png',
    'Toyota Hilux GR Sport':    'Pick%20up/toyota-hilux-gr-sport.png',
    'Toyota Tundra TRD Pro':    'Pick%20up/toyota-tundra-trd-pro.png',
    'Mitsubishi Strada GT':     'Pick%20up/mitsubishi-strada-gt.png',
    'Mazda BT-50 Thunder':      'Pick%20up/mazda-bt50-thunder.png',
    'Ford Maverick Tremor':     'Pick%20up/ford-maverick-tremor.png'
  };

  // enrich with icon + palette + photo. Prefer the local studio photo matched to
  // the exact model name; fall back to the Unsplash photo where none was supplied.
  CARS.forEach((c, i) => {
    c.icon = ICONS[c.cat];
    c.colors = PALETTES[c.cat];
    const local = LOCAL[c.name];
    c.img = local || photoUrl(PHOTOS[i], 800);
    c.imgLarge = local || photoUrl(PHOTOS[i], 1200);
  });

  const FEATURES = [
    { icon: '🛡️', title: 'Premium Warranty', text: 'Full 5-year comprehensive coverage on every YN vehicle.' },
    { icon: '⚙️', title: 'Custom Build', text: 'Configure your dream car from the ground up — bespoke interior, exterior, and performance.' },
    { icon: '🤍', title: 'White Glove Delivery', text: 'Delivered to your door with a full onboarding and handover ceremony.' },
    { icon: '📞', title: '24/7 Concierge', text: 'A dedicated support line for every owner — roadside, maintenance, and more.' }
  ];

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  /* ---------- Render car cards ---------- */
  const carsEl = $('#cars');
  function cardHTML(car, i) {
    return `
      <article class="card reveal" data-category="${car.cat}" data-index="${i}" style="--d:${(i % 8) * 0.06}s">
        <div class="card__media">
          ${car.badge ? `<span class="card__badge">${car.badge}</span>` : ''}
          <span class="card__cat">${car.cat}</span>
          <span class="card__silhouette">${car.icon}</span>
          <img class="card__photo" src="${car.img}" alt="${car.name}" loading="lazy" onerror="this.remove()" />
        </div>
        <div class="card__body">
          <span class="card__type">${car.type}</span>
          <h3 class="card__name">${car.name}</h3>
          <div class="card__specs">
            <div><span class="k">Power</span><span class="v">${car.power}</span></div>
            <div><span class="k">${car.stat2Label}</span><span class="v">${car.stat2}</span></div>
            <div><span class="k">Engine</span><span class="v">${car.engine.split(' ')[0]}</span></div>
          </div>
          <div class="card__foot">
            <span class="card__price">${car.price}</span>
            <span class="card__link">View Details →</span>
          </div>
        </div>
      </article>`;
  }
  carsEl.innerHTML = CARS.map(cardHTML).join('');

  /* ---------- Render features ---------- */
  $('#features').innerHTML = FEATURES.map((f, i) => `
    <div class="feature reveal" style="--d:${i * 0.08}s">
      <div class="feature__icon">${f.icon}</div>
      <h3>${f.title}</h3>
      <p>${f.text}</p>
    </div>`).join('');

  /* ---------- Populate contact dropdown (grouped) ---------- */
  const modelSelect = $('#model');
  if (modelSelect) {
    ['Sports Cars', 'SUVs', 'Pickup Trucks'].forEach(cat => {
      const group = document.createElement('optgroup');
      group.label = cat;
      CARS.filter(c => c.cat === cat).forEach(c => {
        const opt = document.createElement('option');
        opt.textContent = c.name;
        group.appendChild(opt);
      });
      modelSelect.appendChild(group);
    });
  }

  /* ---------- Filters + results count ---------- */
  const resultsCount = $('#resultsCount');
  function updateCount(filter) {
    const shown = filter === 'all' ? CARS.length : CARS.filter(c => c.cat === filter).length;
    const label = filter === 'all' ? 'all categories' : filter;
    resultsCount.innerHTML = `Showing <b>${shown}</b> of ${CARS.length} models — ${label}`;
  }
  updateCount('all');

  $('#filters').addEventListener('click', (e) => {
    const btn = e.target.closest('.filter');
    if (!btn) return;
    $$('.filter').forEach(b => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    const f = btn.dataset.filter;
    $$('.card', carsEl).forEach(card => {
      card.style.display = (f === 'all' || card.dataset.category === f) ? '' : 'none';
    });
    updateCount(f);
  });

  /* ---------- Car detail modal ---------- */
  const modal = $('#modal');
  const modalBody = $('#modalBody');

  function openModal(i) {
    const car = CARS[i];
    modalBody.innerHTML = `
      <div class="modal__media">
        <span class="modal__icon">${car.icon}</span>
        <img class="modal__photo" src="${car.imgLarge}" alt="${car.name}" onerror="this.remove()" />
      </div>
      <div class="modal__content">
        <span class="card__type">${car.cat} · ${car.type}</span>
        <h3>${car.name}</h3>
        <div class="modal__price">${car.price}</div>
        <p class="section__sub" style="text-align:left;margin:0 0 24px">${car.blurb}</p>
        <div class="spec-grid">
          <div><div class="k">Type</div><div class="v">${car.type}</div></div>
          <div><div class="k">Engine</div><div class="v">${car.engine}</div></div>
          <div><div class="k">Power</div><div class="v">${car.power}</div></div>
          <div><div class="k">${car.stat2Label}</div><div class="v">${car.stat2}</div></div>
        </div>
        <div class="colors">
          <span>Colors</span>
          ${car.colors.map(c => `<span class="swatch" style="background:${c}" title="${c}"></span>`).join('')}
        </div>
        <div class="modal__actions">
          <a href="#contact" class="btn" data-close>Reserve This Model</a>
          <a href="#contact" class="btn btn--ghost" data-close>Enquire</a>
        </div>
      </div>`;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  carsEl.addEventListener('click', (e) => {
    const card = e.target.closest('.card');
    if (card) openModal(Number(card.dataset.index));
  });
  modal.addEventListener('click', (e) => { if (e.target.closest('[data-close]')) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  /* ---------- Nav: scroll state + mobile toggle ---------- */
  const nav = $('#nav');
  const navLinks = $('#navLinks');
  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 40);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  $('#navToggle').addEventListener('click', () => navLinks.classList.toggle('is-open'));
  navLinks.addEventListener('click', (e) => { if (e.target.tagName === 'A') navLinks.classList.remove('is-open'); });

  /* ---------- Stats counter (on view) ---------- */
  const statObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseFloat(el.dataset.count);
      const decimals = parseInt(el.dataset.decimals || '0', 10);
      const prefix = el.dataset.prefix || '';
      const suffix = el.dataset.suffix || '';
      const start = performance.now();
      const dur = 1600;
      const tick = (now) => {
        const p = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = target * eased;
        el.textContent = prefix + val.toFixed(decimals) + (p === 1 ? suffix : '');
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      obs.unobserve(el);
    });
  }, { threshold: 0.5 });
  $$('.stat__num').forEach(el => statObserver.observe(el));

  /* ---------- Reveal-on-scroll for cards/features ---------- */
  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animationPlayState = 'running';
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  $$('#cars .reveal, #features .reveal').forEach(el => {
    el.style.animationPlayState = 'paused';
    revealObserver.observe(el);
  });

  /* ---------- Contact form ---------- */
  const form = $('#contactForm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;
    ['name', 'email'].forEach(id => {
      const input = $('#' + id);
      const field = input.closest('.field');
      const ok = input.value.trim() && (id !== 'email' || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(input.value));
      field.classList.toggle('invalid', !ok);
      if (!ok) valid = false;
    });
    if (!valid) return;
    $('#formNote').hidden = false;
    form.querySelector('button[type="submit"]').textContent = 'Request Sent ✓';
    form.reset();
  });

  /* ---------- Year ---------- */
  $('#year').textContent = new Date().getFullYear();

  /* ============================================================
     ADDED FEATURES
     ============================================================ */
  const priceNum = c => parseInt(c.price.replace(/[^0-9]/g, ''), 10);
  const fmtPrice = n => '$' + n.toLocaleString('en-US');
  const emailOk = v => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v);

  /* ---------- 9. Loading screen ---------- */
  const loader = $('#loader');
  if (loader) {
    setTimeout(() => {
      loader.classList.add('is-hidden');
      setTimeout(() => loader.remove(), 900);
    }, 2500);
  }

  /* ---------- 6. Dark / Light mode ---------- */
  const root = document.documentElement;
  const themeToggle = $('#themeToggle');
  const themeIcon = themeToggle && themeToggle.querySelector('.theme-toggle__icon');
  function applyTheme(mode) {
    if (mode === 'light') { root.setAttribute('data-theme', 'light'); if (themeIcon) themeIcon.textContent = '☀'; }
    else { root.removeAttribute('data-theme'); if (themeIcon) themeIcon.textContent = '☾'; }
  }
  applyTheme(localStorage.getItem('yn-theme') === 'light' ? 'light' : 'dark');
  if (themeToggle) themeToggle.addEventListener('click', () => {
    const nowLight = root.getAttribute('data-theme') !== 'light';
    applyTheme(nowLight ? 'light' : 'dark');
    localStorage.setItem('yn-theme', nowLight ? 'light' : 'dark');
  });

  /* ---------- 5. Price calculator ---------- */
  const priceRange = $('#priceRange');
  if (priceRange) {
    const calcValue = $('#calcValue');
    const calcResults = $('#calcResults');
    const calcCount = $('#calcCount');
    const min = +priceRange.min, max = +priceRange.max;
    function renderCalc() {
      const cap = +priceRange.value;
      calcValue.textContent = fmtPrice(cap);
      const pct = ((cap - min) / (max - min)) * 100;
      priceRange.style.background = `linear-gradient(90deg, var(--gold) ${pct}%, var(--border-gold) ${pct}%)`;
      const matches = CARS.filter(c => priceNum(c) <= cap).sort((a, b) => priceNum(b) - priceNum(a));
      calcCount.innerHTML = `<b>${matches.length}</b> of ${CARS.length} models within budget`;
      calcResults.innerHTML = matches.map(c => `
        <div class="mini">
          <span class="mini__cat">${c.cat}</span>
          <span class="mini__name">${c.name}</span>
          <span class="mini__meta">${c.power} · ${c.engine}</span>
          <span class="mini__price">${c.price}</span>
        </div>`).join('');
    }
    priceRange.addEventListener('input', renderCalc);
    renderCalc();
  }

  /* ---------- 1. Car configurator (original photo, no colour) ---------- */
  const cfgPhoto = $('#cfgPhoto');
  const cfgModel = $('#cfgModel');
  if (cfgPhoto && cfgModel) {
    const cfgSummary = $('#cfgSummary');
    const state = { index: 0 };

    cfgModel.innerHTML = CARS.map((c, i) => `<option value="${i}">${c.name}</option>`).join('');
    const saved = JSON.parse(localStorage.getItem('yn-config') || 'null');
    if (saved && Number.isInteger(saved.index) && CARS[saved.index]) state.index = saved.index;
    cfgModel.value = String(state.index);

    const cfgSpecs = $('#cfgSpecs');
    function renderCfg() {
      const car = CARS[state.index];
      cfgPhoto.src = car.imgLarge;
      cfgPhoto.alt = car.name;
      cfgSummary.innerHTML = `<b>${car.name}</b> · from <b>${car.price}</b>`;
      if (cfgSpecs) cfgSpecs.innerHTML = `
        <div><span class="k">Power</span><span class="v">${car.power}</span></div>
        <div><span class="k">${car.stat2Label}</span><span class="v">${car.stat2}</span></div>
        <div><span class="k">Engine</span><span class="v">${car.engine}</span></div>`;
    }

    cfgModel.addEventListener('change', () => { state.index = +cfgModel.value; renderCfg(); });
    renderCfg();

    $('#cfgSave').addEventListener('click', () => {
      localStorage.setItem('yn-config', JSON.stringify(state));
      const note = $('#cfgSaved');
      note.hidden = false;
      setTimeout(() => { note.hidden = true; }, 3000);
    });
  }

  /* ---------- 2. Compare models ---------- */
  const cmpBtn = $('#cmpBtn');
  if (cmpBtn) {
    const selects = ['#cmp1', '#cmp2', '#cmp3'].map(s => $(s));
    selects.forEach((sel, i) => {
      const placeholder = i === 2 ? 'Third model (optional)' : `Select model ${i + 1}`;
      sel.innerHTML = `<option value="">${placeholder}</option>` +
        CARS.map((c, idx) => `<option value="${idx}">${c.name}</option>`).join('');
    });
    selects[0].value = '0';   // Ferrari 296 GTB
    selects[1].value = '2';   // Lamborghini Huracan EVO
    const cmpTable = $('#cmpTable');
    const accelOf = c => c.stat2Label === '0–100' ? c.stat2 : '—';
    const seatsOf = c => c.stat2Label === 'Seats' ? c.stat2 : '—';
    function renderCompare() {
      const picked = selects.map(s => s.value).filter(v => v !== '').map(v => CARS[+v]);
      const uniq = picked.filter((c, i, a) => a.indexOf(c) === i);
      if (uniq.length < 2) { cmpTable.innerHTML = '<p class="compare__empty">Select at least 2 different models to compare.</p>'; return; }
      const rows = [
        ['Category', c => c.cat],
        ['Price', c => c.price],
        ['Horsepower', c => c.power],
        ['Engine', c => c.engine],
        ['0–100 km/h', accelOf],
        ['Seats', seatsOf]
      ];
      cmpTable.innerHTML =
        `<table><thead><tr><th>Spec</th>${uniq.map(c => `<th>${c.name}</th>`).join('')}</tr></thead>` +
        `<tbody>${rows.map(([label, fn]) => `<tr><th>${label}</th>${uniq.map(c => `<td>${fn(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
    }
    cmpBtn.addEventListener('click', renderCompare);
    renderCompare();
  }

  /* ---------- 4. Test drive booking ---------- */
  const tdForm = $('#testDriveForm');
  if (tdForm) {
    $('#tdModel').innerHTML = '<option value="">Select a Model</option>' + CARS.map(c => `<option>${c.name}</option>`).join('');
    const tdDate = $('#tdDate');
    tdDate.min = new Date().toISOString().split('T')[0];
    tdForm.addEventListener('submit', e => {
      e.preventDefault();
      let ok = true;
      const checks = [
        ['tdName', v => v.trim().length > 1],
        ['tdEmail', v => emailOk(v)],
        ['tdPhone', v => v.replace(/\D/g, '').length >= 6],
        ['tdDate', v => !!v]
      ];
      checks.forEach(([id, test]) => {
        const el = $('#' + id);
        const field = el.closest('.field');
        const good = test(el.value);
        field.classList.toggle('invalid', !good);
        if (!good) ok = false;
      });
      if (!ok) return;
      $('#tdNote').hidden = false;
      tdForm.querySelector('button[type="submit"]').textContent = 'Booking Confirmed ✓';
      tdForm.reset();
    });
  }

  /* ---------- 7. Social feed ---------- */
  const socialGrid = $('#socialGrid');
  if (socialGrid) {
    const photos = [
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=600&q=80'
    ];
    socialGrid.innerHTML = photos.map((url, i) =>
      `<a class="social__tile" href="#" style="background-image:url('${url}')" aria-label="Instagram post ${i + 1}"></a>`
    ).join('');
  }

  /* ---------- 10. Newsletter ---------- */
  const newsForm = $('#newsForm');
  if (newsForm) {
    newsForm.addEventListener('submit', e => {
      e.preventDefault();
      const email = $('#newsEmail');
      if (!emailOk(email.value)) { email.style.borderColor = '#b3443b'; return; }
      email.style.borderColor = '';
      $('#newsNote').hidden = false;
      newsForm.reset();
    });
  }

  /* ---------- Hero particles (floating gold dust) ---------- */
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canvas = $('#particles');
  if (canvas && !prefersReduced) {
    const ctx = canvas.getContext('2d');
    let w, h, particles;
    const COUNT = 60;
    function resize() {
      const hero = canvas.parentElement;
      w = canvas.width = hero.offsetWidth;
      h = canvas.height = hero.offsetHeight;
      particles = Array.from({ length: COUNT }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.6 + 0.4,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        a: Math.random() * 0.5 + 0.2
      }));
    }
    function draw() {
      ctx.clearRect(0, 0, w, h);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(201,168,76,${p.a})`;
        ctx.fill();
      });
      requestAnimationFrame(draw);
    }
    resize();
    draw();
    window.addEventListener('resize', resize);
  }

  /* ============================================================
     WORLD-CLASS UPGRADE — cinematic hero, scroll reveals, featured
     ============================================================ */

  /* ---------- Hero slideshow (crossfade every 4s) ---------- */
  const heroMedia = $('#heroMedia');
  if (heroMedia) {
    const slides = $$('.hero__slide', heroMedia);
    if (slides.length > 1 && !prefersReduced) {
      let cur = 0;
      setInterval(() => {
        slides[cur].classList.remove('is-active');
        cur = (cur + 1) % slides.length;
        slides[cur].classList.add('is-active');
      }, 4000);
    }

    /* ---------- Hero parallax on scroll ---------- */
    if (!prefersReduced) {
      let ticking = false;
      window.addEventListener('scroll', () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          const y = window.scrollY;
          if (y < window.innerHeight * 1.2) {
            heroMedia.style.transform = `translate3d(0, ${(y * 0.32).toFixed(1)}px, 0)`;
          }
          ticking = false;
        });
      }, { passive: true });
    }

    /* ---------- Cinematic Mode: video background toggle ---------- */
    const video = $('#heroVideo');
    const cine = $('#cineToggle');
    if (video && cine) {
      cine.addEventListener('click', () => {
        const turnOn = !video.classList.contains('is-on');
        if (turnOn) {
          video.play().catch(() => {});
          video.classList.add('is-on');
          cine.classList.add('is-on');
          cine.setAttribute('aria-pressed', 'true');
          cine.textContent = '■ Cinematic Mode';
        } else {
          video.pause();
          video.classList.remove('is-on');
          cine.classList.remove('is-on');
          cine.setAttribute('aria-pressed', 'false');
          cine.textContent = '▶ Cinematic Mode';
        }
      });
      // if the stream ever fails, hide the toggle so nothing looks broken
      video.addEventListener('error', () => { video.classList.remove('is-on'); cine.hidden = true; }, true);
    }
  }

  /* ---------- Typed hero title (starts as the loader fades) ---------- */
  const line1 = $('#typeLine1'), line2 = $('#typeLine2');
  if (line1 && line2 && !prefersReduced) {
    const t1 = line1.textContent, t2 = line2.textContent;
    line1.textContent = '';
    line2.textContent = '';
    const caret = document.createElement('span');
    caret.className = 'type-caret';
    line1.appendChild(caret);
    let i = 0, j = 0;
    function typeNext() {
      if (i < t1.length) {
        caret.before(t1[i++]);
        setTimeout(typeNext, 62);
      } else if (j === 0) {
        j = 1;
        line2.appendChild(caret);          // caret hops to the gold line
        setTimeout(typeNext, 340);
      } else if (j <= t2.length) {
        caret.before(t2[j - 1]);
        j++;
        setTimeout(typeNext, 88);
      } else {
        setTimeout(() => caret.remove(), 1800);
      }
    }
    setTimeout(typeNext, 2600);            // loader hides at 2.5s
  }

  /* ---------- VIP testimonials carousel ---------- */
  const TESTIMONIALS = [
    { name: 'Miguel Santos',   city: 'Makati',       photo: '1507003211169-0a1dd7228f2d',
      quote: 'From first enquiry to handover, YN treated me like family. My Revuelto arrived exactly as configured — flawless, breathtaking, unforgettable.' },
    { name: 'Isabella Cruz',   city: 'Cebu City',    photo: '1494790108377-be9c29b29330',
      quote: 'The concierge team handled everything — paperwork, insurance, delivery. All I did was turn the key. This is what luxury should feel like.' },
    { name: 'Rafael Lim',      city: 'BGC, Taguig',  photo: '1500648767791-00dcc994a43e',
      quote: 'Verified, transparent, effortless. YN sourced a GR Supra in a spec I thought was impossible to find — and had it in my garage within the month.' },
    { name: 'Sofia Reyes',     city: 'Davao City',   photo: '1544005313-94ddf0286df2',
      quote: 'White-glove delivery to my doorstep in Davao — covered transport, gloved handover, a full walkthrough. Pure theatre. Pure class.' },
    { name: 'Alexander Chua',  city: 'Alabang',      photo: '1472099645785-5658abf4ff4e',
      quote: 'I have bought from dealers around the world. Nobody matches the YN standard of service. Nobody. My Urus will not be my last YN car.' }
  ];
  const vipTrack = $('#vipTrack');
  if (vipTrack) {
    const AVA = id => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=160&h=160&q=70`;
    vipTrack.innerHTML = TESTIMONIALS.map(t => `
      <figure class="vip__slide">
        <span class="vip__quotemark">“</span>
        <blockquote class="vip__text">${t.quote}</blockquote>
        <div class="vip__stars" aria-label="5 out of 5 stars">★★★★★</div>
        <figcaption class="vip__client">
          <span class="vip__avatar">
            <span class="vip__mono">${t.name[0]}</span>
            <img src="${AVA(t.photo)}" alt="${t.name}" loading="lazy" onerror="this.remove()">
          </span>
          <span class="vip__who">
            <span class="vip__name">${t.name}</span>
            <span class="vip__city">${t.city}</span>
          </span>
        </figcaption>
      </figure>`).join('');

    const dotsEl = $('#vipDots');
    dotsEl.innerHTML = TESTIMONIALS.map((_, i) =>
      `<button class="vip__dot${i === 0 ? ' is-active' : ''}" data-i="${i}" aria-label="Testimonial ${i + 1}"></button>`).join('');

    let vipCur = 0, vipTimer = null;
    const vipGo = i => {
      vipCur = (i + TESTIMONIALS.length) % TESTIMONIALS.length;
      vipTrack.style.transform = `translateX(-${vipCur * 100}%)`;
      $$('.vip__dot', dotsEl).forEach((d, k) => d.classList.toggle('is-active', k === vipCur));
    };
    const vipPlay = () => { if (!prefersReduced) vipTimer = setInterval(() => vipGo(vipCur + 1), 5000); };
    const vipStop = () => clearInterval(vipTimer);
    const vipJump = i => { vipStop(); vipGo(i); vipPlay(); };

    dotsEl.addEventListener('click', e => { const b = e.target.closest('.vip__dot'); if (b) vipJump(+b.dataset.i); });
    $('#vipPrev').addEventListener('click', () => vipJump(vipCur - 1));
    $('#vipNext').addEventListener('click', () => vipJump(vipCur + 1));

    const vipBox = $('#vipCarousel');
    vipBox.addEventListener('mouseenter', vipStop);
    vipBox.addEventListener('mouseleave', () => { vipStop(); vipPlay(); });
    let swipeX = null;
    vipBox.addEventListener('touchstart', e => { swipeX = e.touches[0].clientX; }, { passive: true });
    vipBox.addEventListener('touchend', e => {
      if (swipeX === null) return;
      const dx = e.changedTouches[0].clientX - swipeX;
      if (Math.abs(dx) > 42) vipJump(vipCur + (dx < 0 ? 1 : -1));
      swipeX = null;
    }, { passive: true });

    vipPlay();
  }

  /* ---------- Directional scroll reveals on every section ---------- */
  const SR_TAGS = [
    ['.section__head', ''], ['.filters', ''], ['.calc', ''],
    ['.config__preview', 'left'], ['.config__controls', 'right'],
    ['.vip__carousel', ''], ['.vip__dots', ''], ['.compare', ''], ['.td-form', ''],
    ['.about__copy', 'left'], ['.values', 'right'],
    ['.contact__info', 'left'], ['.contact__form', 'right'],
    ['.social__grid', ''], ['.social__handle', ''], ['.newsletter__inner', '']
  ];
  if (!prefersReduced) {
    SR_TAGS.forEach(([sel, dir]) => $$(sel).forEach(el => {
      el.classList.add('sr');
      if (dir) el.classList.add('sr--' + dir);
    }));
    const srObs = new IntersectionObserver((entries, obs) => {
      entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add('is-in'); obs.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    $$('.sr').forEach(el => srObs.observe(el));
  } else {
    $$('.sr').forEach(el => el.classList.add('is-in'));
  }

  /* ---------- Featured Car of the Month → opens its modal ---------- */
  const featuredBtn = $('#featuredDetails');
  if (featuredBtn) {
    const idx = CARS.findIndex(c => c.name === 'Lamborghini Revuelto');
    featuredBtn.addEventListener('click', () => openModal(idx >= 0 ? idx : 0));
  }
})();
