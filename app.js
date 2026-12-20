/* مخزني — تطبيق إدارة المخزون */
'use strict';
(function () {
  const VERSION = '1.2.0';
  const Native = window.AndroidBridge || null;
  const IS_IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const STANDALONE = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
  if (IS_IOS) document.documentElement.classList.add('ios');

  /* ------------------------------------------------------------------ icons */
  const ICONS = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5"/>',
    box: '<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5"/><path d="M12 13v8"/>',
    swap: '<path d="M7 4v16"/><path d="m3 8 4-4 4 4"/><path d="M17 20V4"/><path d="m21 16-4 4-4-4"/>',
    chart: '<path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-7"/><path d="M22 20H2"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    scan: '<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 8v8M10 8v8M13 8v8M17 8v8"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    trash: '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/>',
    in: '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/>',
    out: '<path d="M12 15V3"/><path d="m7 8 5-5 5 5"/><path d="M5 21h14"/>',
    adjust: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3"/><path d="M1 14h6M9 8h6M17 16h6"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    chev: '<path d="m9 18 6-6-6-6"/>',
    tag: '<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
    truck: '<path d="M1 4h14v12H1z"/><path d="M15 9h4l4 4v3h-8"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>',
    alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/>',
    camera: '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    flash: '<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>',
    db: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5"/><path d="M3 12c0 1.7 4 3 9 3s9-1.3 9-3"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
    sparkle: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/>',
    wallet: '<path d="M20 7H5a2 2 0 0 1 0-4h13v4"/><path d="M3 5v14a2 2 0 0 0 2 2h15V7"/><circle cx="16" cy="14" r="1.5"/>',
    layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
    trend: '<path d="m23 6-9.5 9.5-5-5L1 18"/><path d="M17 6h6v6"/>',
    pin: '<path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    back: '<path d="m15 18-6-6 6-6"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="3"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="M8 14h2M14 14h2M8 18h2"/>',
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
    store: '<path d="M3 9 4.5 4h15L21 9"/><path d="M3 9h18v2a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0z"/><path d="M5 13v8h14v-8"/><path d="M10 21v-5h4v5"/>',
    printer: '<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
    pdf: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h1.5a1.5 1.5 0 0 1 0 3H8v-3zM8 16v2M13 13v5h1a2 2 0 0 0 2-2v-1a2 2 0 0 0-2-2z"/>',
    cash: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>',
    chat: '<path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.4L3 21l2-5.4A8.4 8.4 0 1 1 21 11.5z"/>',
    ret: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
    eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z"/><circle cx="12" cy="12" r="3"/>',
    del: '<path d="M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z"/><path d="m18 9-6 6M12 9l6 6"/>'
  };
  const ic = (n, cls) => `<svg class="ic ${cls || ''}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ''}</svg>`;

  /* ---------------------------------------------------------------- helpers */
  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const round = (n) => Math.round((+n || 0) * 1000) / 1000;
  const toNum = (v) => { const n = parseFloat(String(v == null ? '' : v).replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/,/g, '')); return isFinite(n) ? n : 0; };
  const nf = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 });
  const num = (n) => `<span class="num">${nf.format(round(n))}</span>`;
  const numTxt = (n) => nf.format(round(n));
  const money = (n) => `${num(n)} <small>${esc(S.settings.currency)}</small>`;
  const moneyTxt = (n) => `${numTxt(n)} ${S.settings.currency}`;
  const dateFmt = new Intl.DateTimeFormat('ar-u-ca-gregory-nu-latn', { day: 'numeric', month: 'long', year: 'numeric' });
  const dayFmt = new Intl.DateTimeFormat('ar-u-ca-gregory-nu-latn', { weekday: 'long', day: 'numeric', month: 'long' });
  const shortDay = new Intl.DateTimeFormat('ar-u-ca-gregory-nu-latn', { weekday: 'short' });
  const timeFmt = new Intl.DateTimeFormat('ar-u-ca-gregory-nu-latn', { hour: 'numeric', minute: '2-digit' });
  const startOfDay = (t) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
  const DAY = 86400000;
  function relDay(t) {
    const d = startOfDay(t), today = startOfDay(Date.now());
    if (d === today) return 'اليوم';
    if (d === today - DAY) return 'أمس';
    return dayFmt.format(t);
  }
  const toLocalInput = (t) => { const d = new Date(t); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 16); };
  const initial = (s) => (String(s || '?').trim()[0] || '?');
  const PALETTE = ['#0f766e', '#2563eb', '#7c3aed', '#db2777', '#ea580c', '#ca8a04', '#16a34a', '#0891b2', '#4f46e5', '#be123c', '#65a30d', '#475569'];
  const UNITS = ['قطعة', 'علبة', 'كرتون', 'كيس', 'كجم', 'جرام', 'لتر', 'متر', 'حبة', 'طقم', 'زوج', 'رزمة'];
  const TYPE = {
    in: { name: 'إدخال', icon: 'in', sign: '+' },
    out: { name: 'إخراج', icon: 'out', sign: '−' },
    adjust: { name: 'تسوية جرد', icon: 'adjust', sign: '±' }
  };
  function haptic(ms) { try { Native ? Native.vibrate(ms || 15) : navigator.vibrate && navigator.vibrate(ms || 15); } catch (e) { /* ignore */ } }

  /* ------------------------------------------------------------- storage */
  const DB = (function () {
    let db = null;
    const LS = {
      get: (k) => Promise.resolve(JSON.parse(localStorage.getItem('kv:' + k) || 'null')),
      set: (k, v) => Promise.resolve(localStorage.setItem('kv:' + k, JSON.stringify(v))),
      getImg: (k) => Promise.resolve(localStorage.getItem('img:' + k)),
      setImg: (k, v) => Promise.resolve(localStorage.setItem('img:' + k, v)),
      delImg: (k) => Promise.resolve(localStorage.removeItem('img:' + k)),
      allImgs: () => { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith('img:')) o[k.slice(4)] = localStorage.getItem(k); } return Promise.resolve(o); },
      clear: () => Promise.resolve(localStorage.clear())
    };
    function open() {
      return new Promise((res) => {
        try {
          const r = indexedDB.open('makhzan', 1);
          r.onupgradeneeded = () => { r.result.createObjectStore('kv'); r.result.createObjectStore('img'); };
          r.onsuccess = () => { db = r.result; res(true); };
          r.onerror = () => res(false);
        } catch (e) { res(false); }
      });
    }
    function tx(store, mode, fn) {
      return new Promise((res, rej) => {
        const t = db.transaction(store, mode); const req = fn(t.objectStore(store));
        t.oncomplete = () => res(req ? req.result : undefined);
        t.onerror = () => rej(t.error); t.onabort = () => rej(t.error);
      });
    }
    const api = {
      open,
      get: (k) => db ? tx('kv', 'readonly', (s) => s.get(k)) : LS.get(k),
      set: (k, v) => db ? tx('kv', 'readwrite', (s) => s.put(v, k)) : LS.set(k, v),
      getImg: (k) => db ? tx('img', 'readonly', (s) => s.get(k)) : LS.getImg(k),
      setImg: (k, v) => db ? tx('img', 'readwrite', (s) => s.put(v, k)) : LS.setImg(k, v),
      delImg: (k) => db ? tx('img', 'readwrite', (s) => s.delete(k)) : LS.delImg(k),
      allImgs: () => {
        if (!db) return LS.allImgs();
        return new Promise((res, rej) => {
          const out = {}; const t = db.transaction('img', 'readonly'); const c = t.objectStore('img').openCursor();
          c.onsuccess = () => { const cur = c.result; if (cur) { out[cur.key] = cur.value; cur.continue(); } };
          t.oncomplete = () => res(out); t.onerror = () => rej(t.error);
        });
      },
      clear: () => db ? Promise.all([tx('kv', 'readwrite', (s) => s.clear()), tx('img', 'readwrite', (s) => s.clear())]) : LS.clear()
    };
    return api;
  })();

  const DEFAULT_SETTINGS = {
    storeName: 'مخزني', currency: 'ر.س', lowDefault: 5, allowNegative: false, avgCost: true,
    theme: 'auto', pinHash: null, onboarded: false, docSeq: 0
  };
  const S = { settings: Object.assign({}, DEFAULT_SETTINGS), categories: [], suppliers: [], products: [], movements: [], customers: [], payments: [] };
  const KEYS = ['settings', 'categories', 'suppliers', 'products', 'movements', 'customers', 'payments'];
  const dirty = new Set(); let saveTimer = null;
  function persist() { for (const k of arguments) dirty.add(k); clearTimeout(saveTimer); saveTimer = setTimeout(flush, 120); }
  async function flush() {
    clearTimeout(saveTimer);
    const ks = Array.from(dirty); dirty.clear();
    for (const k of ks) { try { await DB.set(k, S[k]); } catch (e) { toast('تعذر الحفظ: ' + e.message); } }
  }
  const imgCache = new Map();
  async function getImg(id) {
    if (imgCache.has(id)) return imgCache.get(id);
    const v = await DB.getImg(id); imgCache.set(id, v || null); return v;
  }
  function hydrateImages(root) {
    $$('img[data-img]', root || document).forEach(async (el) => {
      const v = await getImg(el.dataset.img); if (v) el.src = v; else el.remove();
    });
  }

  /* --------------------------------------------------------------- domain */
  const getProduct = (id) => S.products.find((p) => p.id === id);
  const getCat = (id) => S.categories.find((c) => c.id === id);
  const getSup = (id) => S.suppliers.find((c) => c.id === id);
  const minOf = (p) => (p.minQty === '' || p.minQty == null ? S.settings.lowDefault : p.minQty);
  function statusOf(p) { if (p.qty <= 0) return 'out'; if (p.qty <= minOf(p)) return 'low'; return 'ok'; }
  const STATUS_TXT = { ok: 'متوفر', low: 'منخفض', out: 'نافد' };
  function colorOf(p) { const c = getCat(p.categoryId); if (c) return c.color; let h = 0; for (const ch of p.name || '') h = (h * 31 + ch.charCodeAt(0)) >>> 0; return PALETTE[h % PALETTE.length]; }
  function thumb(p, cls) {
    return `<div class="thumb ${cls || ''}" style="background:${colorOf(p)}">${p.hasImage ? `<img data-img="${p.id}" alt="">` : ''}${p.hasImage ? '' : esc(initial(p.name))}</div>`;
  }
  function stats() {
    let cost = 0, sale = 0, units = 0, low = 0, out = 0;
    for (const p of S.products) {
      const q = Math.max(0, p.qty); units += q; cost += q * (p.cost || 0); sale += q * (p.price || 0);
      const st = statusOf(p); if (st === 'low') low++; else if (st === 'out') out++;
    }
    return { cost, sale, units, low, out, count: S.products.length };
  }
  function nextSku() {
    let max = 0; for (const p of S.products) { const m = /^SKU-(\d+)$/.exec(p.sku || ''); if (m) max = Math.max(max, +m[1]); }
    return 'SKU-' + String(max + 1).padStart(4, '0');
  }

  function applyMovement(o) {
    const p = getProduct(o.productId); if (!p) throw new Error('المنتج غير موجود');
    const qty = round(o.qty);
    if (!(qty > 0) && o.type !== 'adjust') throw new Error('أدخل كمية صحيحة أكبر من صفر');
    if (o.type === 'adjust' && !(qty >= 0)) throw new Error('أدخل الكمية الفعلية');
    const before = round(p.qty);
    const delta = o.type === 'in' ? qty : o.type === 'out' ? -qty : round(qty - before);
    const after = round(before + delta);
    if (o.type === 'adjust' && delta === 0) throw new Error('الكمية الفعلية مطابقة للرصيد الحالي');
    if (after < 0 && !S.settings.allowNegative) throw new Error(`الكمية غير كافية — المتوفر ${numTxt(before)} ${p.unit || ''}`);
    const price = o.priced === false ? 0 : o.price === '' || o.price == null ? (o.type === 'out' ? p.price : p.cost) : toNum(o.price);
    if (o.type === 'in' && !o.customerId && S.settings.avgCost && price > 0 && before >= 0 && after > 0) {
      p.cost = round((before * (p.cost || 0) + qty * price) / after);
    }
    const m = {
      id: uid(), productId: p.id, productName: p.name, unit: p.unit, type: o.type, qty: o.type === 'adjust' ? Math.abs(delta) : qty,
      delta, before, after, price: round(price || 0), cost: round(p.cost || 0), ref: o.ref || '', note: o.note || '',
      date: o.date || Date.now(), createdAt: Date.now(),
      customerId: o.customerId || '', supplierId: o.supplierId || '', docId: o.docId || '', docNo: o.docNo || '', priced: o.priced !== false
    };
    p.qty = after; p.updatedAt = Date.now();
    S.movements.push(m); S.movements.sort((a, b) => b.date - a.date);
    persist('products', 'movements');
    return m;
  }

  /* ------------------------------------------------------------------ UI */
  let toastTimer;
  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2300);
  }
  const stack = [];
  function openSheet(o) {
    const el = document.createElement('div'); el.className = 'sheet-wrap';
    el.innerHTML = `<div class="sheet-backdrop"></div><div class="sheet ${o.full ? 'full' : ''}">
      <div class="sheet-head"><h3>${o.title || ''}</h3>${o.headExtra || ''}<button class="icon-btn" data-close>${ic('x')}</button></div>
      <div class="sheet-body">${o.body || ''}</div>${o.footer ? `<div class="sheet-foot">${o.footer}</div>` : ''}</div>`;
    document.body.appendChild(el);
    const entry = { el, onClose: o.onClose, kind: 'sheet' };
    stack.push(entry);
    el.querySelector('.sheet-backdrop').onclick = () => closeEntry(entry);
    el.querySelector('[data-close]').onclick = () => closeEntry(entry);
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('open')));
    hydrateImages(el);
    entry.body = el.querySelector('.sheet-body'); entry.foot = el.querySelector('.sheet-foot');
    entry.setTitle = (t) => { el.querySelector('.sheet-head h3').innerHTML = t; };
    return entry;
  }
  function closeEntry(entry, silent) {
    const i = stack.indexOf(entry); if (i < 0) return;
    stack.splice(i, 1); entry.el.classList.remove('open');
    setTimeout(() => entry.el.remove(), 260);
    if (!silent && entry.onClose) entry.onClose();
  }
  const closeTop = () => closeEntry(stack[stack.length - 1]);
  function dialog(o) {
    return new Promise((resolve) => {
      const el = document.createElement('div'); el.className = 'dialog-wrap';
      el.innerHTML = `<div class="dialog"><div class="d-ic ${o.danger ? '' : 'info'}">${ic(o.icon || (o.danger ? 'alert' : 'info'), 'lg')}</div>
        <h3>${o.title}</h3><p>${o.text || ''}</p><div class="btn-row">
        ${o.cancel === false ? '' : `<button class="btn light" data-r="0">${o.cancel || 'إلغاء'}</button>`}
        <button class="btn ${o.danger ? 'out' : ''}" data-r="1">${o.ok || 'موافق'}</button></div></div>`;
      document.body.appendChild(el);
      const entry = { el, kind: 'dialog', onClose: () => resolve(false) };
      stack.push(entry);
      requestAnimationFrame(() => el.classList.add('open'));
      el.onclick = (e) => {
        const b = e.target.closest('[data-r]'); if (!b && e.target !== el) return;
        closeEntry(entry, true); resolve(b ? b.dataset.r === '1' : false);
      };
    });
  }
  const confirmDel = (title, text) => dialog({ title, text, danger: true, ok: 'حذف', icon: 'trash' });

  function emptyState(icon, title, text, btn) {
    return `<div class="empty fade-in">${ic(icon)}<h4>${title}</h4><p>${text}</p>${btn || ''}</div>`;
  }

  /* --------------------------------------------------------------- theme */
  function applyTheme() {
    const t = S.settings.theme === 'auto' ? (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : S.settings.theme;
    document.documentElement.dataset.theme = t;
    const dark = t === 'dark';
    const bg = dark ? '#0b1220' : '#f3f5f7';
    $('meta[name=theme-color]').content = bg;
    try { Native && Native.setBars(bg, dark ? '#131c2e' : '#ffffff', dark); } catch (e) { /* ignore */ }
  }

  /* ---------------------------------------------------------------- router */
  let tab = 'home';
  const pf = { q: '', filter: 'all', cat: '', sort: 'name' };
  const mf = { type: 'all', q: '' };
  let rPeriod = '30';
  const TITLES = { home: '', products: 'المنتجات', daily: 'اليومية', customers: 'العملاء', reports: 'التقارير', more: 'المزيد' };

  function go(t) {
    tab = t;
    $$('.tabbar button').forEach((b) => b.classList.toggle('active', b.dataset.tab === t));
    render(); window.scrollTo(0, 0);
  }
  function render() {
    const top = $('#topbar');
    top.classList.toggle('hidden', tab === 'home');
    $('#title').textContent = TITLES[tab];
    $('#topActions').innerHTML = tab === 'products'
      ? `<button class="icon-btn" data-act="scan-search">${ic('scan')}</button>`
      : tab === 'reports' ? `<button class="icon-btn" data-act="share-report">${ic('share')}</button>`
      : tab === 'daily' ? `<button class="icon-btn" data-act="daily-today">${ic('calendar')}</button>` : '';
    const v = $('#view');
    v.innerHTML = VIEWS[tab]();
    v.classList.remove('fade-in'); void v.offsetWidth; v.classList.add('fade-in');
    if (tab === 'products') renderProductList();
    if (tab === 'daily' && dState.mode === 'log') renderMovementList();
    if (tab === 'customers') renderCustomerList();
    hydrateImages(v);
    if (tab === 'home') v.style.paddingTop = '16px'; else v.style.paddingTop = '';
  }
  function refresh() { render(); }

  /* ----------------------------------------------------------------- home */
  function greeting() {
    const h = new Date().getHours();
    return (h < 12 ? 'صباح الخير' : 'مساء الخير') + ' · ' + dateFmt.format(Date.now());
  }
  function chart7() {
    const today = startOfDay(Date.now()); const days = [];
    for (let i = 6; i >= 0; i--) days.push({ t: today - i * DAY, in: 0, out: 0 });
    for (const m of S.movements) {
      const d = startOfDay(m.date); const slot = days.find((x) => x.t === d); if (!slot) continue;
      if (m.type === 'in') slot.in += m.qty; else if (m.type === 'out') slot.out += m.qty;
    }
    const max = Math.max(1, ...days.map((d) => Math.max(d.in, d.out)));
    return `<div class="chart">${days.map((d) => `<div class="col"><div class="bars">
      <div class="bar in" style="height:${(d.in / max) * 100}%"></div><div class="bar out" style="height:${(d.out / max) * 100}%"></div></div>
      <div class="lbl">${d.t === today ? 'اليوم' : shortDay.format(d.t)}</div></div>`).join('')}</div>`;
  }
  function viewHome() {
    const st = stats();
    const lows = S.products.filter((p) => statusOf(p) !== 'ok').sort((a, b) => a.qty - b.qty).slice(0, 5);
    const recent = S.movements.slice(0, 5);
    return `
      <section class="hero">
        <div class="hero-top"><div><div class="hero-sub">${greeting()}</div><h1>${esc(S.settings.storeName)}</h1></div>
        <div style="display:flex;gap:8px"><button class="hero-btn" data-act="scan-lookup" aria-label="مسح">${ic('scan')}</button><button class="hero-btn" data-act="tab" data-tab="more" aria-label="الإعدادات">${ic('settings')}</button></div></div>
        <div class="hero-value"><span>قيمة المخزون (بالتكلفة)</span><strong>${num(st.cost)} <small style="font-size:15px">${esc(S.settings.currency)}</small></strong>
        <small>القيمة البيعية المتوقعة ${numTxt(st.sale)} ${esc(S.settings.currency)}</small></div>
      </section>
      ${IS_IOS && !STANDALONE && !Native ? `<div class="install-card"><h3>${ic('download', 'sm')} ثبّت التطبيق على الآيفون</h3>
        <ol><li>اضغط زر المشاركة <span class="share-ic">${ic('upload', 'sm')}</span> أسفل سفاري</li><li>اختر «إضافة إلى الشاشة الرئيسية»</li><li>افتح «مخزني» من أيقونته على الشاشة</li></ol>
        <div class="warn">⚠️ أدخل بياناتك من التطبيق المثبّت فقط، فبيانات سفاري منفصلة عنه.</div></div>` : ''}
      <div class="quick">
        <button data-act="voucher" data-kind="receive"><span class="qi in">${ic('in')}</span>وارد اليوم</button>
        <button data-act="voucher" data-kind="issue"><span class="qi adj">${ic('users')}</span>صرف لعميل</button>
        <button data-act="move" data-type="out"><span class="qi out">${ic('out')}</span>إخراج</button>
        <button data-act="new-product"><span class="qi add">${ic('plus')}</span>منتج جديد</button>
      </div>
      ${S.customers.length ? (() => { const b = allBalances(); let tot = 0, n = 0; for (const k in b) if (b[k].balance > 0.001) { tot += b[k].balance; n++; }
        return `<button class="debt-strip" data-act="tab" data-tab="customers"><span class="kpi-ic danger">${ic('wallet')}</span><div class="item-main"><small class="muted">ديون العملاء (${n} عميل)</small><b>${money(tot)}</b></div>${ic('chev', 'sm chev')}</button>`; })() : ''}
      <div class="kpis">
        <button class="kpi" data-act="goto-products" data-filter="all"><span class="kpi-ic">${ic('box')}</span><div><b>${num(st.count)}</b><small>صنف</small></div></button>
        <button class="kpi" data-act="goto-products" data-filter="all"><span class="kpi-ic">${ic('layers')}</span><div><b>${num(st.units)}</b><small>وحدة بالمخزون</small></div></button>
        <button class="kpi" data-act="goto-products" data-filter="low"><span class="kpi-ic warn">${ic('alert')}</span><div><b>${num(st.low)}</b><small>منخفض المخزون</small></div></button>
        <button class="kpi" data-act="goto-products" data-filter="out"><span class="kpi-ic danger">${ic('x')}</span><div><b>${num(st.out)}</b><small>نافد</small></div></button>
      </div>
      <div class="card"><div class="card-head"><h3>حركة آخر 7 أيام</h3>
        <div class="legend"><span><i style="background:var(--in)"></i>إدخال</span><span><i style="background:var(--out)"></i>إخراج</span></div></div>${chart7()}</div>
      <div class="card"><div class="card-head"><h3>تنبيهات المخزون</h3>${lows.length ? '<button class="link" data-act="goto-products" data-filter="low">عرض الكل</button>' : ''}</div>
        ${lows.length ? lows.map(productRow).join('') : `<div class="muted center" style="padding:14px 0">${ic('check')}<div>كل الأصناف بمستوى جيد</div></div>`}</div>
      <div class="card"><div class="card-head"><h3>آخر الحركات</h3>${recent.length ? '<button class="link" data-act="daily-log">السجل</button>' : ''}</div>
        ${recent.length ? recent.map(movementRowD).join('') : '<div class="muted center" style="padding:14px 0">لا توجد حركات بعد</div>'}</div>
      ${S.products.length ? '' : `<div class="card center"><h3 class="mt0">ابدأ الآن</h3><p class="muted">أضف منتجك الأول أو جرّب التطبيق ببيانات تجريبية.</p>
        <div class="btn-row"><button class="btn" data-act="new-product">${ic('plus')} إضافة منتج</button><button class="btn ghost" data-act="sample">${ic('sparkle')} بيانات تجريبية</button></div></div>`}`;
  }

  /* ------------------------------------------------------------- products */
  function productRow(p) {
    const st = statusOf(p); const cat = getCat(p.categoryId);
    return `<button class="item" data-act="open-product" data-id="${p.id}">${thumb(p)}
      <div class="item-main"><div class="item-title">${esc(p.name)}</div>
      <div class="item-sub">${cat ? esc(cat.name) + ' · ' : ''}${esc(p.sku || p.barcode || '')}</div>
      <div class="item-sub">${money(p.price || 0)}</div></div>
      <div class="qty ${st === 'ok' ? '' : st}"><b class="num">${numTxt(p.qty)}</b><span>${esc(p.unit || '')}</span></div></button>`;
  }
  function viewProducts() {
    if (!S.products.length) {
      return emptyState('box', 'لا توجد منتجات', 'ابدأ بإضافة منتجاتك لتتبع كمياتها وقيمتها.',
        `<div class="btn-row"><button class="btn" data-act="new-product">${ic('plus')} إضافة منتج</button><button class="btn ghost" data-act="sample">بيانات تجريبية</button></div>`);
    }
    const st = stats();
    const chip = (f, label, cnt) => `<button class="chip ${pf.filter === f && !pf.cat ? 'active' : ''}" data-act="pfilter" data-f="${f}">${label}${cnt != null ? ` <span class="cnt num">${cnt}</span>` : ''}</button>`;
    return `
      <div class="search"><label class="search-box">${ic('search', 'sm')}<input id="pq" type="search" placeholder="ابحث بالاسم أو الرمز أو الباركود" value="${esc(pf.q)}"></label></div>
      <div class="chips">${chip('all', 'الكل', st.count)}${chip('low', 'منخفض', st.low)}${chip('out', 'نافد', st.out)}
        ${S.categories.map((c) => `<button class="chip ${pf.cat === c.id ? 'active' : ''}" data-act="pcat" data-id="${c.id}"><span class="dot" style="background:${c.color}"></span>${esc(c.name)}</button>`).join('')}</div>
      <div class="toolbar-row"><span id="pcount"></span>
        <select id="psort"><option value="name">ترتيب: الاسم</option><option value="qty">الكمية (الأقل)</option><option value="qtyd">الكمية (الأكثر)</option><option value="value">القيمة</option><option value="recent">آخر تحديث</option></select></div>
      <div class="list" id="plist"></div>
      <button class="fab" data-act="new-product">${ic('plus')} منتج</button>`;
  }
  function filteredProducts() {
    const q = pf.q.trim().toLowerCase();
    let list = S.products.filter((p) => {
      if (pf.cat && p.categoryId !== pf.cat) return false;
      if (pf.filter !== 'all' && statusOf(p) !== pf.filter) return false;
      if (!q) return true;
      return [p.name, p.sku, p.barcode, p.location, p.notes].some((x) => String(x || '').toLowerCase().includes(q));
    });
    const by = {
      name: (a, b) => a.name.localeCompare(b.name, 'ar'), qty: (a, b) => a.qty - b.qty, qtyd: (a, b) => b.qty - a.qty,
      value: (a, b) => b.qty * b.cost - a.qty * a.cost, recent: (a, b) => (b.updatedAt || 0) - (a.updatedAt || 0)
    }[pf.sort];
    return list.sort(by);
  }
  function renderProductList() {
    const box = $('#plist'); if (!box) return;
    const list = filteredProducts();
    $('#pcount').innerHTML = `${num(list.length)} صنف`;
    $('#psort').value = pf.sort;
    box.innerHTML = list.length ? list.map(productRow).join('') : emptyState('search', 'لا نتائج', 'جرّب كلمة بحث أو فلتر مختلف.');
    hydrateImages(box);
  }

  function openProduct(id) {
    const p = getProduct(id); if (!p) return;
    const entry = openSheet({ title: 'تفاصيل المنتج', full: true, body: '',
      headExtra: `<button class="icon-btn" data-act="edit-product" data-id="${p.id}">${ic('edit')}</button>` });
    entry.productId = id;
    entry.render = () => {
      const pp = getProduct(id); if (!pp) { closeEntry(entry); return; }
      const st = statusOf(pp); const cat = getCat(pp.categoryId); const sup = getSup(pp.supplierId);
      const hist = S.movements.filter((m) => m.productId === id).slice(0, 30);
      const margin = pp.price && pp.cost ? ((pp.price - pp.cost) / pp.price) * 100 : null;
      entry.body.innerHTML = `
        <div class="detail-head">${thumb(pp)}<h2>${esc(pp.name)}</h2>
          <div class="item-sub">${cat ? esc(cat.name) : 'بدون فئة'}${pp.sku ? ' · ' + esc(pp.sku) : ''}</div></div>
        <div class="big-qty"><div><small class="muted">الرصيد الحالي</small><div><b class="num">${numTxt(pp.qty)}</b> <span class="muted">${esc(pp.unit || '')}</span></div></div>
          <div style="text-align:left"><span class="status-pill ${st === 'ok' ? '' : st}">${STATUS_TXT[st]}</span><div class="muted" style="font-size:12px;margin-top:6px">الحد الأدنى ${numTxt(minOf(pp))}</div></div></div>
        <div class="actions3">
          <button class="btn in" data-act="move" data-type="in" data-id="${pp.id}">${ic('in')}إدخال</button>
          <button class="btn out" data-act="move" data-type="out" data-id="${pp.id}">${ic('out')}إخراج</button>
          <button class="btn adjust" data-act="move" data-type="adjust" data-id="${pp.id}">${ic('adjust')}جرد</button></div>
        <div class="info-grid">
          <div><small>سعر التكلفة</small><b>${money(pp.cost || 0)}</b></div>
          <div><small>سعر البيع</small><b>${money(pp.price || 0)}</b></div>
          <div><small>قيمة المخزون</small><b>${money(Math.max(0, pp.qty) * (pp.cost || 0))}</b></div>
          <div><small>هامش الربح</small><b>${margin == null ? '—' : `<span class="num">${numTxt(margin)}%</span>`}</b></div>
          <div><small>الباركود</small><b class="num">${esc(pp.barcode || '—')}</b></div>
          <div><small>الموقع</small><b>${esc(pp.location || '—')}</b></div>
          <div><small>المورد</small><b>${sup ? esc(sup.name) : '—'}</b></div>
          <div><small>آخر تحديث</small><b>${pp.updatedAt ? dateFmt.format(pp.updatedAt) : '—'}</b></div>
        </div>
        ${pp.notes ? `<div class="card"><small class="muted">ملاحظات</small><div>${esc(pp.notes)}</div></div>` : ''}
        <div class="card"><div class="card-head"><h3>سجل الحركات</h3><span class="muted" style="font-size:12px">${num(hist.length)} حركة</span></div>
          ${hist.length ? hist.map(movementRowD).join('') : '<div class="muted center" style="padding:10px">لا توجد حركات</div>'}</div>
        <button class="btn danger block" data-act="delete-product" data-id="${pp.id}">${ic('trash')} حذف المنتج</button>`;
      hydrateImages(entry.body);
    };
    entry.render();
  }

  function productForm(id, preset) {
    const editing = id ? getProduct(id) : null;
    const p = Object.assign({ name: '', sku: '', barcode: '', categoryId: '', supplierId: '', unit: 'قطعة', cost: '', price: '', qty: '', minQty: '', location: '', notes: '' }, editing || {}, preset || {});
    let img = undefined; // undefined = unchanged, null = removed, string = new
    const opts = (arr, sel, none) => `<option value="">${none}</option>` + arr.map((x) => `<option value="${x.id}" ${x.id === sel ? 'selected' : ''}>${esc(x.name)}</option>`).join('');
    const entry = openSheet({
      title: editing ? 'تعديل المنتج' : 'منتج جديد', full: true,
      body: `
        <label class="img-pick" id="imgPick"><span id="imgPrev">${editing && editing.hasImage ? `<img data-img="${editing.id}">` : ic('camera', 'lg')}</span><span class="badge">${ic('image', 'sm')}</span>
          <input type="file" accept="image/*" id="imgInput" hidden></label>
        <div class="field"><label>اسم المنتج <span class="req">*</span></label><input id="f_name" value="${esc(p.name)}" placeholder="مثال: زيت زيتون 1 لتر"></div>
        <div class="field"><label>الفئة</label><div class="input-group"><select id="f_cat">${opts(S.categories, p.categoryId, 'بدون فئة')}</select>
          <button class="icon-btn" type="button" id="addCat">${ic('plus')}</button></div></div>
        <div class="grid2">
          <div class="field"><label>رمز الصنف (SKU)</label><div class="input-group"><input id="f_sku" value="${esc(p.sku)}" dir="ltr">
            <button class="icon-btn" type="button" id="genSku" title="توليد">${ic('sparkle', 'sm')}</button></div></div>
          <div class="field"><label>الوحدة</label><input id="f_unit" list="units" value="${esc(p.unit)}"><datalist id="units">${UNITS.map((u) => `<option value="${u}">`).join('')}</datalist></div>
        </div>
        <div class="field"><label>الباركود</label><div class="input-group"><input id="f_barcode" value="${esc(p.barcode)}" dir="ltr" inputmode="numeric" placeholder="امسح أو اكتب الرقم">
          <button class="icon-btn" type="button" id="scanBc">${ic('scan')}</button></div></div>
        <div class="grid2">
          <div class="field"><label>سعر التكلفة</label><input id="f_cost" type="number" inputmode="decimal" step="any" min="0" value="${p.cost}"></div>
          <div class="field"><label>سعر البيع</label><input id="f_price" type="number" inputmode="decimal" step="any" min="0" value="${p.price}"></div>
        </div>
        <div class="grid2">
          ${editing ? '' : `<div class="field"><label>الكمية الافتتاحية</label><input id="f_qty" type="number" inputmode="decimal" step="any" min="0" value="${p.qty}" placeholder="0"></div>`}
          <div class="field"><label>حد التنبيه (الأدنى)</label><input id="f_min" type="number" inputmode="decimal" step="any" min="0" value="${p.minQty}" placeholder="${S.settings.lowDefault}"></div>
          ${editing ? '<div></div>' : ''}
        </div>
        <div class="grid2">
          <div class="field"><label>موقع التخزين</label><input id="f_loc" value="${esc(p.location)}" placeholder="رف A-3"></div>
          <div class="field"><label>المورد</label><select id="f_sup">${opts(S.suppliers, p.supplierId, 'بدون')}</select></div>
        </div>
        <div class="field"><label>ملاحظات</label><textarea id="f_notes">${esc(p.notes)}</textarea></div>
        <div class="err" id="f_err"></div>`,
      footer: `<button class="btn block" id="saveP">${ic('check')} ${editing ? 'حفظ التعديلات' : 'حفظ المنتج'}</button>`
    });
    const B = entry.el;
    $('#imgInput', B).onchange = async (e) => {
      const f = e.target.files[0]; if (!f) return;
      try { img = await resizeImage(f, 480); $('#imgPrev', B).innerHTML = `<img src="${img}">`; }
      catch (err) { toast('تعذر قراءة الصورة'); }
    };
    $('#genSku', B).onclick = () => { $('#f_sku', B).value = nextSku(); };
    $('#scanBc', B).onclick = async () => { const c = await Scanner.scan(); if (c) $('#f_barcode', B).value = c; };
    $('#addCat', B).onclick = () => categoryForm(null, (c) => {
      $('#f_cat', B).innerHTML = opts(S.categories, c.id, 'بدون فئة');
    });
    $('#saveP', B).onclick = async () => {
      const v = (s) => $(s, B) ? $(s, B).value.trim() : '';
      const err = (m) => { $('#f_err', B).textContent = m; haptic(40); };
      const name = v('#f_name'); if (!name) return err('اسم المنتج مطلوب');
      const sku = v('#f_sku'), barcode = v('#f_barcode');
      if (sku && S.products.some((x) => x.id !== id && (x.sku || '').toLowerCase() === sku.toLowerCase())) return err('رمز الصنف مستخدم لمنتج آخر');
      if (barcode && S.products.some((x) => x.id !== id && x.barcode === barcode)) return err('الباركود مستخدم لمنتج آخر');
      const data = {
        name, sku, barcode, categoryId: v('#f_cat'), supplierId: v('#f_sup'), unit: v('#f_unit') || 'قطعة',
        cost: toNum(v('#f_cost')), price: toNum(v('#f_price')), minQty: v('#f_min') === '' ? '' : toNum(v('#f_min')),
        location: v('#f_loc'), notes: v('#f_notes'), updatedAt: Date.now()
      };
      let prod;
      if (editing) { prod = Object.assign(editing, data); }
      else {
        prod = Object.assign({ id: uid(), qty: 0, createdAt: Date.now(), hasImage: false }, data);
        S.products.push(prod);
        const q = toNum(v('#f_qty'));
        if (q > 0) applyMovement({ productId: prod.id, type: 'in', qty: q, price: prod.cost, note: 'رصيد افتتاحي' });
        // keep cost as entered for opening balance
        prod.cost = data.cost;
      }
      if (img !== undefined) {
        if (img) { await DB.setImg(prod.id, img); imgCache.set(prod.id, img); prod.hasImage = true; }
      }
      persist('products'); await flush();
      closeEntry(entry); haptic(20);
      toast(editing ? 'تم حفظ التعديلات' : 'تمت إضافة المنتج');
      refreshOpen(); refresh();
    };
    hydrateImages(B);
    if (!editing) setTimeout(() => $('#f_name', B) && $('#f_name', B).focus(), 300);
  }

  function resizeImage(file, max) {
    return new Promise((res, rej) => {
      const r = new FileReader();
      r.onerror = rej;
      r.onload = () => {
        const im = new Image();
        im.onerror = rej;
        im.onload = () => {
          const s = Math.min(1, max / Math.max(im.width, im.height));
          const c = document.createElement('canvas'); c.width = Math.round(im.width * s); c.height = Math.round(im.height * s);
          c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
          res(c.toDataURL('image/jpeg', 0.82));
        };
        im.src = r.result;
      };
      r.readAsDataURL(file);
    });
  }

  async function deleteProduct(id) {
    const p = getProduct(id); if (!p) return;
    if (!(await confirmDel('حذف المنتج؟', `سيتم حذف «${esc(p.name)}». تبقى حركاته السابقة في السجل للمراجعة.`))) return;
    S.products = S.products.filter((x) => x.id !== id);
    if (p.hasImage) { DB.delImg(id); imgCache.delete(id); }
    persist('products');
    stack.slice().reverse().forEach((e) => { if (e.productId === id) closeEntry(e); });
    toast('تم حذف المنتج'); refresh();
  }

  function refreshOpen() { stack.forEach((e) => e.render && e.render()); }

  /* ------------------------------------------------------------ movements */
  const movementRowD = (m) => movementRow(m, true);
  function movementRow(m, withDay) {
    if (typeof withDay !== 'boolean') withDay = false;
    const p = getProduct(m.productId);
    const amt = m.type === 'adjust' ? (m.delta > 0 ? '+' : '−') + numTxt(Math.abs(m.delta)) : (m.type === 'in' ? '+' : '−') + numTxt(m.qty);
    return `<button class="item" data-act="open-movement" data-id="${m.id}"><span class="mv-ic ${m.type}">${ic(TYPE[m.type].icon)}</span>
      <div class="item-main"><div class="item-title">${esc(p ? p.name : m.productName)}</div>
      <div class="item-sub">${mvLabel(m)} · ${withDay ? relDay(m.date) + ' ' : ''}${timeFmt.format(m.date)}${m.ref ? ' · ' + esc(m.ref) : ''}${m.note ? ' · ' + esc(m.note) : ''}</div></div>
      <div class="mv-amt ${m.type}"><span class="num">${amt}</span><small>الرصيد ${numTxt(m.after)}</small></div></button>`;
  }
  function viewMovements() {
    if (!S.movements.length) {
      return emptyState('swap', 'لا توجد حركات', 'سجّل عمليات الإدخال والإخراج والجرد لتتبع المخزون بدقة.',
        `<button class="btn" data-act="move" data-type="in">${ic('plus')} حركة جديدة</button>`);
    }
    const chip = (t, label) => `<button class="chip ${mf.type === t ? 'active' : ''}" data-act="mfilter" data-t="${t}">${label}</button>`;
    return `<div class="search"><label class="search-box">${ic('search', 'sm')}<input id="mq" type="search" placeholder="ابحث باسم المنتج أو المرجع" value="${esc(mf.q)}"></label></div>
      <div class="chips">${chip('all', 'الكل')}${chip('in', 'إدخال')}${chip('out', 'إخراج')}${chip('adjust', 'تسوية جرد')}</div>
      <div id="mlist"></div>
      <button class="fab" data-act="move" data-type="in">${ic('plus')} حركة</button>`;
  }
  function renderMovementList() {
    const box = $('#mlist'); if (!box) return;
    const q = mf.q.trim().toLowerCase();
    const list = S.movements.filter((m) => {
      if (mf.type !== 'all' && m.type !== mf.type) return false;
      if (!q) return true;
      const p = getProduct(m.productId);
      return [p ? p.name : m.productName, m.ref, m.note].some((x) => String(x || '').toLowerCase().includes(q));
    }).slice(0, 400);
    if (!list.length) { box.innerHTML = emptyState('search', 'لا نتائج', 'لا توجد حركات مطابقة.'); return; }
    let html = '', cur = null, group = [];
    const flushG = () => { if (!group.length) return; html += `<div class="day-head"><span>${relDay(cur)}</span><span>${num(group.length)} حركة</span></div><div class="list">${group.map(movementRow).join('')}</div>`; group = []; };
    for (const m of list) { const d = startOfDay(m.date); if (d !== cur) { flushG(); cur = d; } group.push(m); }
    flushG();
    box.innerHTML = html;
  }

  function openMovement(id) {
    const m = S.movements.find((x) => x.id === id); if (!m) return;
    const p = getProduct(m.productId);
    const entry = openSheet({
      title: mvLabel(m),
      body: `<div class="detail-head" style="padding-top:0"><span class="mv-ic ${m.type}" style="width:60px;height:60px;margin:0 auto 8px;border-radius:18px">${ic(TYPE[m.type].icon, 'lg')}</span>
          <h2>${esc(p ? p.name : m.productName)}</h2><div class="item-sub">${dateFmt.format(m.date)} · ${timeFmt.format(m.date)}</div></div>
        <div class="preview"><div><small>قبل</small><b class="num">${numTxt(m.before)}</b></div><div class="arrow">${ic('back')}</div>
          <div><small>${m.type === 'adjust' ? 'الفرق' : 'الكمية'}</small><b class="num">${m.type === 'adjust' ? (m.delta > 0 ? '+' : '') + numTxt(m.delta) : numTxt(m.qty)}</b></div><div class="arrow">${ic('back')}</div>
          <div><small>بعد</small><b class="num">${numTxt(m.after)}</b></div></div>
        <div class="info-grid">
          <div><small>سعر الوحدة</small><b>${m.priced === false ? 'بدون سعر' : money(m.price)}</b></div>
          <div><small>الإجمالي</small><b>${money(Math.abs(m.type === 'adjust' ? m.delta * m.cost : m.qty * m.price))}</b></div>
          <div><small>المرجع / الفاتورة</small><b>${esc(m.ref || '—')}</b></div>
          <div><small>ملاحظة</small><b>${esc(m.note || '—')}</b></div></div>
        ${m.customerId && getCustomer(m.customerId) ? `<button class="btn light block" style="margin-bottom:10px" data-act="open-customer" data-id="${m.customerId}">${ic('users')} العميل: ${esc(getCustomer(m.customerId).name)}</button>` : ''}
        ${m.docId ? `<button class="btn light block" style="margin-bottom:10px" data-act="open-voucher" data-id="${m.docId}">${ic('file')} عرض السند رقم ${esc(m.docNo)}</button>` : ''}
        ${m.customerId ? `<button class="btn ghost block" style="margin-bottom:10px" data-act="edit-price" data-id="${m.id}">${ic('edit')} ${m.priced === false ? 'تحديد السعر' : 'تعديل السعر'}</button>` : ''}
        ${p ? `<button class="btn light block" style="margin-bottom:10px" data-act="open-product" data-id="${p.id}">${ic('box')} عرض المنتج</button>` : ''}
        <button class="btn danger block" id="delMv">${ic('trash')} حذف الحركة وعكس أثرها</button>`
    });
    $('#delMv', entry.el).onclick = async () => {
      if (!(await confirmDel('حذف الحركة؟', p ? `سيتم عكس أثرها على رصيد «${esc(p.name)}» (${m.delta > 0 ? '−' : '+'}${numTxt(Math.abs(m.delta))}).` : 'المنتج محذوف، ستُحذف الحركة من السجل فقط.'))) return;
      if (p) {
        const nq = round(p.qty - m.delta);
        if (nq < 0 && !S.settings.allowNegative) { toast('لا يمكن الحذف: سيصبح الرصيد سالباً'); return; }
        p.qty = nq; p.updatedAt = Date.now();
      }
      S.movements = S.movements.filter((x) => x.id !== id);
      persist('products', 'movements');
      closeEntry(entry); toast('تم حذف الحركة'); refreshOpen(); refresh();
    };
  }

  function productPicker(onPick) {
    const entry = openSheet({
      title: 'اختر منتجاً', full: true,
      body: `<div class="search" style="top:0"><label class="search-box">${ic('search', 'sm')}<input id="ppq" type="search" placeholder="بحث..."></label>
        <button class="icon-btn" id="ppScan">${ic('scan')}</button></div><div class="list" id="ppl"></div>`
    });
    const draw = () => {
      const q = $('#ppq', entry.el).value.trim().toLowerCase();
      const list = S.products.filter((p) => !q || [p.name, p.sku, p.barcode].some((x) => String(x || '').toLowerCase().includes(q)))
        .sort((a, b) => a.name.localeCompare(b.name, 'ar')).slice(0, 200);
      $('#ppl', entry.el).innerHTML = list.length ? list.map((p) => productRow(p).replace('data-act="open-product"', 'data-pick="1"')).join('') : emptyState('search', 'لا نتائج', '');
      hydrateImages(entry.el);
    };
    $('#ppq', entry.el).oninput = draw;
    $('#ppl', entry.el).onclick = (e) => { const b = e.target.closest('[data-pick]'); if (!b) return; closeEntry(entry, true); onPick(getProduct(b.dataset.id)); };
    $('#ppScan', entry.el).onclick = async () => {
      const c = await Scanner.scan(); if (!c) return;
      const p = findByCode(c);
      if (p) { closeEntry(entry, true); onPick(p); } else { $('#ppq', entry.el).value = c; draw(); toast('لا يوجد منتج بهذا الباركود'); }
    };
    draw();
  }

  function movementForm(type, productId) {
    if (!S.products.length) { toast('أضف منتجاً أولاً'); productForm(); return; }
    let t = type || 'in'; let prod = productId ? getProduct(productId) : null;
    const entry = openSheet({ title: 'حركة مخزون', full: true, body: '<div id="mvf"></div>',
      footer: `<div class="btn-row"><button class="btn" id="mvSave"></button>${productId ? '' : '<button class="btn ghost" id="mvSaveNew" style="flex:.7">حفظ وجديد</button>'}</div>` });
    const B = entry.el;
    const draw = (keep) => {
      const old = keep ? { qty: $('#mv_qty', B).value, price: $('#mv_price', B).value, ref: $('#mv_ref', B).value, note: $('#mv_note', B).value, date: $('#mv_date', B).value } : {};
      const defPrice = prod ? (t === 'out' ? prod.price : prod.cost) : '';
      $('#mvf', B).innerHTML = `
        <div class="seg">${['in', 'out', 'adjust'].map((k) => `<button class="${k} ${t === k ? 'active' : ''}" data-t="${k}">${ic(TYPE[k].icon, 'sm')}${TYPE[k].name}</button>`).join('')}</div>
        <div class="field"><label>المنتج</label>
          <button class="picker ${prod ? 'selected' : ''}" id="mv_pick">${prod ? thumb(prod, 'sm') + `<div class="item-main"><div class="item-title">${esc(prod.name)}</div><div class="item-sub">الرصيد: ${numTxt(prod.qty)} ${esc(prod.unit || '')}</div></div>${ic('chev', 'sm chev')}`
            : `<span class="thumb sm" style="background:var(--line);color:var(--muted)">${ic('box', 'sm')}</span><div class="item-main muted">اضغط لاختيار منتج</div><span class="icon-btn" id="mv_scan" style="width:38px;height:38px;box-shadow:none">${ic('scan', 'sm')}</span>`}</button></div>
        <div class="field"><label>${t === 'adjust' ? 'الكمية الفعلية بعد الجرد' : 'الكمية'}</label>
          <div class="stepper"><button type="button" data-step="1">+</button><input id="mv_qty" type="number" inputmode="decimal" step="any" min="0" value="${old.qty != null ? old.qty : (t === 'adjust' && prod ? prod.qty : '')}" placeholder="0"><button type="button" data-step="-1">−</button></div></div>
        <div id="mv_prev"></div>
        ${t === 'adjust' ? '' : `<div class="field"><label>${t === 'in' ? 'سعر الشراء للوحدة' : 'سعر البيع للوحدة'}</label><input id="mv_price" type="number" inputmode="decimal" step="any" min="0" value="${old.price != null && keep ? old.price : defPrice}"></div>`}
        <div class="grid2">
          <div class="field"><label>رقم المرجع / الفاتورة</label><input id="mv_ref" value="${esc(old.ref || '')}"></div>
          <div class="field"><label>التاريخ</label><input id="mv_date" type="datetime-local" value="${old.date || toLocalInput(Date.now())}"></div></div>
        <div class="field"><label>ملاحظة</label><input id="mv_note" value="${esc(old.note || '')}" placeholder="${t === 'adjust' ? 'سبب التسوية: تالف، فقد، جرد دوري...' : ''}"></div>
        <div class="err" id="mv_err"></div>`;
      if (t !== 'adjust' && !$('#mv_price', B)) { /* noop */ }
      $('#mvSave', B).className = 'btn ' + t;
      $('#mvSave', B).innerHTML = `${ic('check')} حفظ ${TYPE[t].name}`;
      hydrateImages(B); preview();
    };
    const preview = () => {
      const el = $('#mv_prev', B); if (!el) return;
      if (!prod) { el.innerHTML = ''; return; }
      const q = toNum($('#mv_qty', B).value);
      const after = t === 'in' ? prod.qty + q : t === 'out' ? prod.qty - q : q;
      el.innerHTML = `<div class="preview"><div><small>الحالي</small><b class="num">${numTxt(prod.qty)}</b></div><div class="arrow">${ic('back')}</div>
        <div><small>بعد الحفظ</small><b class="num" style="color:${after < 0 ? 'var(--out)' : 'inherit'}">${numTxt(after)}</b></div>
        ${t !== 'adjust' ? `<div><small>الإجمالي</small><b class="num">${numTxt(q * toNum(($('#mv_price', B) || {}).value))}</b></div>` : `<div><small>الفرق</small><b class="num">${after - prod.qty > 0 ? '+' : ''}${numTxt(after - prod.qty)}</b></div>`}</div>`;
    };
    B.addEventListener('click', async (e) => {
      const seg = e.target.closest('.seg button'); if (seg) { t = seg.dataset.t; draw(false); return; }
      const st = e.target.closest('[data-step]');
      if (st) { const i = $('#mv_qty', B); i.value = Math.max(0, round(toNum(i.value) + +st.dataset.step)); preview(); haptic(8); return; }
      if (e.target.closest('#mv_scan')) {
        e.stopPropagation();
        const c = await Scanner.scan(); if (!c) return;
        const p = findByCode(c); if (p) { prod = p; draw(true); } else toast('لا يوجد منتج بهذا الباركود');
        return;
      }
      if (e.target.closest('#mv_pick')) { productPicker((p) => { prod = p; draw(true); if (t === 'adjust') { $('#mv_qty', B).value = p.qty; preview(); } }); }
    });
    B.addEventListener('input', (e) => { if (e.target.id === 'mv_qty' || e.target.id === 'mv_price') preview(); });
    const save = (again) => {
      try {
        if (!prod) throw new Error('اختر المنتج أولاً');
        const qv = $('#mv_qty', B).value; if (qv === '') throw new Error('أدخل الكمية');
        const d = $('#mv_date', B).value;
        applyMovement({ productId: prod.id, type: t, qty: toNum(qv), price: $('#mv_price', B) ? $('#mv_price', B).value : '',
          ref: $('#mv_ref', B).value.trim(), note: $('#mv_note', B).value.trim(), date: d ? new Date(d).getTime() : Date.now() });
        haptic(25); toast(`تم حفظ ${TYPE[t].name}`);
        refreshOpen(); refresh();
        if (again) { prod = null; draw(false); } else closeEntry(entry);
      } catch (err) { $('#mv_err', B).textContent = err.message; haptic(50); }
    };
    $('#mvSave', B).onclick = () => save(false);
    if ($('#mvSaveNew', B)) $('#mvSaveNew', B).onclick = () => save(true);
    draw(false);
    if (!prod) setTimeout(() => productPicker((p) => { prod = p; draw(true); if (t === 'adjust') { $('#mv_qty', B).value = p.qty; preview(); } }), 50);
  }

  function findByCode(c) {
    const s = String(c).trim().toLowerCase();
    return S.products.find((p) => (p.barcode || '').toLowerCase() === s) || S.products.find((p) => (p.sku || '').toLowerCase() === s);
  }

  /* -------------------------------------------------------------- reports */
  const PERIODS = [['today', 'اليوم'], ['7', '7 أيام'], ['30', '30 يوم'], ['month', 'هذا الشهر'], ['year', 'هذه السنة'], ['all', 'الكل']];
  function periodStart(k) {
    const now = new Date();
    if (k === 'today') return startOfDay(now);
    if (k === '7') return startOfDay(now) - 6 * DAY;
    if (k === '30') return startOfDay(now) - 29 * DAY;
    if (k === 'month') return new Date(now.getFullYear(), now.getMonth(), 1).getTime();
    if (k === 'year') return new Date(now.getFullYear(), 0, 1).getTime();
    return 0;
  }
  function reportData() {
    const from = periodStart(rPeriod);
    const ms = S.movements.filter((m) => m.date >= from);
    const r = { inQty: 0, inVal: 0, outQty: 0, sales: 0, cogs: 0, adjLoss: 0, adjGain: 0, count: ms.length, top: {}, from };
    for (const m of ms) {
      if (m.type === 'in' && m.customerId) { if (m.priced !== false) { r.sales -= m.qty * m.price; r.cogs -= m.qty * m.cost; } }
      else if (m.type === 'in') { r.inQty += m.qty; r.inVal += m.qty * m.price; }
      else if (m.type === 'out') {
        r.outQty += m.qty; if (m.priced !== false) { r.sales += m.qty * m.price; r.cogs += m.qty * m.cost; }
        const k = m.productId; r.top[k] = r.top[k] || { id: k, name: m.productName, qty: 0, val: 0 }; r.top[k].qty += m.qty; r.top[k].val += m.qty * m.price;
      } else { const v = m.delta * m.cost; if (v < 0) r.adjLoss += -v; else r.adjGain += v; }
    }
    r.profit = r.sales - r.cogs;
    r.topList = Object.values(r.top).sort((a, b) => b.qty - a.qty).slice(0, 6);
    const moved = new Set(ms.filter((m) => m.type === 'out').map((m) => m.productId));
    r.slow = S.products.filter((p) => p.qty > 0 && !moved.has(p.id)).sort((a, b) => b.qty * b.cost - a.qty * a.cost).slice(0, 5);
    const cats = {};
    for (const p of S.products) {
      const c = getCat(p.categoryId); const k = c ? c.id : '_';
      cats[k] = cats[k] || { name: c ? c.name : 'بدون فئة', color: c ? c.color : '#94a3b8', val: 0, count: 0 };
      cats[k].val += Math.max(0, p.qty) * (p.cost || 0); cats[k].count++;
    }
    r.cats = Object.values(cats).sort((a, b) => b.val - a.val);
    return r;
  }
  function viewReports() {
    const r = reportData(); const st = stats();
    const okN = st.count - st.low - st.out;
    const maxTop = Math.max(1, ...r.topList.map((x) => x.qty));
    const maxCat = Math.max(1, ...r.cats.map((x) => x.val));
    return `
      <div class="period">${PERIODS.map(([k, l]) => `<button class="chip ${rPeriod === k ? 'active' : ''}" data-act="rperiod" data-k="${k}">${l}</button>`).join('')}</div>
      <div class="stat-row">
        <div class="stat wide"><small>${ic('trend', 'sm')} الربح التقديري من المبيعات</small><b style="color:${r.profit < 0 ? 'var(--out)' : 'var(--in)'}">${money(r.profit)}</b>
          <span>مبيعات ${moneyTxt(r.sales)} − تكلفة ${moneyTxt(r.cogs)}</span></div>
        <div class="stat"><small><span class="mv-ic in" style="width:24px;height:24px;border-radius:8px">${ic('in', 'sm')}</span> المدخلات</small><b>${num(r.inQty)}</b><span>بقيمة ${moneyTxt(r.inVal)}</span></div>
        <div class="stat"><small><span class="mv-ic out" style="width:24px;height:24px;border-radius:8px">${ic('out', 'sm')}</span> المخرجات</small><b>${num(r.outQty)}</b><span>بقيمة ${moneyTxt(r.sales)}</span></div>
        <div class="stat"><small>${ic('adjust', 'sm')} فروقات الجرد</small><b style="color:var(--out)"><span class="num">−${numTxt(r.adjLoss)}</span></b><span>زيادات +${moneyTxt(r.adjGain)}</span></div>
        <div class="stat"><small>${ic('swap', 'sm')} عدد الحركات</small><b>${num(r.count)}</b><span>خلال الفترة</span></div>
      </div>
      <div class="card"><div class="card-head"><h3>حالة المخزون</h3><span class="muted" style="font-size:12px">${num(st.count)} صنف</span></div>
        <div class="stack"><div style="width:${st.count ? okN / st.count * 100 : 0}%;background:var(--in)"></div><div style="width:${st.count ? st.low / st.count * 100 : 0}%;background:var(--warn)"></div><div style="width:${st.count ? st.out / st.count * 100 : 0}%;background:var(--out)"></div></div>
        <div class="legend"><span><i style="background:var(--in)"></i>متوفر ${okN}</span><span><i style="background:var(--warn)"></i>منخفض ${st.low}</span><span><i style="background:var(--out)"></i>نافد ${st.out}</span></div></div>
      <div class="card"><div class="card-head"><h3>الأكثر خروجاً</h3></div>
        ${r.topList.length ? r.topList.map((x) => `<div class="hbar"><div class="top"><span>${esc((getProduct(x.id) || x).name)}</span><span class="num">${numTxt(x.qty)}</span></div><div class="track"><div class="fill" style="width:${x.qty / maxTop * 100}%"></div></div></div>`).join('') : '<div class="muted center" style="padding:10px">لا توجد مبيعات في هذه الفترة</div>'}</div>
      <div class="card"><div class="card-head"><h3>قيمة المخزون حسب الفئة</h3></div>
        ${r.cats.length ? r.cats.map((c) => `<div class="hbar"><div class="top"><span>${esc(c.name)} <small class="muted">(${c.count})</small></span><span>${moneyTxt(c.val)}</span></div><div class="track"><div class="fill" style="width:${c.val / maxCat * 100}%;background:${c.color}"></div></div></div>`).join('') : '<div class="muted center">لا توجد بيانات</div>'}</div>
      <div class="card"><div class="card-head"><h3>أصناف راكدة</h3><span class="muted" style="font-size:12px">لم تُصرف خلال الفترة</span></div>
        ${r.slow.length ? r.slow.map(productRow).join('') : '<div class="muted center" style="padding:10px">لا توجد أصناف راكدة 👍</div>'}</div>
      <div class="section-title">تصدير</div>
      <div class="menu">
        <button data-act="csv-products"><span class="m-ic">${ic('file')}</span><span class="t">تقرير المخزون (Excel/CSV)<small>كل الأصناف مع الكميات والقيم</small></span>${ic('download', 'sm')}</button>
        <button data-act="csv-movements"><span class="m-ic">${ic('swap')}</span><span class="t">سجل الحركات (Excel/CSV)<small>حركات الفترة المحددة</small></span>${ic('download', 'sm')}</button>
        <button data-act="share-report"><span class="m-ic">${ic('share')}</span><span class="t">مشاركة ملخص التقرير<small>واتساب، بريد، ...</small></span>${ic('chev', 'sm')}</button>
      </div>`;
  }
  function csv(rows) {
    return '\ufeff' + rows.map((r) => r.map((v) => { const s = String(v == null ? '' : v); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }).join(',')).join('\r\n');
  }
  const stamp = () => new Date().toISOString().slice(0, 10);
  function exportProductsCsv() {
    const rows = [['الاسم', 'رمز الصنف', 'الباركود', 'الفئة', 'الوحدة', 'الكمية', 'الحد الأدنى', 'الحالة', 'سعر التكلفة', 'سعر البيع', 'قيمة التكلفة', 'القيمة البيعية', 'الموقع', 'المورد', 'ملاحظات']];
    for (const p of S.products.slice().sort((a, b) => a.name.localeCompare(b.name, 'ar'))) {
      const c = getCat(p.categoryId), s = getSup(p.supplierId);
      rows.push([p.name, p.sku, p.barcode, c ? c.name : '', p.unit, p.qty, minOf(p), STATUS_TXT[statusOf(p)], p.cost, p.price, round(p.qty * p.cost), round(p.qty * p.price), p.location, s ? s.name : '', p.notes]);
    }
    const st = stats(); rows.push([]); rows.push(['الإجمالي', '', '', '', '', st.units, '', '', '', '', round(st.cost), round(st.sale)]);
    saveFile(`مخزون-${stamp()}.csv`, 'text/csv', csv(rows));
  }
  function exportMovementsCsv() {
    const from = periodStart(rPeriod);
    const rows = [['التاريخ', 'الوقت', 'المنتج', 'النوع', 'الكمية', 'الرصيد قبل', 'الرصيد بعد', 'سعر الوحدة', 'الإجمالي', 'المرجع', 'ملاحظة']];
    for (const m of S.movements.filter((x) => x.date >= from)) {
      const p = getProduct(m.productId); const d = new Date(m.date);
      rows.push([d.toISOString().slice(0, 10), d.toTimeString().slice(0, 5), p ? p.name : m.productName, TYPE[m.type].name, m.delta, m.before, m.after, m.price, round(Math.abs(m.delta) * m.price), m.ref, m.note]);
    }
    saveFile(`حركات-${stamp()}.csv`, 'text/csv', csv(rows));
  }
  function shareReport() {
    const r = reportData(); const st = stats(); const label = PERIODS.find((x) => x[0] === rPeriod)[1];
    const lows = S.products.filter((p) => statusOf(p) !== 'ok').slice(0, 10);
    const txt = [`📦 تقرير مخزون — ${S.settings.storeName}`, `📅 ${dateFmt.format(Date.now())} (الفترة: ${label})`, '',
      `• عدد الأصناف: ${st.count}`, `• إجمالي الوحدات: ${numTxt(st.units)}`, `• قيمة المخزون: ${moneyTxt(st.cost)}`, `• القيمة البيعية: ${moneyTxt(st.sale)}`, '',
      `⬇️ المدخلات: ${numTxt(r.inQty)} (${moneyTxt(r.inVal)})`, `⬆️ المخرجات: ${numTxt(r.outQty)} (${moneyTxt(r.sales)})`, `💰 الربح التقديري: ${moneyTxt(r.profit)}`,
      lows.length ? '\n⚠️ أصناف تحتاج إعادة طلب:' : '', ...lows.map((p) => `- ${p.name}: ${numTxt(p.qty)} ${p.unit || ''}`)].join('\n');
    shareText('تقرير المخزون', txt);
  }

  /* ----------------------------------------------------------------- more */
  function viewMore() {
    const st = stats();
    return `
      <div class="store-card"><div class="thumb" style="background:var(--primary)">${ic('box', 'lg')}</div>
        <div class="item-main"><div class="item-title" style="font-size:17px">${esc(S.settings.storeName)}</div><div class="item-sub">${num(st.count)} صنف · ${num(S.movements.length)} حركة</div></div>
        <button class="icon-btn" data-act="settings">${ic('edit')}</button></div>
      <div class="section-title">البيانات الأساسية</div>
      <div class="menu">
        <button data-act="categories"><span class="m-ic">${ic('tag')}</span><span class="t">الفئات<small>${S.categories.length} فئة</small></span>${ic('chev', 'sm chev')}</button>
        <button data-act="suppliers"><span class="m-ic adj">${ic('truck')}</span><span class="t">الموردون<small>${S.suppliers.length} مورد</small></span>${ic('chev', 'sm chev')}</button>
      </div>
      <div class="section-title">الإعدادات والأمان</div>
      <div class="menu">
        <button data-act="settings"><span class="m-ic">${ic('settings')}</span><span class="t">الإعدادات العامة<small>اسم المتجر، العملة، المظهر</small></span>${ic('chev', 'sm chev')}</button>
        <button data-act="pin"><span class="m-ic warn">${ic('lock')}</span><span class="t">قفل التطبيق<small>${S.settings.pinHash ? 'مفعّل' : 'غير مفعّل'}</small></span>${ic('chev', 'sm chev')}</button>
      </div>
      <div class="section-title">النسخ الاحتياطي</div>
      <div class="menu">
        <button data-act="backup"><span class="m-ic">${ic('download')}</span><span class="t">تصدير نسخة احتياطية<small>ملف واحد يشمل كل البيانات والصور</small></span>${ic('chev', 'sm chev')}</button>
        <button data-act="restore"><span class="m-ic">${ic('upload')}</span><span class="t">استعادة نسخة احتياطية<small>من ملف ‎.json</small></span>${ic('chev', 'sm chev')}</button>
        <button data-act="sample"><span class="m-ic adj">${ic('sparkle')}</span><span class="t">تحميل بيانات تجريبية</span>${ic('chev', 'sm chev')}</button>
        <button data-act="wipe"><span class="m-ic danger">${ic('trash')}</span><span class="t" style="color:var(--out)">مسح جميع البيانات</span></button>
      </div>
      <input type="file" id="restoreInput" hidden>
      <div class="center muted" style="font-size:12.5px;margin-top:18px">مخزني — الإصدار ${VERSION}<br>جميع البيانات محفوظة على جهازك فقط</div>`;
  }

  function settingsForm() {
    const s = S.settings;
    const entry = openSheet({
      title: 'الإعدادات', full: true,
      body: `
        <div class="field"><label>اسم المتجر / المستودع</label><input id="s_name" value="${esc(s.storeName)}"></div>
        <div class="grid2"><div class="field"><label>العملة</label><input id="s_cur" list="curs" value="${esc(s.currency)}"><datalist id="curs">${['ر.س', 'د.إ', 'د.ك', 'ر.ق', 'د.ب', 'ر.ع', 'ج.م', 'د.أ', 'د.ع', '$', '€'].map((c) => `<option value="${c}">`).join('')}</datalist></div>
          <div class="field"><label>حد التنبيه الافتراضي</label><input id="s_low" type="number" inputmode="decimal" min="0" value="${s.lowDefault}"></div></div>
        <div class="field"><label>المظهر</label><div class="seg" id="s_theme">${[['auto', 'تلقائي'], ['light', 'فاتح'], ['dark', 'داكن']].map(([k, l]) => `<button class="${s.theme === k ? 'active' : ''}" data-v="${k}">${l}</button>`).join('')}</div></div>
        <div class="card">
          <label class="switch"><div><b>السماح بالرصيد السالب</b><small>السماح بالإخراج حتى لو كانت الكمية غير كافية</small></div><span class="toggle"><input type="checkbox" id="s_neg" ${s.allowNegative ? 'checked' : ''}><span></span></span></label>
          <label class="switch"><div><b>متوسط التكلفة المرجّح</b><small>تحديث سعر التكلفة تلقائياً عند كل إدخال</small></div><span class="toggle"><input type="checkbox" id="s_avg" ${s.avgCost ? 'checked' : ''}><span></span></span></label>
        </div>`,
      footer: `<button class="btn block" id="s_save">${ic('check')} حفظ</button>`
    });
    let theme = s.theme;
    $('#s_theme', entry.el).onclick = (e) => { const b = e.target.closest('button'); if (!b) return; theme = b.dataset.v; $$('#s_theme button', entry.el).forEach((x) => x.classList.toggle('active', x === b)); };
    $('#s_save', entry.el).onclick = () => {
      s.storeName = $('#s_name', entry.el).value.trim() || 'مخزني';
      s.currency = $('#s_cur', entry.el).value.trim() || 'ر.س';
      s.lowDefault = toNum($('#s_low', entry.el).value);
      s.allowNegative = $('#s_neg', entry.el).checked; s.avgCost = $('#s_avg', entry.el).checked; s.theme = theme;
      persist('settings'); applyTheme(); closeEntry(entry); toast('تم حفظ الإعدادات'); refresh();
    };
  }

  function categoriesManager() {
    const entry = openSheet({ title: 'الفئات', full: true, body: '', footer: `<button class="btn block" id="c_add">${ic('plus')} فئة جديدة</button>` });
    entry.render = () => {
      entry.body.innerHTML = S.categories.length ? `<div class="list">${S.categories.map((c) => {
        const n = S.products.filter((p) => p.categoryId === c.id).length;
        return `<button class="item" data-cid="${c.id}"><span class="thumb sm" style="background:${c.color}">${ic('tag', 'sm')}</span><div class="item-main"><div class="item-title">${esc(c.name)}</div><div class="item-sub">${n} منتج</div></div>${ic('edit', 'sm')}</button>`;
      }).join('')}</div>` : emptyState('tag', 'لا توجد فئات', 'نظّم منتجاتك في فئات مثل: مواد غذائية، منظفات، إلكترونيات.');
    };
    entry.body.onclick = (e) => { const b = e.target.closest('[data-cid]'); if (b) categoryForm(b.dataset.cid, () => { entry.render(); refresh(); }); };
    $('#c_add', entry.el).onclick = () => categoryForm(null, () => { entry.render(); refresh(); });
    entry.render();
  }
  function categoryForm(id, done) {
    const c = id ? getCat(id) : null; let color = c ? c.color : PALETTE[S.categories.length % PALETTE.length];
    const entry = openSheet({
      title: c ? 'تعديل الفئة' : 'فئة جديدة',
      body: `<div class="field"><label>اسم الفئة</label><input id="c_name" value="${esc(c ? c.name : '')}"></div>
        <div class="field"><label>اللون</label><div class="color-row" id="c_colors">${PALETTE.map((p) => `<button style="background:${p}" class="${p === color ? 'active' : ''}" data-c="${p}"></button>`).join('')}</div></div>
        <div class="err" id="c_err"></div>`,
      footer: `<div class="btn-row">${c ? `<button class="btn danger" id="c_del" style="flex:.5">${ic('trash')}</button>` : ''}<button class="btn" id="c_save">${ic('check')} حفظ</button></div>`
    });
    $('#c_colors', entry.el).onclick = (e) => { const b = e.target.closest('[data-c]'); if (!b) return; color = b.dataset.c; $$('#c_colors button', entry.el).forEach((x) => x.classList.toggle('active', x === b)); };
    $('#c_save', entry.el).onclick = () => {
      const name = $('#c_name', entry.el).value.trim(); if (!name) { $('#c_err', entry.el).textContent = 'اسم الفئة مطلوب'; return; }
      let obj;
      if (c) { c.name = name; c.color = color; obj = c; } else { obj = { id: uid(), name, color }; S.categories.push(obj); }
      persist('categories'); closeEntry(entry); done && done(obj);
    };
    if (c) $('#c_del', entry.el).onclick = async () => {
      if (!(await confirmDel('حذف الفئة؟', 'ستصبح منتجات هذه الفئة بدون فئة.'))) return;
      S.categories = S.categories.filter((x) => x.id !== id);
      S.products.forEach((p) => { if (p.categoryId === id) p.categoryId = ''; });
      if (pf.cat === id) pf.cat = '';
      persist('categories', 'products'); closeEntry(entry); done && done();
    };
    setTimeout(() => $('#c_name', entry.el) && $('#c_name', entry.el).focus(), 300);
  }

  function suppliersManager() {
    const entry = openSheet({ title: 'الموردون', full: true, body: '', footer: `<button class="btn block" id="s_add">${ic('plus')} مورد جديد</button>` });
    entry.render = () => {
      entry.body.innerHTML = S.suppliers.length ? `<div class="list">${S.suppliers.map((s) => {
        const n = S.products.filter((p) => p.supplierId === s.id).length;
        return `<div class="item"><span class="thumb sm" style="background:#7c3aed">${esc(initial(s.name))}</span>
          <div class="item-main"><div class="item-title">${esc(s.name)}</div><div class="item-sub">${s.phone ? `<span class="num">${esc(s.phone)}</span> · ` : ''}${n} منتج</div></div>
          ${s.phone ? `<a class="icon-btn" style="box-shadow:none;background:var(--in-soft);color:var(--in)" href="tel:${esc(s.phone)}">${ic('phone', 'sm')}</a>` : ''}
          <button class="icon-btn" style="box-shadow:none" data-sid="${s.id}">${ic('edit', 'sm')}</button></div>`;
      }).join('')}</div>` : emptyState('truck', 'لا يوجد موردون', 'أضف الموردين لربطهم بالمنتجات والتواصل معهم بسرعة.');
    };
    entry.body.onclick = (e) => { const b = e.target.closest('[data-sid]'); if (b) supplierForm(b.dataset.sid, entry.render); };
    $('#s_add', entry.el).onclick = () => supplierForm(null, entry.render);
    entry.render();
  }
  function supplierForm(id, done) {
    const s = id ? getSup(id) : null;
    const entry = openSheet({
      title: s ? 'تعديل المورد' : 'مورد جديد',
      body: `<div class="field"><label>اسم المورد</label><input id="u_name" value="${esc(s ? s.name : '')}"></div>
        <div class="field"><label>رقم الجوال</label><input id="u_phone" type="tel" dir="ltr" value="${esc(s ? s.phone : '')}"></div>
        <div class="field"><label>ملاحظات</label><input id="u_notes" value="${esc(s ? s.notes : '')}"></div><div class="err" id="u_err"></div>`,
      footer: `<div class="btn-row">${s ? `<button class="btn danger" id="u_del" style="flex:.5">${ic('trash')}</button>` : ''}<button class="btn" id="u_save">${ic('check')} حفظ</button></div>`
    });
    $('#u_save', entry.el).onclick = () => {
      const name = $('#u_name', entry.el).value.trim(); if (!name) { $('#u_err', entry.el).textContent = 'الاسم مطلوب'; return; }
      const data = { name, phone: $('#u_phone', entry.el).value.trim(), notes: $('#u_notes', entry.el).value.trim() };
      if (s) Object.assign(s, data); else S.suppliers.push(Object.assign({ id: uid() }, data));
      persist('suppliers'); closeEntry(entry); done && done();
    };
    if (s) $('#u_del', entry.el).onclick = async () => {
      if (!(await confirmDel('حذف المورد؟', 'سيتم فك ارتباطه بالمنتجات.'))) return;
      S.suppliers = S.suppliers.filter((x) => x.id !== id);
      S.products.forEach((p) => { if (p.supplierId === id) p.supplierId = ''; });
      persist('suppliers', 'products'); closeEntry(entry); done && done();
    };
  }

  /* --------------------------------------------------------- backup/files */
  function saveFile(name, mime, content) {
    if (Native) { Native.saveFile(name, mime, content, false); return; }
    offerFile(new File([content], name, { type: mime }));
  }
  function shareText(title, text) {
    if (Native) return Native.shareText(title, text);
    if (navigator.share) return navigator.share({ title, text }).catch(() => {});
    navigator.clipboard && navigator.clipboard.writeText(text).then(() => toast('تم نسخ التقرير'));
  }
  async function backup() {
    await flush();
    const images = await DB.allImgs();
    const data = { app: 'makhzan', version: 1, exportedAt: new Date().toISOString() };
    KEYS.forEach((k) => { data[k] = S[k]; });
    data.settings = Object.assign({}, S.settings, { pinHash: null });
    data.images = images;
    saveFile(`نسخة-مخزني-${stamp()}.json`, 'application/json', JSON.stringify(data));
  }
  async function restoreFrom(file) {
    try {
      const text = await file.text(); const d = JSON.parse(text);
      if (!d || d.app !== 'makhzan' || !Array.isArray(d.products)) throw new Error('الملف ليس نسخة احتياطية صالحة');
      const ok = await dialog({ title: 'استعادة النسخة؟', text: `تحتوي على ${d.products.length} منتج و${(d.movements || []).length} حركة. سيتم استبدال بياناتك الحالية.`, ok: 'استعادة', danger: true, icon: 'upload' });
      if (!ok) return;
      const pin = S.settings.pinHash;
      await DB.clear(); imgCache.clear();
      S.settings = Object.assign({}, DEFAULT_SETTINGS, d.settings || {}, { pinHash: pin, onboarded: true });
      S.categories = d.categories || []; S.suppliers = d.suppliers || []; S.products = d.products; S.movements = d.movements || []; S.customers = d.customers || []; S.payments = d.payments || [];
      for (const [k, v] of Object.entries(d.images || {})) await DB.setImg(k, v);
      KEYS.forEach((k) => dirty.add(k)); await flush();
      applyTheme(); toast('تمت استعادة البيانات بنجاح'); go('home');
    } catch (e) { dialog({ title: 'تعذرت الاستعادة', text: esc(e.message), cancel: false, danger: true }); }
  }
  async function wipe() {
    if (!(await confirmDel('مسح جميع البيانات؟', 'سيتم حذف كل المنتجات والحركات والإعدادات نهائياً. يُنصح بتصدير نسخة احتياطية أولاً.'))) return;
    if (!(await dialog({ title: 'تأكيد نهائي', text: 'لا يمكن التراجع عن هذه العملية.', danger: true, ok: 'نعم، امسح الكل' }))) return;
    await DB.clear(); imgCache.clear();
    S.settings = Object.assign({}, DEFAULT_SETTINGS, { onboarded: true }); S.categories = []; S.suppliers = []; S.products = []; S.movements = []; S.customers = []; S.payments = [];
    KEYS.forEach((k) => dirty.add(k)); await flush(); applyTheme(); toast('تم مسح البيانات'); go('home');
  }

  async function loadSample() {
    if (S.products.length && !(await dialog({ title: 'إضافة بيانات تجريبية؟', text: 'ستُضاف أصناف وحركات تجريبية إلى بياناتك الحالية.', ok: 'إضافة' }))) return;
    const cats = [['مواد غذائية', '#16a34a'], ['مشروبات', '#2563eb'], ['منظفات', '#7c3aed'], ['إلكترونيات', '#ea580c'], ['قرطاسية', '#db2777']]
      .map(([name, color]) => ({ id: uid(), name, color }));
    const sups = [{ id: uid(), name: 'شركة التوريدات المتحدة', phone: '0501234567', notes: '' }, { id: uid(), name: 'مؤسسة الأمانة التجارية', phone: '0559876543', notes: '' }];
    S.categories.push(...cats); S.suppliers.push(...sups);
    const items = [
      ['أرز بسمتي 5 كجم', 0, 'كيس', 38, 52, 40, 10, '6281000000014', 'A-1'], ['زيت زيتون 1 لتر', 0, 'حبة', 24, 35, 18, 8, '6281000000021', 'A-2'],
      ['سكر أبيض 2 كجم', 0, 'كيس', 9, 13, 4, 10, '6281000000038', 'A-3'], ['حليب طويل الأجل 1 لتر', 1, 'كرتون', 48, 62, 22, 6, '6281000000045', 'B-1'],
      ['مياه معدنية 330 مل', 1, 'كرتون', 11, 16, 60, 15, '6281000000052', 'B-2'], ['عصير برتقال 1 لتر', 1, 'حبة', 5.5, 8, 0, 12, '6281000000069', 'B-3'],
      ['منظف أرضيات 3 لتر', 2, 'حبة', 14, 21, 25, 6, '6281000000076', 'C-1'], ['مسحوق غسيل 6 كجم', 2, 'كيس', 42, 59, 7, 5, '6281000000083', 'C-2'],
      ['سماعات بلوتوث', 3, 'قطعة', 65, 119, 12, 4, '6281000000090', 'D-1'], ['شاحن سريع 25 واط', 3, 'قطعة', 28, 59, 3, 5, '6281000000106', 'D-2'],
      ['دفتر 100 ورقة', 4, 'قطعة', 3, 6, 120, 30, '6281000000113', 'E-1'], ['أقلام حبر أزرق (12)', 4, 'علبة', 7, 12, 35, 10, '6281000000120', 'E-2']
    ];
    const now = Date.now();
    for (const [name, ci, unit, cost, price, qty, min, barcode, loc] of items) {
      const p = { id: uid(), name, sku: '', barcode, categoryId: cats[ci].id, supplierId: sups[ci % 2].id, unit, cost, price, qty: 0, minQty: min, location: loc, notes: '', hasImage: false, createdAt: now, updatedAt: now };
      p.sku = nextSku(); S.products.push(p);
      const opening = qty + Math.round(Math.random() * 20) + 10;
      applyMovement({ productId: p.id, type: 'in', qty: opening, price: cost, note: 'رصيد افتتاحي', ref: 'OB-1', date: now - 14 * DAY });
      let left = opening - qty;
      for (let d = 12; d >= 0 && left > 0; d -= 1 + Math.floor(Math.random() * 3)) {
        const q = Math.min(left, 1 + Math.floor(Math.random() * Math.max(2, opening / 5)));
        applyMovement({ productId: p.id, type: 'out', qty: q, price, ref: 'INV-' + (1000 + Math.floor(Math.random() * 900)), date: now - d * DAY - Math.floor(Math.random() * 8) * 3600000 });
        left -= q;
      }
      if (left > 0) applyMovement({ productId: p.id, type: 'adjust', qty: p.qty - left, note: 'جرد دوري', date: now - 3600000 });
    }
    const custs = [['أبو فهد', 'تموينات أبو فهد', '0501112233'], ['سالم العتيبي', 'بقالة النور', '0552223344'], ['محمد الحربي', 'سوبرماركت الريان', '0563334455']]
      .map(([name, shop, phone]) => ({ id: uid(), name, shop, phone, notes: '', createdAt: now }));
    S.customers.push(...custs);
    const pick = (i) => S.products[S.products.length - 12 + i];
    const plan = [[0, 6, [[0, 3], [2, 4], [6, 2]], true], [0, 2, [[4, 5], [10, 10]], false], [1, 4, [[1, 2], [3, 3], [11, 5]], true], [2, 1, [[8, 1], [7, 1], [4, 4]], true]];
    for (const [ci, daysAgo, lines, priced] of plan) {
      try { saveDoc({ kind: 'issue', customerId: custs[ci].id, priced, date: now - daysAgo * DAY + 3600000, lines: lines.map(([pi, q]) => { const p = pick(pi); return { pid: p.id, qty: Math.min(q, Math.max(0, p.qty)), price: p.price }; }).filter((l) => l.qty > 0) }); } catch (e) { /* skip */ }
    }
    S.payments.push({ id: uid(), customerId: custs[0].id, amount: 100, date: now - 3 * DAY, method: 'نقدي', note: 'دفعة أولى' });
    S.payments.push({ id: uid(), customerId: custs[1].id, amount: 50, date: now - 1 * DAY, method: 'تحويل', note: '' });
    persist('customers', 'payments', 'settings');
    await flush(); toast('تمت إضافة البيانات التجريبية'); refresh();
  }

  /* -------------------------------------------------------------- scanner */
  const Scanner = (function () {
    let active = null;
    function scan() {
      if (active) return Promise.resolve(null);
      return new Promise((resolve) => {
        const el = document.createElement('div'); el.className = 'scanner';
        el.innerHTML = `<video playsinline muted autoplay></video><div class="frame"><div class="laser"></div></div>
          <div class="s-top"><button class="s-btn" data-x>${ic('x')}</button><h3>مسح الباركود</h3><button class="s-btn" data-torch>${ic('flash')}</button></div>
          <div class="s-msg" hidden></div>
          <div class="s-bottom"><p>وجّه الكاميرا نحو الباركود</p><div class="s-manual"><input placeholder="أو اكتب الرقم يدوياً" inputmode="numeric"><button class="btn">${ic('check')}</button></div></div>`;
        document.body.appendChild(el);
        const video = $('video', el); let stream = null, stopped = false, timer = null, torch = false;
        const entry = { el, kind: 'scanner', onClose: () => finish(null) };
        stack.push(entry); active = entry;
        function finish(code) {
          if (stopped) return; stopped = true; clearTimeout(timer);
          if (stream) stream.getTracks().forEach((t) => t.stop());
          const i = stack.indexOf(entry); if (i >= 0) stack.splice(i, 1);
          el.remove(); active = null; resolve(code);
        }
        const msg = (m) => { const e = $('.s-msg', el); e.hidden = false; e.textContent = m; };
        $('[data-x]', el).onclick = () => finish(null);
        const manual = () => { const v = $('.s-manual input', el).value.trim(); if (v) finish(v); };
        $('.s-manual button', el).onclick = manual;
        $('.s-manual input', el).onkeydown = (e) => { if (e.key === 'Enter') manual(); };
        $('[data-torch]', el).onclick = async () => {
          try { const tr = stream.getVideoTracks()[0]; torch = !torch; await tr.applyConstraints({ advanced: [{ torch }] }); $('[data-torch]', el).classList.toggle('on', torch); }
          catch (e) { toast('الفلاش غير مدعوم'); }
        };
        const got = (code) => { if (stopped || !code) return; haptic(60); beep(); finish(String(code)); };
        (async () => {
          try {
            if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw new Error('nocam');
            stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false });
            if (stopped) { stream.getTracks().forEach((t) => t.stop()); return; }
            video.srcObject = stream; await video.play().catch(() => {});
            let detector = null;
            if ('BarcodeDetector' in window) {
              try { const f = await window.BarcodeDetector.getSupportedFormats(); if (f && f.length) detector = new window.BarcodeDetector({ formats: f }); } catch (e) { detector = null; }
            }
            let zx = null; const canvas = document.createElement('canvas'); const ctx = canvas.getContext('2d', { willReadFrequently: true });
            if (!detector && window.ZXing) {
              const Z = window.ZXing; const hints = new Map();
              hints.set(Z.DecodeHintType.POSSIBLE_FORMATS, [Z.BarcodeFormat.EAN_13, Z.BarcodeFormat.EAN_8, Z.BarcodeFormat.UPC_A, Z.BarcodeFormat.UPC_E, Z.BarcodeFormat.CODE_128, Z.BarcodeFormat.CODE_39, Z.BarcodeFormat.ITF, Z.BarcodeFormat.QR_CODE, Z.BarcodeFormat.DATA_MATRIX]);
              hints.set(Z.DecodeHintType.TRY_HARDER, true);
              zx = new Z.MultiFormatReader(); zx.setHints(hints);
            }
            if (!detector && !zx) { msg('تعذّر تحميل قارئ الباركود — أدخل الرقم يدوياً'); return; }
            const tick = async () => {
              if (stopped) return;
              if (video.readyState >= 2 && video.videoWidth) {
                try {
                  if (detector) {
                    const r = await detector.detect(video); if (r && r.length) return got(r[0].rawValue);
                  } else {
                    const vw = video.videoWidth, vh = video.videoHeight;
                    const cw = Math.min(vw, 960), ch = Math.round(cw * 0.5); const sx = (vw - cw) / 2, sy = (vh - ch) / 2;
                    canvas.width = cw; canvas.height = ch; ctx.drawImage(video, sx, sy, cw, ch, 0, 0, cw, ch);
                    const Z = window.ZXing;
                    const bmp = new Z.BinaryBitmap(new Z.HybridBinarizer(new Z.HTMLCanvasElementLuminanceSource(canvas)));
                    const r = zx.decode(bmp); if (r) return got(r.getText());
                  }
                } catch (e) { /* not found in this frame */ }
              }
              timer = setTimeout(tick, detector ? 120 : 180);
            };
            tick();
          } catch (e) {
            msg(e && e.name === 'NotAllowedError' ? 'لم يتم السماح باستخدام الكاميرا' : 'الكاميرا غير متاحة — أدخل الرقم يدوياً');
          }
        })();
      });
    }
    function close() { if (active) active.onClose(); }
    return { scan, close, isOpen: () => !!active };
  })();
  function beep() {
    try { const C = window.AudioContext || window.webkitAudioContext; const a = new C(); const o = a.createOscillator(); const g = a.createGain();
      o.frequency.value = 1500; g.gain.value = 0.08; o.connect(g); g.connect(a.destination); o.start(); setTimeout(() => { o.stop(); a.close(); }, 110); } catch (e) { /* ignore */ }
  }

  async function scanLookup() {
    const c = await Scanner.scan(); if (!c) return;
    const p = findByCode(c);
    if (p) openProduct(p.id);
    else if (await dialog({ title: 'منتج غير مسجّل', text: `لا يوجد منتج بالباركود <b class="num">${esc(c)}</b>. هل تريد إضافته؟`, ok: 'إضافة منتج', icon: 'scan' })) productForm(null, { barcode: c });
  }

  /* ----------------------------------------------------------------- lock */
  async function sha(s) {
    try { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('mkz:' + s)); return Array.from(new Uint8Array(b)).map((x) => x.toString(16).padStart(2, '0')).join(''); }
    catch (e) { let h = 0; for (const ch of 'mkz:' + s) h = (h * 33 + ch.charCodeAt(0)) >>> 0; return 'h' + h; }
  }
  function pinPad(title, sub, onDone, cancellable) {
    const el = document.createElement('div'); el.className = 'lock';
    let v = '';
    el.innerHTML = `<div class="l-ic">${ic('lock', 'lg')}</div><h2>${title}</h2><p>${sub}</p><div class="dots">${'<i></i>'.repeat(4)}</div>
      <div class="keypad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<button data-k="${n}">${n}</button>`).join('')}
      <button data-k="x" style="background:none;font-size:15px">${cancellable ? 'إلغاء' : ''}</button><button data-k="0">0</button><button data-k="d" style="background:none">${ic('del')}</button></div>`;
    document.body.appendChild(el);
    const dots = () => $$('.dots i', el).forEach((d, i) => d.classList.toggle('f', i < v.length));
    const api = {
      el, reset(msg) { v = ''; dots(); const d = $('.dots', el); d.classList.remove('shake'); void d.offsetWidth; d.classList.add('shake'); if (msg) $('p', el).textContent = msg; haptic(80); },
      set(t, s) { $('h2', el).textContent = t; $('p', el).textContent = s; v = ''; dots(); }, close() { el.remove(); }
    };
    el.onclick = (e) => {
      const b = e.target.closest('[data-k]'); if (!b) return; const k = b.dataset.k; haptic(8);
      if (k === 'x') { if (cancellable) { api.close(); onDone(null, api); } return; }
      if (k === 'd') v = v.slice(0, -1); else if (v.length < 4) v += k;
      dots(); if (v.length === 4) setTimeout(() => onDone(v, api), 120);
    };
    return api;
  }
  let locked = false;
  function lockScreen() {
    if (!S.settings.pinHash || locked) return;
    locked = true;
    pinPad('مخزني مقفل', 'أدخل رمز الدخول', async (v, pad) => {
      if ((await sha(v)) === S.settings.pinHash) { pad.close(); locked = false; } else pad.reset('رمز غير صحيح، حاول مجدداً');
    }, false);
  }
  async function pinSetup() {
    if (S.settings.pinHash) {
      const ok = await dialog({ title: 'قفل التطبيق مفعّل', text: 'هل تريد إلغاء رمز القفل؟', ok: 'إلغاء القفل', cancel: 'رجوع', danger: true, icon: 'lock' });
      if (ok) { S.settings.pinHash = null; persist('settings'); toast('تم إلغاء القفل'); refresh(); }
      return;
    }
    let first = null;
    pinPad('رمز جديد', 'اختر رمزاً من 4 أرقام', async (v, pad) => {
      if (v == null) return;
      if (!first) { first = v; pad.set('تأكيد الرمز', 'أعد إدخال الرمز'); return; }
      if (v !== first) { first = null; pad.set('رمز جديد', 'الرمزان غير متطابقين، حاول مجدداً'); pad.reset(); return; }
      S.settings.pinHash = await sha(v); persist('settings'); pad.close(); toast('تم تفعيل قفل التطبيق'); refresh();
    }, true);
  }

  /* -------------------------------------------------------------- actions */
  const ACTIONS = {
    'tab': (d) => { closeAll(); if (d.tab === 'daily' && tab !== 'daily') dState.mode = dState.mode || 'cal'; go(d.tab); },
    'daily-log': () => { closeAll(); dState.mode = 'log'; go('daily'); },
    'daily-today': () => { dState.mode = 'cal'; dState.day = startOfDay(Date.now()); dState.month = monthStart(Date.now()); render(); },
    'dmode': (d) => { dState.mode = d.m; render(); },
    'dsel': (d) => { dState.day = +d.t; $$('.cal-day').forEach((x) => x.classList.toggle('sel', +x.dataset.t === dState.day)); renderDayPanel(); },
    'dmonth': (d) => { const m = new Date(dState.month); m.setMonth(m.getMonth() + +d.d); dState.month = m.getTime(); render(); },
    'daily-pdf': () => pdfSheet({ title: 'يومية ' + dayFmt.format(dState.day), build: (o) => dailySpec(dState.day, o) }),
    'voucher': (d) => voucherForm({ kind: d.kind, customerId: d.cid, date: d.date ? +d.date : null }),
    'open-voucher': (d) => openVoucher(d.id),
    'edit-price': (d) => editPrice(d.id),
    'new-customer': () => customerForm(),
    'open-customer': (d) => openCustomer(d.id),
    'payment': (d) => paymentForm(d.cid),
    'statement': (d) => statementSheet(d.cid),
    'goto-products': (d) => { pf.filter = d.filter || 'all'; pf.cat = ''; go('products'); },
    'new-product': () => productForm(),
    'edit-product': (d) => productForm(d.id),
    'open-product': (d) => openProduct(d.id),
    'delete-product': (d) => deleteProduct(d.id),
    'move': (d) => movementForm(d.type, d.id),
    'open-movement': (d) => openMovement(d.id),
    'pfilter': (d) => { pf.filter = d.f; pf.cat = ''; $$('.chips .chip').forEach((c) => c.classList.toggle('active', c.dataset.f === d.f)); renderProductList(); },
    'pcat': (d) => { pf.cat = pf.cat === d.id ? '' : d.id; pf.filter = 'all'; $$('.chips .chip').forEach((c) => c.classList.toggle('active', pf.cat ? c.dataset.id === pf.cat : c.dataset.f === 'all')); renderProductList(); },
    'mfilter': (d) => { mf.type = d.t; $$('.chips .chip').forEach((c) => c.classList.toggle('active', c.dataset.t === d.t)); renderMovementList(); },
    'rperiod': (d) => { rPeriod = d.k; render(); },
    'scan-lookup': scanLookup,
    'scan-search': async () => { const c = await Scanner.scan(); if (!c) return; const p = findByCode(c); if (p) openProduct(p.id); else { pf.q = c; render(); toast('لا يوجد منتج بهذا الباركود'); } },
    'csv-products': exportProductsCsv, 'csv-movements': exportMovementsCsv, 'share-report': shareReport,
    'settings': settingsForm, 'categories': categoriesManager, 'suppliers': suppliersManager, 'pin': pinSetup,
    'backup': backup, 'restore': () => { const i = $('#restoreInput'); i.value = ''; i.click(); }, 'sample': loadSample, 'wipe': wipe
  };
  function closeAll() { while (stack.length) closeEntry(stack[stack.length - 1], true); }

  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    const fn = ACTIONS[b.dataset.act]; if (!fn) return;
    e.preventDefault(); fn(b.dataset);
  });
  document.addEventListener('input', (e) => {
    if (e.target.id === 'cq') { cf.q = e.target.value; renderCustomerList(); }
    if (e.target.id === 'pq') { pf.q = e.target.value; renderProductList(); }
    if (e.target.id === 'mq') { mf.q = e.target.value; renderMovementList(); }
  });
  document.addEventListener('change', (e) => {
    if (e.target.id === 'psort') { pf.sort = e.target.value; renderProductList(); }
    if (e.target.id === 'restoreInput' && e.target.files[0]) restoreFrom(e.target.files[0]);
  });

  /* ---------------------------------------------------------- native glue */
  let hiddenAt = 0;
  window.App = {
    handleBack() {
      if (locked) return false;
      if (stack.length) { const top = stack[stack.length - 1]; if (top.kind === 'scanner') Scanner.close(); else closeEntry(top); return true; }
      const lockEl = document.querySelector('.lock'); if (lockEl) { lockEl.remove(); return true; }
      if (tab !== 'home') { go('home'); return true; }
      return false;
    },
    onPdfDone(ok) { $('#busy') && $('#busy').remove(); if (!ok) toast('تعذر إنشاء ملف PDF'); },
    _pdf: (spec) => buildPdf(spec),
    _webPdf: (spec) => { const r = buildPdf(spec); return webPdf(r.html, r.pages).then((b) => b.arrayBuffer()).then((ab) => Array.from(new Uint8Array(ab))); }, _spec: (k, a, b) => ({ daily: dailySpec, statement: statementSpec, voucher: voucherSpec })[k](a, b),
    onFileSaved(ok, chosen) { if (!chosen) return; toast(ok ? 'تم حفظ الملف بنجاح' : 'تعذر حفظ الملف'); },
    onPause() { flush(); hiddenAt = Date.now(); }
  };
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { flush(); hiddenAt = Date.now(); }
    else if (hiddenAt && Date.now() - hiddenAt > 60000) lockScreen();
  });
  window.addEventListener('beforeunload', flush);
  if (window.matchMedia) matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { if (S.settings.theme === 'auto') applyTheme(); });

  /* ============================================================ customers */
  const getCustomer = (id) => S.customers.find((c) => c.id === id);
  const cf = { q: '' };
  function mvLabel(m) {
    if (m.customerId && m.type === 'out') return 'صرف لعميل';
    if (m.customerId && m.type === 'in') return 'مرتجع من عميل';
    if (m.type === 'in' && m.docId) return 'وارد';
    return TYPE[m.type].name;
  }
  function custStats(cid, from, to) {
    from = from || 0; to = to == null ? Infinity : to;
    const r = { taken: 0, returned: 0, paid: 0, takenQty: 0, retQty: 0, unpriced: 0, items: {}, last: 0 };
    for (const m of S.movements) {
      if (m.customerId !== cid || m.date < from || m.date > to) continue;
      const k = m.productId; const it = r.items[k] || (r.items[k] = { id: k, name: m.productName, unit: m.unit, qty: 0, val: 0, pricedQty: 0, last: 0 });
      const v = m.priced === false ? 0 : m.qty * m.price;
      if (m.type === 'out') { r.takenQty += m.qty; r.taken += v; it.qty += m.qty; it.val += v; if (m.priced !== false) it.pricedQty += m.qty; else r.unpriced++; }
      else if (m.type === 'in') { r.retQty += m.qty; r.returned += v; it.qty -= m.qty; it.val -= v; if (m.priced !== false) it.pricedQty -= m.qty; }
      it.last = Math.max(it.last, m.date); r.last = Math.max(r.last, m.date);
    }
    for (const p of S.payments) { if (p.customerId === cid && p.date >= from && p.date <= to) { r.paid += p.amount; r.last = Math.max(r.last, p.date); } }
    r.balance = round(r.taken - r.returned - r.paid);
    r.itemList = Object.values(r.items).map((it) => { const pp = getProduct(it.id); if (pp) { it.name = pp.name; it.unit = pp.unit; } return it; })
      .filter((it) => Math.abs(it.qty) > 0.0001).sort((a, b) => b.last - a.last);
    return r;
  }
  function allBalances() {
    const out = {};
    for (const c of S.customers) out[c.id] = { taken: 0, returned: 0, paid: 0, last: 0 };
    for (const m of S.movements) {
      const o = m.customerId && out[m.customerId]; if (!o) continue;
      const v = m.priced === false ? 0 : m.qty * m.price;
      if (m.type === 'out') o.taken += v; else if (m.type === 'in') o.returned += v;
      o.last = Math.max(o.last, m.date);
    }
    for (const p of S.payments) { const o = out[p.customerId]; if (o) { o.paid += p.amount; o.last = Math.max(o.last, p.date); } }
    for (const k in out) out[k].balance = round(out[k].taken - out[k].returned - out[k].paid);
    return out;
  }
  function debtBadge(b) {
    if (b > 0.001) return `<div class="debt"><b class="num">${numTxt(b)}</b><span>عليه</span></div>`;
    if (b < -0.001) return `<div class="debt credit"><b class="num">${numTxt(-b)}</b><span>له</span></div>`;
    return `<div class="debt zero"><b>${ic('check', 'sm')}</b><span>مسدّد</span></div>`;
  }
  function custAvatar(c, cls) {
    let h = 0; for (const ch of c.name || '') h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    return `<div class="thumb ${cls || ''}" style="background:${PALETTE[h % PALETTE.length]}">${esc(initial(c.name))}</div>`;
  }
  function viewCustomers() {
    if (!S.customers.length) {
      return emptyState('users', 'لا يوجد عملاء', 'أضف أصحاب المحلات لتسجيل ما يأخذونه من بضاعة ومتابعة المديونية والدفعات.',
        `<button class="btn" data-act="new-customer">${ic('plus')} إضافة عميل</button>`);
    }
    const b = allBalances(); let tot = 0, n = 0;
    for (const k in b) if (b[k].balance > 0.001) { tot += b[k].balance; n++; }
    return `<div class="bal-card"><small>إجمالي المديونيات المستحقة</small><b>${num(tot)} <small>${esc(S.settings.currency)}</small></b>
        <div class="bal-row"><span>${num(n)} عميل عليهم مبالغ</span><span>${num(S.customers.length)} عميل</span></div></div>
      <div class="search"><label class="search-box">${ic('search', 'sm')}<input id="cq" type="search" placeholder="ابحث بالاسم أو المحل أو الجوال" value="${esc(cf.q)}"></label></div>
      <div class="list" id="clist"></div>
      <button class="fab" data-act="new-customer">${ic('plus')} عميل</button>`;
  }
  function renderCustomerList() {
    const box = $('#clist'); if (!box) return;
    const b = allBalances(); const q = cf.q.trim().toLowerCase();
    const list = S.customers.filter((c) => !q || [c.name, c.shop, c.phone].some((x) => String(x || '').toLowerCase().includes(q)))
      .sort((x, y) => (b[y.id].balance - b[x.id].balance) || (b[y.id].last - b[x.id].last));
    box.innerHTML = list.length ? list.map((c) => `<button class="item" data-act="open-customer" data-id="${c.id}">${custAvatar(c)}
      <div class="item-main"><div class="item-title">${esc(c.name)}</div><div class="item-sub">${esc(c.shop || '')}${c.shop && c.phone ? ' · ' : ''}${c.phone ? `<span class="num">${esc(c.phone)}</span>` : ''}</div>
      <div class="item-sub">${b[c.id].last ? 'آخر تعامل: ' + relDay(b[c.id].last) : 'لا توجد تعاملات'}</div></div>${debtBadge(b[c.id].balance)}</button>`).join('')
      : emptyState('search', 'لا نتائج', '');
  }
  function waLink(phone) {
    let d = String(phone || '').replace(/[٠-٩]/g, (x) => '٠١٢٣٤٥٦٧٨٩'.indexOf(x)).replace(/\D/g, '');
    if (d.startsWith('00')) d = d.slice(2); else if (d.startsWith('0')) d = '966' + d.slice(1);
    return 'https://wa.me/' + d;
  }
  function customerForm(id, done) {
    const c = id ? getCustomer(id) : null;
    const entry = openSheet({
      title: c ? 'تعديل العميل' : 'عميل جديد',
      body: `<div class="field"><label>اسم العميل <span class="req">*</span></label><input id="k_name" value="${esc(c ? c.name : '')}" placeholder="مثال: أبو فهد"></div>
        <div class="field"><label>اسم المحل</label><input id="k_shop" value="${esc(c ? c.shop : '')}" placeholder="مثال: بقالة النور"></div>
        <div class="field"><label>رقم الجوال</label><input id="k_phone" type="tel" dir="ltr" value="${esc(c ? c.phone : '')}" placeholder="05xxxxxxxx"></div>
        <div class="field"><label>ملاحظات</label><input id="k_notes" value="${esc(c ? c.notes : '')}" placeholder="الموقع في السوق، حد الائتمان..."></div><div class="err" id="k_err"></div>`,
      footer: `<div class="btn-row">${c ? `<button class="btn danger" id="k_del" style="flex:.5">${ic('trash')}</button>` : ''}<button class="btn" id="k_save">${ic('check')} حفظ</button></div>`
    });
    $('#k_save', entry.el).onclick = () => {
      const name = $('#k_name', entry.el).value.trim(); if (!name) { $('#k_err', entry.el).textContent = 'اسم العميل مطلوب'; return; }
      const data = { name, shop: $('#k_shop', entry.el).value.trim(), phone: $('#k_phone', entry.el).value.trim(), notes: $('#k_notes', entry.el).value.trim() };
      let obj; if (c) obj = Object.assign(c, data); else { obj = Object.assign({ id: uid(), createdAt: Date.now() }, data); S.customers.push(obj); }
      persist('customers'); closeEntry(entry); toast(c ? 'تم حفظ التعديلات' : 'تمت إضافة العميل');
      refreshOpen(); refresh(); done && done(obj);
    };
    if (c) $('#k_del', entry.el).onclick = async () => {
      const st = custStats(c.id);
      if (!(await confirmDel('حذف العميل؟', st.balance ? `على العميل رصيد ${moneyTxt(st.balance)}. سيُحذف العميل ودفعاته، وتبقى حركات البضاعة في السجل.` : 'سيُحذف العميل ودفعاته، وتبقى حركات البضاعة في السجل.'))) return;
      S.customers = S.customers.filter((x) => x.id !== c.id); S.payments = S.payments.filter((p) => p.customerId !== c.id);
      persist('customers', 'payments'); stack.slice().reverse().forEach((e) => { if (e.customerId === c.id) closeEntry(e); });
      closeEntry(entry); toast('تم حذف العميل'); refresh();
    };
    setTimeout(() => !c && $('#k_name', entry.el) && $('#k_name', entry.el).focus(), 300);
  }
  function customerPicker(onPick) {
    const entry = openSheet({ title: 'اختر العميل', full: true,
      body: `<div class="search" style="top:0"><label class="search-box">${ic('search', 'sm')}<input id="kpq" type="search" placeholder="بحث..."></label>
        <button class="icon-btn" id="kpNew">${ic('plus')}</button></div><div class="list" id="kpl"></div>` });
    const draw = () => {
      const q = $('#kpq', entry.el).value.trim().toLowerCase(); const b = allBalances();
      const list = S.customers.filter((c) => !q || [c.name, c.shop, c.phone].some((x) => String(x || '').toLowerCase().includes(q))).sort((x, y) => x.name.localeCompare(y.name, 'ar'));
      $('#kpl', entry.el).innerHTML = list.length ? list.map((c) => `<button class="item" data-kid="${c.id}">${custAvatar(c, 'sm')}<div class="item-main"><div class="item-title">${esc(c.name)}</div><div class="item-sub">${esc(c.shop || '')}</div></div>${debtBadge(b[c.id].balance)}</button>`).join('')
        : emptyState('users', 'لا يوجد عملاء', 'أضف عميلاً جديداً بالضغط على +');
    };
    $('#kpq', entry.el).oninput = draw;
    $('#kpl', entry.el).onclick = (e) => { const x = e.target.closest('[data-kid]'); if (!x) return; closeEntry(entry, true); onPick(getCustomer(x.dataset.kid)); };
    $('#kpNew', entry.el).onclick = () => customerForm(null, (c) => { closeEntry(entry, true); onPick(c); });
    draw();
    if (!S.customers.length) setTimeout(() => customerForm(null, (c) => { closeEntry(entry, true); onPick(c); }), 50);
  }

  function openCustomer(id) {
    const c0 = getCustomer(id); if (!c0) return;
    let view = 'items';
    const entry = openSheet({ title: 'حساب العميل', full: true, body: '',
      headExtra: `<button class="icon-btn" data-cedit>${ic('edit')}</button>` });
    entry.customerId = id;
    $('[data-cedit]', entry.el).onclick = () => customerForm(id);
    entry.render = () => {
      const c = getCustomer(id); if (!c) { closeEntry(entry); return; }
      const st = custStats(id);
      const ms = S.movements.filter((m) => m.customerId === id);
      const pays = S.payments.filter((p) => p.customerId === id);
      // statement entries grouped by document
      const docs = {};
      for (const m of ms) {
        const k = m.docId || m.id; const d = docs[k] || (docs[k] = { kind: m.type === 'out' ? 'issue' : 'return', docId: m.docId, mid: m.id, docNo: m.docNo, date: m.date, lines: 0, qty: 0, val: 0, unpriced: 0 });
        d.lines++; d.qty += m.qty; if (m.priced === false) d.unpriced++; else d.val += m.qty * m.price;
      }
      const entries = Object.values(docs).map((d) => ({ t: d.date, d })).concat(pays.map((p) => ({ t: p.date, p }))).sort((a, b) => a.t - b.t);
      let run = 0;
      for (const e of entries) { run += e.d ? (e.d.kind === 'issue' ? e.d.val : -e.d.val) : -e.p.amount; e.run = run; }
      entries.reverse();
      entry.body.innerHTML = `
        <div class="detail-head" style="padding-bottom:8px">${custAvatar(c)}<h2>${esc(c.name)}</h2><div class="item-sub">${esc(c.shop || '')}${c.notes ? ' · ' + esc(c.notes) : ''}</div>
          ${c.phone ? `<div class="contact-row"><a href="tel:${esc(c.phone)}" class="pill in">${ic('phone', 'sm')} اتصال</a><a href="${waLink(c.phone)}" class="pill wa">${ic('chat', 'sm')} واتساب</a></div>` : ''}</div>
        <div class="bal-card ${st.balance > 0.001 ? '' : 'zero'}"><small>${st.balance < -0.001 ? 'رصيد لصالح العميل' : 'المبلغ المتبقي على العميل'}</small>
          <b>${num(Math.abs(st.balance))} <small>${esc(S.settings.currency)}</small></b>
          <div class="bal-row"><span>البضاعة ${numTxt(st.taken)}</span><span>المرتجع ${numTxt(st.returned)}</span><span>المدفوع ${numTxt(st.paid)}</span></div>
          ${st.unpriced ? `<div class="bal-warn">${ic('alert', 'sm')} ${st.unpriced} صنف بدون سعر — غير محسوب في المبلغ</div>` : ''}</div>
        <div class="actions4">
          <button data-act="voucher" data-kind="issue" data-cid="${id}"><span class="qi out">${ic('out')}</span>صرف بضاعة</button>
          <button data-act="payment" data-cid="${id}"><span class="qi in">${ic('cash')}</span>تسجيل دفعة</button>
          <button data-act="voucher" data-kind="return" data-cid="${id}"><span class="qi adj">${ic('ret')}</span>مرتجع</button>
          <button data-act="statement" data-cid="${id}"><span class="qi add">${ic('pdf')}</span>كشف PDF</button></div>
        <div class="seg" id="cseg"><button class="${view === 'items' ? 'active' : ''}" data-v="items">الأصناف عنده (${st.itemList.length})</button><button class="${view === 'log' ? 'active' : ''}" data-v="log">كشف الحساب (${entries.length})</button></div>
        ${view === 'items' ? (st.itemList.length ? `<div class="list">${st.itemList.map((it) => `<div class="item"><div class="thumb sm" style="background:${(getProduct(it.id) && colorOf(getProduct(it.id))) || '#64748b'}">${esc(initial(it.name))}</div>
            <div class="item-main"><div class="item-title">${esc(it.name)}</div><div class="item-sub">آخر صرف: ${relDay(it.last)}${it.val ? ' · القيمة ' + moneyTxt(it.val) : ' · بدون سعر'}</div></div>
            <div class="qty ${it.qty < 0 ? 'out' : ''}"><b class="num">${numTxt(it.qty)}</b><span>${esc(it.unit || '')}</span></div></div>`).join('')}</div>`
          : emptyState('box', 'لا توجد أصناف عند العميل', 'سجّل صرف بضاعة للعميل لتظهر هنا.'))
        : (entries.length ? `<div class="list">${entries.map((e) => e.d
          ? `<button class="item" data-act="${e.d.docId ? 'open-voucher' : 'open-movement'}" data-id="${e.d.docId || e.d.mid}"><span class="mv-ic ${e.d.kind === 'issue' ? 'out' : 'adjust'}">${ic(e.d.kind === 'issue' ? 'out' : 'ret')}</span>
              <div class="item-main"><div class="item-title">${e.d.kind === 'issue' ? 'سند صرف' : 'مرتجع'} ${e.d.docNo ? '#' + esc(e.d.docNo) : ''}</div><div class="item-sub">${relDay(e.d.date)} · ${e.d.lines} صنف · ${numTxt(e.d.qty)} قطعة${e.d.unpriced ? ' · ' + e.d.unpriced + ' بدون سعر' : ''}</div></div>
              <div class="mv-amt ${e.d.kind === 'issue' ? 'out' : 'in'}"><span class="num">${!e.d.val && e.d.unpriced ? '' : (e.d.kind === 'issue' ? '+' : '−') + numTxt(e.d.val)}</span>${!e.d.val && e.d.unpriced ? '<span style="font-size:12px">بدون سعر</span>' : ''}<small>الرصيد ${numTxt(e.run)}</small></div></button>`
          : `<button class="item" data-pay="${e.p.id}"><span class="mv-ic in">${ic('cash')}</span>
              <div class="item-main"><div class="item-title">دفعة ${esc(e.p.method || '')}</div><div class="item-sub">${relDay(e.p.date)}${e.p.note ? ' · ' + esc(e.p.note) : ''}</div></div>
              <div class="mv-amt in"><span class="num">−${numTxt(e.p.amount)}</span><small>الرصيد ${numTxt(e.run)}</small></div></button>`).join('')}</div>`
          : emptyState('file', 'لا توجد تعاملات', ''))}`;
    };
    entry.body.addEventListener('click', (e) => {
      const sg = e.target.closest('#cseg button'); if (sg) { view = sg.dataset.v; entry.render(); return; }
      const py = e.target.closest('[data-pay]'); if (py) paymentForm(id, py.dataset.pay);
    });
    entry.render();
  }

  function paymentForm(cid, payId) {
    const c = getCustomer(cid); if (!c) return;
    const p = payId ? S.payments.find((x) => x.id === payId) : null;
    const bal = custStats(cid).balance;
    let method = p ? p.method : 'نقدي';
    const entry = openSheet({
      title: p ? 'تعديل الدفعة' : 'تسجيل دفعة',
      body: `<div class="picker selected" style="margin-bottom:14px">${custAvatar(c, 'sm')}<div class="item-main"><div class="item-title">${esc(c.name)}</div><div class="item-sub">المتبقي عليه: ${moneyTxt(bal)}</div></div></div>
        <div class="field"><label>المبلغ المدفوع</label><div class="input-group"><input id="y_amt" type="number" inputmode="decimal" step="any" min="0" value="${p ? p.amount : ''}" placeholder="0" style="font-size:20px;font-weight:800;text-align:center">
          ${!p && bal > 0 ? `<button class="btn ghost" type="button" id="y_all" style="height:50px;flex:none">كامل المبلغ</button>` : ''}</div></div>
        <div class="field"><label>طريقة الدفع</label><div class="seg" id="y_m">${['نقدي', 'تحويل', 'شبكة', 'شيك'].map((x) => `<button class="${x === method ? 'active' : ''}" data-v="${x}">${x}</button>`).join('')}</div></div>
        <div class="grid2"><div class="field"><label>التاريخ</label><input id="y_date" type="datetime-local" value="${toLocalInput(p ? p.date : Date.now())}"></div>
          <div class="field"><label>ملاحظة</label><input id="y_note" value="${esc(p ? p.note : '')}"></div></div><div class="err" id="y_err"></div>`,
      footer: `<div class="btn-row">${p ? `<button class="btn danger" id="y_del" style="flex:.5">${ic('trash')}</button>` : ''}<button class="btn in" id="y_save">${ic('check')} حفظ الدفعة</button></div>`
    });
    const B = entry.el;
    $('#y_m', B).onclick = (e) => { const b = e.target.closest('button'); if (!b) return; method = b.dataset.v; $$('#y_m button', B).forEach((x) => x.classList.toggle('active', x === b)); };
    if ($('#y_all', B)) $('#y_all', B).onclick = () => { $('#y_amt', B).value = round(bal); };
    $('#y_save', B).onclick = () => {
      const amount = toNum($('#y_amt', B).value); if (!(amount > 0)) { $('#y_err', B).textContent = 'أدخل مبلغاً صحيحاً'; return; }
      const d = $('#y_date', B).value;
      const data = { amount: round(amount), method, note: $('#y_note', B).value.trim(), date: d ? new Date(d).getTime() : Date.now() };
      if (p) Object.assign(p, data); else S.payments.push(Object.assign({ id: uid(), customerId: cid }, data));
      persist('payments'); closeEntry(entry); haptic(25); toast('تم حفظ الدفعة'); refreshOpen(); refresh();
    };
    if (p) $('#y_del', B).onclick = async () => {
      if (!(await confirmDel('حذف الدفعة؟', `سيُضاف ${moneyTxt(p.amount)} إلى رصيد العميل.`))) return;
      S.payments = S.payments.filter((x) => x.id !== p.id); persist('payments'); closeEntry(entry); toast('تم حذف الدفعة'); refreshOpen(); refresh();
    };
  }

  function editPrice(mid) {
    const m = S.movements.find((x) => x.id === mid); if (!m) return;
    const p = getProduct(m.productId);
    const entry = openSheet({ title: 'سعر الصنف',
      body: `<div class="picker selected" style="margin-bottom:14px"><div class="item-main"><div class="item-title">${esc(p ? p.name : m.productName)}</div><div class="item-sub">الكمية: ${numTxt(m.qty)} ${esc(m.unit || '')}</div></div></div>
        <div class="field"><label>سعر الوحدة</label><input id="ep" type="number" inputmode="decimal" step="any" min="0" value="${m.priced === false ? (p ? p.price : '') : m.price}" style="font-size:20px;font-weight:800;text-align:center"></div>
        <label class="switch"><div><b>بدون سعر</b><small>لا يُحتسب في مديونية العميل</small></div><span class="toggle"><input type="checkbox" id="epn" ${m.priced === false ? 'checked' : ''}><span></span></span></label>`,
      footer: `<button class="btn block" id="eps">${ic('check')} حفظ</button>` });
    $('#eps', entry.el).onclick = () => {
      const none = $('#epn', entry.el).checked;
      m.priced = !none; m.price = none ? 0 : round(toNum($('#ep', entry.el).value));
      persist('movements'); closeEntry(entry); toast('تم تحديث السعر'); refreshOpen(); refresh();
    };
  }

  /* ============================================================= vouchers */
  const KIND = {
    receive: { title: 'وارد جديد', type: 'in', btn: 'in', pdf: 'سند استلام بضاعة' },
    issue: { title: 'صرف بضاعة لعميل', type: 'out', btn: 'out', pdf: 'سند صرف بضاعة' },
    return: { title: 'مرتجع من عميل', type: 'in', btn: 'adjust', pdf: 'سند مرتجع بضاعة' }
  };
  function saveDoc(o) {
    const k = KIND[o.kind];
    if ((o.kind === 'issue' || o.kind === 'return') && !getCustomer(o.customerId)) throw new Error('اختر العميل');
    const lines = (o.lines || []).filter((l) => l.qty > 0);
    if (!lines.length) throw new Error('أضف صنفاً واحداً على الأقل بكمية صحيحة');
    if (k.type === 'out' && !S.settings.allowNegative) {
      const need = {}; for (const l of lines) need[l.pid] = (need[l.pid] || 0) + toNum(l.qty);
      for (const pid in need) { const p = getProduct(pid); if (p && need[pid] > p.qty + 1e-9) throw new Error(`الكمية غير كافية من «${p.name}» — المتوفر ${numTxt(p.qty)}`); }
    }
    const docId = uid(); const docNo = String(++S.settings.docSeq); persist('settings');
    for (const l of lines) {
      applyMovement({ productId: l.pid, type: k.type, qty: toNum(l.qty), price: o.priced === false ? 0 : l.price, priced: o.priced !== false || k.type === 'in' && !o.customerId,
        customerId: o.customerId || '', supplierId: o.supplierId || '', docId, docNo, ref: o.ref || '', note: o.note || '', date: o.date || Date.now() });
    }
    return { docId, docNo };
  }
  function voucherForm(o) {
    if (!S.products.length) { toast('أضف منتجاً أولاً'); productForm(); return; }
    const kind = o.kind || 'receive'; const K = KIND[kind];
    let cust = o.customerId ? getCustomer(o.customerId) : null;
    let priced = true; let supplierId = '';
    const lines = [];
    let date = Date.now();
    if (o.date) { const d = new Date(o.date); const n = new Date(); d.setHours(n.getHours(), n.getMinutes(), 0, 0); date = d.getTime(); }
    const entry = openSheet({ title: K.title, full: true, body: '<div id="vf"></div>',
      footer: `<button class="btn ${K.btn} block" id="vSave"></button>` });
    const B = entry.el;
    const defPrice = (p) => {
      if (kind === 'receive') return p.cost || '';
      if (kind === 'return' && cust) { const last = S.movements.find((m) => m.customerId === cust.id && m.productId === p.id && m.type === 'out' && m.priced !== false); if (last) return last.price; }
      return p.price || '';
    };
    const lineTotal = (l) => toNum(l.qty) * toNum(l.price);
    const totals = () => { let q = 0, v = 0; for (const l of lines) { q += toNum(l.qty); v += lineTotal(l); } return { q, v }; };
    const updTotals = () => {
      const t = totals();
      $('#vTot', B).innerHTML = `<span>${num(lines.length)} صنف · ${num(t.q)} قطعة</span>${priced ? `<span>${money(t.v)}</span>` : '<span>بدون أسعار</span>'}`;
      lines.forEach((l, i) => { const el = $(`[data-lt="${i}"]`, B); if (el) el.innerHTML = priced ? num(lineTotal(l)) : ''; });
      $('#vSave', B).innerHTML = `${ic('check')} حفظ ${kind === 'receive' ? 'الوارد' : 'السند'} (${lines.length} صنف)`;
    };
    const holding = (pid) => cust ? (custStats(cust.id).items[pid] || { qty: 0 }).qty : 0;
    const draw = () => {
      const custBox = kind === 'receive' ? `<div class="field"><label>المورد (اختياري)</label><select id="v_sup"><option value="">بدون</option>${S.suppliers.map((x) => `<option value="${x.id}" ${x.id === supplierId ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select></div>`
        : `<div class="field"><label>العميل</label><button class="picker ${cust ? 'selected' : ''}" id="v_cust">${cust ? custAvatar(cust, 'sm') + `<div class="item-main"><div class="item-title">${esc(cust.name)}</div><div class="item-sub">${esc(cust.shop || '')} · الرصيد ${moneyTxt(custStats(cust.id).balance)}</div></div>${ic('chev', 'sm chev')}`
          : `<span class="thumb sm" style="background:var(--line);color:var(--muted)">${ic('users', 'sm')}</span><div class="item-main muted">اضغط لاختيار العميل</div>`}</button></div>`;
      $('#vf', B).innerHTML = `${custBox}
        <div class="grid2"><div class="field"><label>التاريخ</label><input id="v_date" type="datetime-local" value="${toLocalInput(date)}"></div>
          <div class="field"><label>${kind === 'receive' ? 'رقم فاتورة المورد' : 'المرجع'}</label><input id="v_ref" value="${esc(o._ref || '')}"></div></div>
        ${kind !== 'receive' ? `<div class="card" style="padding:4px 14px;margin-bottom:14px"><label class="switch"><div><b>تحديد الأسعار</b><small>${priced ? 'تُحتسب قيمة الأصناف على العميل' : 'تسجيل الأصناف بدون سعر (يمكن تحديده لاحقاً)'}</small></div><span class="toggle"><input type="checkbox" id="v_priced" ${priced ? 'checked' : ''}><span></span></span></label></div>` : ''}
        <div class="section-title" style="margin-top:4px">الأصناف</div>
        <div id="vLines">${lines.map((l, i) => { const p = getProduct(l.pid); return `<div class="vline">
          <div class="vline-top">${thumb(p, 'sm')}<div class="item-main"><div class="item-title">${esc(p.name)}</div><div class="item-sub">المتوفر ${numTxt(p.qty)} ${esc(p.unit || '')}${kind === 'return' ? ' · عند العميل ' + numTxt(holding(p.id)) : ''}</div></div>
            <button class="icon-btn" style="width:36px;height:36px;box-shadow:none;background:var(--out-soft);color:var(--out)" data-rm="${i}">${ic('x', 'sm')}</button></div>
          <div class="vline-row"><div class="mini-step"><button data-vs="${i}" data-d="1">+</button><input data-q="${i}" type="number" inputmode="decimal" step="any" min="0" value="${l.qty}"><button data-vs="${i}" data-d="-1">−</button></div>
            ${priced ? `<input class="price" data-p="${i}" type="number" inputmode="decimal" step="any" min="0" value="${l.price}" placeholder="السعر"><div class="ltotal" data-lt="${i}"></div>` : `<span class="muted" style="font-size:12.5px">${esc(p.unit || '')}</span>`}</div></div>`; }).join('')}</div>
        <div class="add-line"><button class="btn ghost" id="vAdd" style="flex:1">${ic('plus')} إضافة صنف</button><button class="btn ghost" id="vScan" style="width:56px;padding:0">${ic('scan')}</button></div>
        <div class="vtotal" id="vTot"></div>
        <div class="field"><label>ملاحظة</label><input id="v_note" value="${esc(o._note || '')}"></div>
        <div class="err" id="v_err"></div>`;
      hydrateImages(B); updTotals();
    };
    const keep = () => { const d = $('#v_date', B).value; if (d) date = new Date(d).getTime(); o._ref = $('#v_ref', B).value; o._note = $('#v_note', B).value; if ($('#v_sup', B)) supplierId = $('#v_sup', B).value; };
    const addProduct = (p) => {
      if (!p) return; keep();
      const ex = lines.find((l) => l.pid === p.id);
      if (ex) ex.qty = round(toNum(ex.qty) + 1); else lines.push({ pid: p.id, qty: 1, price: defPrice(p) });
      draw(); haptic(10);
      const i = lines.findIndex((l) => l.pid === p.id); const inp = $(`[data-q="${i}"]`, B); if (inp) { inp.scrollIntoView({ block: 'center' }); }
    };
    B.addEventListener('click', async (e) => {
      const t = e.target;
      if (t.closest('#v_cust')) { keep(); customerPicker((c) => { cust = c; lines.forEach((l) => { const p = getProduct(l.pid); if (p) l.price = defPrice(p); }); draw(); }); return; }
      if (t.closest('#vAdd')) { productPicker(addProduct); return; }
      if (t.closest('#vScan')) { const c = await Scanner.scan(); if (!c) return; const p = findByCode(c); if (p) addProduct(p); else toast('لا يوجد منتج بهذا الباركود'); return; }
      const rm = t.closest('[data-rm]'); if (rm) { keep(); lines.splice(+rm.dataset.rm, 1); draw(); return; }
      const vs = t.closest('[data-vs]');
      if (vs) { const i = +vs.dataset.vs; lines[i].qty = Math.max(0, round(toNum(lines[i].qty) + +vs.dataset.d)); $(`[data-q="${i}"]`, B).value = lines[i].qty; updTotals(); haptic(6); }
    });
    B.addEventListener('input', (e) => {
      const t = e.target;
      if (t.dataset.q != null) { lines[+t.dataset.q].qty = t.value; updTotals(); }
      if (t.dataset.p != null) { lines[+t.dataset.p].price = t.value; updTotals(); }
    });
    B.addEventListener('change', (e) => { if (e.target.id === 'v_priced') { keep(); priced = e.target.checked; draw(); } });
    $('#vSave', B).onclick = async () => {
      keep();
      try {
        const res = saveDoc({ kind, customerId: cust ? cust.id : '', supplierId, priced: kind === 'receive' ? true : priced, ref: o._ref, note: o._note, date,
          lines: lines.map((l) => ({ pid: l.pid, qty: toNum(l.qty), price: toNum(l.price) })) });
        haptic(25); closeEntry(entry); refreshOpen(); refresh();
        if (kind === 'receive') { toast(`تم حفظ الوارد (${lines.length} صنف)`); return; }
        if (await dialog({ title: `تم حفظ السند رقم ${res.docNo}`, text: 'هل تريد إرسال السند للعميل أو طباعته؟', ok: 'إرسال / طباعة', cancel: 'لاحقاً', icon: 'check' })) voucherPdf(res.docId);
      } catch (err) { $('#v_err', B).textContent = err.message; haptic(50); }
    };
    draw();
    if (kind !== 'receive' && !cust) setTimeout(() => customerPicker((c) => { cust = c; draw(); setTimeout(() => productPicker(addProduct), 60); }), 50);
    else setTimeout(() => productPicker(addProduct), 50);
  }

  function docMovements(docId) { return S.movements.filter((m) => m.docId === docId).sort((a, b) => a.createdAt - b.createdAt); }
  function openVoucher(docId) {
    const ms0 = docMovements(docId); if (!ms0.length) return;
    const entry = openSheet({ title: 'سند', full: true, body: '' });
    entry.render = () => {
      const ms = docMovements(docId); if (!ms.length) { closeEntry(entry); return; }
      const m0 = ms[0]; const c = getCustomer(m0.customerId); const sup = getSup(m0.supplierId);
      const kind = m0.customerId ? (m0.type === 'out' ? 'issue' : 'return') : 'receive';
      entry.setTitle(`${KIND[kind].pdf} #${esc(m0.docNo)}`);
      let tq = 0, tv = 0; ms.forEach((m) => { tq += m.qty; if (m.priced !== false) tv += m.qty * m.price; });
      entry.body.innerHTML = `
        <div class="info-grid"><div><small>رقم السند</small><b class="num">#${esc(m0.docNo)}</b></div><div><small>التاريخ</small><b>${dateFmt.format(m0.date)}</b></div>
          <div><small>${c ? 'العميل' : 'المورد'}</small><b>${c ? esc(c.name) : sup ? esc(sup.name) : '—'}</b></div><div><small>الإجمالي</small><b>${money(tv)}</b></div></div>
        ${m0.ref || m0.note ? `<div class="card"><small class="muted">${esc([m0.ref, m0.note].filter(Boolean).join(' · '))}</small></div>` : ''}
        <div class="card"><div class="card-head"><h3>الأصناف</h3><span class="muted" style="font-size:12px">${num(ms.length)} صنف · ${num(tq)} قطعة</span></div>
        ${ms.map((m) => `<div class="item"><div class="item-main"><div class="item-title">${esc((getProduct(m.productId) || m).productName || (getProduct(m.productId) || {}).name || m.productName)}</div>
          <div class="item-sub"><span class="num">${numTxt(m.qty)}</span> ${esc(m.unit || '')} × ${m.priced === false ? 'بدون سعر' : moneyTxt(m.price)}</div></div>
          <b class="num">${m.priced === false ? '' : numTxt(m.qty * m.price)}</b>
          ${m.customerId ? `<button class="icon-btn" style="width:38px;height:38px;box-shadow:none;background:var(--primary-soft);color:var(--primary)" data-act="edit-price" data-id="${m.id}">${ic('edit', 'sm')}</button>` : ''}</div>`).join('')}</div>
        <div class="btn-row" style="margin-bottom:10px"><button class="btn" data-vpdf>${ic('pdf')} PDF / طباعة</button>${c ? `<button class="btn light" data-act="open-customer" data-id="${c.id}">${ic('users')} العميل</button>` : ''}</div>
        <button class="btn danger block" data-vdel>${ic('trash')} حذف السند وعكس أثره</button>`;
    };
    entry.body.addEventListener('click', async (e) => {
      if (e.target.closest('[data-vpdf]')) { voucherPdf(docId); return; }
      if (e.target.closest('[data-vdel]')) {
        const ms = docMovements(docId);
        if (!(await confirmDel('حذف السند؟', `سيتم حذف ${ms.length} صنف وعكس أثرها على المخزون${ms[0].customerId ? ' وحساب العميل' : ''}.`))) return;
        for (const m of ms) { const p = getProduct(m.productId); if (p) { p.qty = round(p.qty - m.delta); p.updatedAt = Date.now(); } }
        S.movements = S.movements.filter((m) => m.docId !== docId); persist('products', 'movements');
        closeEntry(entry); toast('تم حذف السند'); refreshOpen(); refresh();
      }
    });
    entry.render();
  }

  /* ================================================================ daily */
  const monthStart = (t) => { const d = new Date(t); return new Date(d.getFullYear(), d.getMonth(), 1).getTime(); };
  const dState = { mode: 'cal', month: monthStart(Date.now()), day: startOfDay(Date.now()) };
  const monthFmt = new Intl.DateTimeFormat('ar-u-ca-gregory-nu-latn', { month: 'long', year: 'numeric' });
  function viewDaily() {
    const seg = `<div class="seg"><button class="${dState.mode === 'cal' ? 'active' : ''}" data-act="dmode" data-m="cal">${ic('calendar', 'sm')} التقويم</button><button class="${dState.mode === 'log' ? 'active' : ''}" data-act="dmode" data-m="log">${ic('swap', 'sm')} السجل الكامل</button></div>`;
    if (dState.mode === 'log') return seg + viewMovements();
    const m0 = new Date(dState.month); const y = m0.getFullYear(), mo = m0.getMonth();
    const days = new Date(y, mo + 1, 0).getDate(); const firstDow = new Date(y, mo, 1).getDay();
    const marks = {};
    const from = dState.month, to = new Date(y, mo + 1, 1).getTime();
    for (const m of S.movements) { if (m.date < from || m.date >= to) continue; const k = startOfDay(m.date); const o = marks[k] || (marks[k] = { i: 0, o: 0 }); if (m.type === 'in') o.i += m.qty; else if (m.type === 'out') o.o += m.qty; }
    const today = startOfDay(Date.now());
    const wd = ['ح', 'ن', 'ث', 'ر', 'خ', 'ج', 'س'];
    let cells = wd.map((w) => `<div class="wd">${w}</div>`).join('');
    for (let i = 0; i < firstDow; i++) cells += '<div></div>';
    for (let d = 1; d <= days; d++) {
      const t = new Date(y, mo, d).getTime(); const mk = marks[t];
      cells += `<button class="cal-day ${t === today ? 'today' : ''} ${t === dState.day ? 'sel' : ''} ${t > today ? 'future' : ''}" data-act="dsel" data-t="${t}"><span class="num">${d}</span>
        <span class="cd-dots">${mk && mk.i ? '<i class="i"></i>' : ''}${mk && mk.o ? '<i class="o"></i>' : ''}</span></button>`;
    }
    return `${seg}<div class="cal"><div class="cal-head"><button class="icon-btn" data-act="dmonth" data-d="-1">${ic('chev', 'sm')}</button><b>${monthFmt.format(dState.month)}</b>
        <button class="icon-btn" data-act="dmonth" data-d="1">${ic('chev', 'sm chev')}</button></div><div class="cal-grid">${cells}</div>
        <div class="legend" style="justify-content:center;margin-top:8px"><span><i style="background:var(--in)"></i>وارد</span><span><i style="background:var(--out)"></i>صادر</span></div></div>
      <div id="dayPanel">${dayPanelHtml()}</div>`;
  }
  function dayData(day) {
    const ms = S.movements.filter((m) => startOfDay(m.date) === day).sort((a, b) => a.date - b.date);
    const pays = S.payments.filter((p) => startOfDay(p.date) === day);
    const r = { ins: ms.filter((m) => m.type === 'in' && !m.customerId), rets: ms.filter((m) => m.type === 'in' && m.customerId), outs: ms.filter((m) => m.type === 'out'), adj: ms.filter((m) => m.type === 'adjust'), pays };
    r.inQty = r.ins.reduce((a, m) => a + m.qty, 0); r.inVal = r.ins.reduce((a, m) => a + m.qty * m.price, 0);
    r.outQty = r.outs.reduce((a, m) => a + m.qty, 0); r.outVal = r.outs.reduce((a, m) => a + (m.priced === false ? 0 : m.qty * m.price), 0);
    r.payTot = pays.reduce((a, p) => a + p.amount, 0);
    r.inProducts = new Set(r.ins.map((m) => m.productId)).size;
    return r;
  }
  function dayPanelHtml() {
    const day = dState.day; const r = dayData(day);
    const sec = (title, list, icon) => list.length ? `<div class="day-head"><span>${title}</span><span>${num(list.length)}</span></div><div class="list">${list.map((m) => movementRow(m, false)).join('')}</div>` : '';
    const isFuture = day > startOfDay(Date.now());
    return `<div class="card"><div class="card-head"><h3>${relDay(day) === 'اليوم' ? 'اليوم · ' + dayFmt.format(day) : dayFmt.format(day)}</h3>
        <button class="icon-btn" style="width:38px;height:38px;box-shadow:none;background:var(--primary-soft);color:var(--primary)" data-act="daily-pdf">${ic('printer', 'sm')}</button></div>
      <div class="dstats"><div class="dstat in"><small>الوارد</small><b class="num">${numTxt(r.inQty)}</b><span>قطعة · ${r.inProducts} صنف</span></div>
        <div class="dstat out"><small>الصادر</small><b class="num">${numTxt(r.outQty)}</b><span>قطعة · ${r.outs.length} حركة</span></div>
        <div class="dstat"><small>التحصيل</small><b class="num">${numTxt(r.payTot)}</b><span>${esc(S.settings.currency)} · ${r.pays.length} دفعة</span></div></div>
      ${isFuture ? '' : `<div class="btn-row"><button class="btn in" data-act="voucher" data-kind="receive" data-date="${day}">${ic('plus')} إضافة وارد</button><button class="btn light" data-act="voucher" data-kind="issue" data-date="${day}">${ic('users')} صرف لعميل</button></div>`}</div>
      ${sec('الوارد', r.ins)}${sec('الصادر', r.outs)}${sec('مرتجعات العملاء', r.rets)}${sec('تسويات الجرد', r.adj)}
      ${r.pays.length ? `<div class="day-head"><span>الدفعات المحصّلة</span><span>${num(r.pays.length)}</span></div><div class="list">${r.pays.map((p) => { const c = getCustomer(p.customerId); return `<button class="item" data-act="open-customer" data-id="${p.customerId}"><span class="mv-ic in">${ic('cash')}</span><div class="item-main"><div class="item-title">${c ? esc(c.name) : 'عميل محذوف'}</div><div class="item-sub">دفعة ${esc(p.method || '')} · ${timeFmt.format(p.date)}</div></div><div class="mv-amt in"><span class="num">${numTxt(p.amount)}</span></div></button>`; }).join('')}</div>` : ''}
      ${!r.ins.length && !r.outs.length && !r.rets.length && !r.adj.length && !r.pays.length ? `<div class="empty" style="padding:20px">${ic('calendar')}<h4>لا توجد حركات في هذا اليوم</h4></div>` : ''}`;
  }
  function renderDayPanel() { const p = $('#dayPanel'); if (p) { p.innerHTML = dayPanelHtml(); hydrateImages(p); } }

  /* ================================================================== PDF */
  const pdfDate = new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' });
  const PDF = { W: 595, H: 842, PAD: 30, CAP: 842 - 30 - 40, CONT: 34, ROW: 22, HEAD: 24, SEC: 28, FOOT: 24, GAP: 14 };
  function pdfCss() {
    const ff = (w, sub) => `@font-face{font-family:Tajawal;font-weight:${w};src:url(fonts/tajawal-${sub}-${w}-normal.woff2) format('woff2');unicode-range:${sub === 'arabic' ? 'U+0600-06FF,U+0750-077F,U+0870-08FF,U+200C-200E,U+FB50-FDFF,U+FE70-FEFC' : 'U+0000-00FF,U+2000-206F,U+20AC,U+2212'}}`;
    return [400, 700].map((w) => ff(w, 'arabic') + ff(w, 'latin')).join('') + `
      @page{size:A4;margin:0}*{box-sizing:border-box}html,body{margin:0;padding:0;background:#fff}
      body{font-family:Tajawal,sans-serif;color:#0f172a;-webkit-print-color-adjust:exact;print-color-adjust:exact}
      .page{width:595px;height:842px;padding:30px 30px 0;position:relative;overflow:hidden;page-break-after:always;break-after:page;background:#fff}
      .page:last-child{page-break-after:auto;break-after:auto}
      .hdr{height:64px;display:flex;justify-content:space-between;align-items:center;background:#0f766e;color:#fff;border-radius:10px;padding:0 16px;margin-bottom:10px}
      .hdr b{font-size:17px;display:block;line-height:1.3}.hdr span{font-size:10.5px;opacity:.9}.hdr .doc{text-align:left}.hdr .doc b{font-size:15px}
      .info{display:grid;grid-template-columns:1fr 1fr;column-gap:18px;margin-bottom:12px;border:1px solid #e2e8f0;border-radius:8px;padding:6px 12px}
      .info div{height:22px;line-height:22px;font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.info small{color:#64748b;font-size:10px;margin-left:6px}
      .hdr2{height:24px;border-bottom:2px solid #0f766e;font-size:10.5px;color:#0f766e;font-weight:700;display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}
      .sec{height:28px;line-height:30px;font-size:12.5px;font-weight:700;color:#0f766e}
      table{width:535px;border-collapse:collapse;table-layout:fixed;font-size:10.5px;margin-bottom:14px}
      th{height:24px;background:#f1f5f9;color:#334155;font-weight:700;text-align:right;padding:0 6px;border-bottom:1px solid #cbd5e1;white-space:nowrap;overflow:hidden}
      td{height:22px;padding:0 6px;border-bottom:1px solid #eef2f6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:right}
      tr:nth-child(even) td{background:#fbfcfd}
      tfoot td{font-weight:700;background:#f1f5f9;height:24px;border-top:1.5px solid #94a3b8}
      .c{text-align:center}.n{text-align:center;direction:ltr}
      .empty td{color:#94a3b8;text-align:center}
      .sum{width:270px;margin-right:auto;border:1px solid #e2e8f0;border-radius:8px;overflow:hidden}
      .sum div{display:flex;justify-content:space-between;height:26px;align-items:center;padding:0 12px;font-size:11.5px;border-bottom:1px solid #eef2f6}
      .sum div:last-child{border-bottom:0}.sum .strong{background:#0f766e;color:#fff;font-weight:700;font-size:12.5px}
      
      .note{font-size:10.5px;color:#475569;margin-top:10px;line-height:18px}
      .sign{display:flex;justify-content:space-between;margin-top:22px;font-size:11px;color:#334155}.sign span{border-top:1px dashed #94a3b8;padding-top:4px;width:180px;text-align:center}
      .pfoot{position:absolute;bottom:14px;left:30px;right:30px;font-size:9px;color:#94a3b8;display:flex;justify-content:space-between;border-top:1px solid #eef2f6;padding-top:5px}`;
  }
  function buildPdf(spec) {
    const infoRows = Math.ceil((spec.info || []).length / 2);
    const firstH = 74 + (infoRows ? infoRows * 22 + 26 : 0);
    const pages = []; let cur, y;
    const newPage = (first) => { cur = { first, blocks: [] }; pages.push(cur); y = first ? firstH : PDF.CONT; };
    newPage(true);
    for (const sec of spec.sections || []) {
      const rows = sec.rows || [];
      if (y + PDF.SEC + PDF.HEAD + PDF.ROW * Math.min(2, Math.max(1, rows.length)) > PDF.CAP) newPage(false);
      cur.blocks.push({ t: 'sec', title: sec.title }); y += PDF.SEC;
      let tb = { t: 'table', cols: sec.cols, rows: [] }; cur.blocks.push(tb); y += PDF.HEAD;
      if (!rows.length) { tb.empty = sec.empty || 'لا توجد بيانات'; y += PDF.ROW; }
      for (const r of rows) {
        if (y + PDF.ROW > PDF.CAP) { newPage(false); tb = { t: 'table', cols: sec.cols, rows: [] }; cur.blocks.push(tb); y += PDF.HEAD; }
        tb.rows.push(r); y += PDF.ROW;
      }
      if (sec.foot) {
        if (y + PDF.FOOT > PDF.CAP) { newPage(false); tb = { t: 'table', cols: sec.cols, rows: [] }; cur.blocks.push(tb); y += PDF.HEAD; }
        tb.foot = sec.foot; y += PDF.FOOT;
      }
      y += PDF.GAP;
    }
    if (spec.summary && spec.summary.length) {
      const h = spec.summary.length * 26 + 4; if (y + h > PDF.CAP) newPage(false);
      cur.blocks.push({ t: 'sum', rows: spec.summary }); y += h + 6;
    }
    if (spec.note) { if (y + 40 > PDF.CAP) newPage(false); cur.blocks.push({ t: 'note', text: spec.note }); y += 40; }
    if (spec.sign) { if (y + 50 > PDF.CAP) newPage(false); cur.blocks.push({ t: 'sign', sign: spec.sign }); y += 50; }
    const store = esc(S.settings.storeName); const created = pdfDate.format(Date.now());
    const colgroup = (cols) => { const fixed = cols.reduce((a, c) => a + (c.w || 0), 0); return '<colgroup>' + cols.map((c) => `<col style="width:${c.w || Math.max(60, 535 - fixed)}px">`).join('') + '</colgroup>'; };
    const cell = (v, c, tag) => `<${tag} class="${c.a === 'n' ? 'n' : c.a === 'c' ? 'c' : ''}">${esc(v == null ? '' : v)}</${tag}>`;
    const html = pages.map((pg, i) => `<div class="page">${pg.first
      ? `<div class="hdr"><div><b>${store}</b><span>${esc(spec.subtitle || 'نظام إدارة المخزون')}</span></div><div class="doc"><b>${esc(spec.title)}</b><span>${created}</span></div></div>
         ${infoRows ? `<div class="info">${spec.info.map(([k, v]) => `<div><small>${esc(k)}:</small>${esc(v)}</div>`).join('')}</div>` : ''}`
      : `<div class="hdr2"><span>${store} — ${esc(spec.title)}</span><span>${esc((spec.info && spec.info[0] && spec.info[0][1]) || '')}</span></div>`}
      ${pg.blocks.map((b) => b.t === 'sec' ? `<div class="sec">${esc(b.title)}</div>`
        : b.t === 'table' ? `<table>${colgroup(b.cols)}<thead><tr>${b.cols.map((c) => `<th class="${c.a ? 'c' : ''}">${esc(c.t)}</th>`).join('')}</tr></thead>
            <tbody>${b.empty ? `<tr class="empty"><td colspan="${b.cols.length}">${esc(b.empty)}</td></tr>` : b.rows.map((r) => `<tr>${r.map((v, j) => cell(v, b.cols[j], 'td')).join('')}</tr>`).join('')}</tbody>
            ${b.foot ? `<tfoot><tr>${b.foot.map((v, j) => cell(v, b.cols[j], 'td')).join('')}</tr></tfoot>` : ''}</table>`
        : b.t === 'sum' ? `<div class="sum">${b.rows.map(([k, v, s]) => `<div class="${s ? 'strong' : ''}"><span>${esc(k)}</span><span class="v">${esc(v)}</span></div>`).join('')}</div>`
        : b.t === 'note' ? `<div class="note">${esc(b.text)}</div>`
        : `<div class="sign">${b.sign.map((x) => `<span>${esc(x)}</span>`).join('')}</div>`).join('')}
      <div class="pfoot"><span>${store} · ${created}</span><span>صفحة ${i + 1} من ${pages.length}</span></div></div>`).join('');
    const base = location.href.replace(/[^/]*$/, '');
    const doc = `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><base href="${base}"><meta name="viewport" content="width=595, initial-scale=1"><title>${esc(spec.title)}</title><style>${pdfCss()}</style></head>
      <body>${html}<script>(document.fonts?document.fonts.ready:Promise.resolve()).then(function(){setTimeout(function(){window.AndroidPdf&&AndroidPdf.ready()},250)});<\/script></body></html>`;
    return { html: doc, pages: pages.length };
  }
  function specToText(spec) {
    const out = [`🧾 ${spec.title} — ${S.settings.storeName}`];
    (spec.info || []).forEach(([k, v]) => out.push(`${k}: ${v}`));
    for (const s of spec.sections || []) {
      out.push('', `▪️ ${s.title}`);
      if (!(s.rows || []).length) out.push('—');
      (s.rows || []).forEach((r) => out.push(r.filter((v, j) => v !== '' && s.cols[j].txt !== false).join(' | ')));
    }
    if (spec.summary) { out.push(''); spec.summary.forEach(([k, v]) => out.push(`${k}: ${v}`)); }
    if (spec.note) out.push('', spec.note);
    return out.join('\n');
  }
  function outputPdf(spec, action) {
    const { html, pages } = buildPdf(spec);
    if (Native && Native.makePdf) {
      const b = document.createElement('div'); b.id = 'busy'; b.className = 'busy'; b.innerHTML = `<div>${ic('pdf', 'lg')}<span>جارٍ تجهيز الملف…</span></div>`;
      document.body.appendChild(b); setTimeout(() => b.remove(), 9000);
      Native.makePdf(html, spec.fileName.replace(/[\\/:*?"<>|]/g, '-'), pages, action);
      return;
    }
    const b = document.createElement('div'); b.id = 'busy'; b.className = 'busy'; b.innerHTML = `<div>${ic('pdf', 'lg')}<span>جارٍ تجهيز الملف…</span></div>`;
    document.body.appendChild(b);
    webPdf(html, pages).then((blob) => { b.remove(); offerFile(new File([blob], spec.fileName.replace(/[\\/:*?"<>|]/g, '-'), { type: 'application/pdf' }), spec.title); })
      .catch((e) => { b.remove(); toast('تعذر إنشاء PDF: ' + (e && e.message || e)); });
  }
  function loadScript(src) {
    return new Promise((res, rej) => { if (document.querySelector(`script[src="${src}"]`) && window.html2canvas) return res(); const sc = document.createElement('script'); sc.src = src; sc.onload = res; sc.onerror = () => rej(new Error('script')); document.head.appendChild(sc); });
  }
  async function webPdf(html, pages) {
    await loadScript('lib/html2canvas.min.js');
    const f = document.createElement('iframe');
    f.style.cssText = `position:fixed;left:-10000px;top:0;width:595px;height:${842 * pages}px;border:0;background:#fff`;
    document.body.appendChild(f);
    try {
      await new Promise((r) => { f.onload = r; f.srcdoc = html; });
      const d = f.contentDocument;
      if (d.fonts && d.fonts.ready) await d.fonts.ready;
      await new Promise((r) => setTimeout(r, 200));
      const imgs = [];
      for (const pg of d.querySelectorAll('.page')) {
        const c = await window.html2canvas(pg, { scale: 2, backgroundColor: '#ffffff', logging: false, width: 595, height: 842, windowWidth: 595 });
        const blob = await new Promise((r) => c.toBlob(r, 'image/jpeg', 0.9));
        imgs.push({ data: new Uint8Array(await blob.arrayBuffer()), w: c.width, h: c.height });
      }
      return pdfFromJpegs(imgs);
    } finally { f.remove(); }
  }
  /* minimal PDF writer: one full-page JPEG per A4 page */
  function pdfFromJpegs(imgs) {
    const parts = []; const offs = []; let len = 0;
    const put = (x) => { const b = typeof x === 'string' ? Uint8Array.from(x, (ch) => ch.charCodeAt(0) & 255) : x; parts.push(b); len += b.length; };
    const n = imgs.length; const total = 3 + n * 3;
    put('%PDF-1.4\n'); put(new Uint8Array([37, 226, 227, 207, 211, 10]));
    const obj = (id, body) => { offs[id] = len; put(`${id} 0 obj\n`); body(); put('\nendobj\n'); };
    obj(1, () => put('<< /Type /Catalog /Pages 2 0 R >>'));
    obj(2, () => put(`<< /Type /Pages /Count ${n} /Kids [${imgs.map((_, i) => `${3 + i * 3} 0 R`).join(' ')}] >>`));
    imgs.forEach((im, i) => {
      const pid = 3 + i * 3, cid = pid + 1, iid = pid + 2;
      obj(pid, () => put(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im0 ${iid} 0 R >> >> /Contents ${cid} 0 R >>`));
      const cs = 'q 595 0 0 842 0 0 cm /Im0 Do Q';
      obj(cid, () => put(`<< /Length ${cs.length} >>\nstream\n${cs}\nendstream`));
      obj(iid, () => { put(`<< /Type /XObject /Subtype /Image /Width ${im.w} /Height ${im.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${im.data.length} >>\nstream\n`); put(im.data); put('\nendstream'); });
    });
    const xref = len;
    put(`xref\n0 ${total}\n0000000000 65535 f \n`);
    for (let i = 1; i < total; i++) put(String(offs[i]).padStart(10, '0') + ' 00000 n \n');
    put(`trailer\n<< /Size ${total} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`);
    return new Blob(parts, { type: 'application/pdf' });
  }
  /* hand a generated file to the user: share sheet on phones (WhatsApp, Files, Print…), download elsewhere */
  function offerFile(file, title) {
    const canShare = navigator.canShare && navigator.share && (() => { try { return navigator.canShare({ files: [file] }); } catch (e) { return false; } })();
    const url = URL.createObjectURL(file);
    if (!canShare && !IS_IOS) {
      const a = document.createElement('a'); a.href = url; a.download = file.name; document.body.appendChild(a); a.click();
      setTimeout(() => { URL.revokeObjectURL(url); a.remove(); }, 1000); toast('تم تنزيل الملف'); return;
    }
    const isPdf = file.type === 'application/pdf';
    const entry = openSheet({ title: 'الملف جاهز',
      body: `<div class="picker selected" style="margin-bottom:14px"><span class="thumb sm" style="background:${isPdf ? '#dc2626' : '#0f766e'}">${ic(isPdf ? 'pdf' : 'file', 'sm')}</span>
          <div class="item-main"><div class="item-title" style="white-space:normal">${esc(file.name)}</div><div class="item-sub">${numTxt(file.size / 1024)} KB</div></div></div>
        <div class="pdf-actions">${canShare ? `<button class="btn block" data-f="share">${ic('share')} مشاركة / حفظ في الملفات / طباعة</button>` : ''}
          <a class="btn light block" href="${url}" target="_blank" rel="noopener" ${canShare ? '' : `download="${esc(file.name)}"`}>${ic('eye')} فتح الملف</a></div>
        <p class="muted center" style="font-size:12.5px;margin-top:12px">من قائمة المشاركة اختر واتساب للإرسال، أو «حفظ في الملفات»، أو «طباعة».</p>`,
      onClose: () => setTimeout(() => URL.revokeObjectURL(url), 60000) });
    const sb = $('[data-f=share]', entry.el);
    if (sb) sb.onclick = () => { navigator.share({ files: [file], title: title || file.name }).then(() => closeEntry(entry)).catch((e) => { if (e && e.name !== 'AbortError') toast('تعذرت المشاركة'); }); };
  }
  function previewPdf(spec) {
    const { html, pages } = buildPdf(spec);
    const w = Math.min(window.innerWidth - 48, 560); const s = w / 595;
    openSheet({ title: 'معاينة', full: true,
      body: `<div class="pdf-prev"><div style="width:${w}px;height:${Math.ceil(842 * pages * s)}px;margin:0 auto;overflow:hidden;direction:ltr">
        <iframe srcdoc="${esc(html)}" style="width:595px;height:${842 * pages}px;border:0;transform:scale(${s});transform-origin:0 0;background:#fff" scrolling="no"></iframe></div></div>` });
  }
  function pdfSheet(o) {
    let prices = o.prices !== false;
    const entry = openSheet({ title: o.title, body: `${o.extra || ''}
      ${o.priceToggle === false ? '' : `<div class="card" style="padding:4px 14px"><label class="switch"><div><b>إظهار الأسعار والمبالغ</b><small>أطفئه لإرسال قائمة الأصناف والكميات فقط</small></div><span class="toggle"><input type="checkbox" id="pp_pr" ${prices ? 'checked' : ''}><span></span></span></label></div>`}
      <div class="pdf-actions">
        <button class="btn block" data-a="share">${ic('share')} مشاركة PDF (واتساب...)</button>
        <div class="btn-row"><button class="btn light" data-a="print">${ic('printer')} طباعة</button><button class="btn light" data-a="save">${ic('download')} حفظ PDF</button></div>
        <div class="btn-row"><button class="btn ghost" data-a="preview">${ic('eye')} معاينة</button><button class="btn ghost" data-a="text">${ic('chat')} إرسال كنص</button></div></div>` });
    entry.el.addEventListener('click', (e) => {
      const b = e.target.closest('[data-a]'); if (!b) return;
      if ($('#pp_pr', entry.el)) prices = $('#pp_pr', entry.el).checked;
      const opts = Object.assign({ prices }, o.read ? o.read(entry.el) : {});
      const spec = o.build(opts);
      const a = b.dataset.a;
      if (a === 'preview') previewPdf(spec);
      else if (a === 'text') shareText(spec.title, specToText(spec));
      else outputPdf(spec, a);
    });
    if (o.wire) o.wire(entry.el);
    return entry;
  }
  const D = (t) => pdfDate.format(t);
  const N = (v) => numTxt(v);
  const cur = () => S.settings.currency;
  function voucherSpec(docId, o) {
    const ms = docMovements(docId); const m0 = ms[0]; const c = getCustomer(m0.customerId); const sup = getSup(m0.supplierId);
    const kind = m0.customerId ? (m0.type === 'out' ? 'issue' : 'return') : 'receive';
    const P = o.prices;
    const cols = [{ t: '#', w: 28, a: 'n' }, { t: 'الصنف' }, { t: 'الوحدة', w: 60, a: 'c' }, { t: 'الكمية', w: 56, a: 'n' }].concat(P ? [{ t: 'السعر', w: 70, a: 'n' }, { t: 'الإجمالي', w: 80, a: 'n' }] : []);
    let tq = 0, tv = 0;
    const rows = ms.map((m, i) => { const p = getProduct(m.productId); tq += m.qty; const v = m.priced === false ? 0 : m.qty * m.price; tv += v;
      return [i + 1, p ? p.name : m.productName, m.unit || '', N(m.qty)].concat(P ? [m.priced === false ? '—' : N(m.price), m.priced === false ? '—' : N(v)] : []); });
    const info = [['رقم السند', '#' + m0.docNo], ['التاريخ', D(m0.date)]];
    if (c) info.push(['العميل', c.name], ['المحل', c.shop || '—']); else if (sup) info.push(['المورد', sup.name]);
    if (m0.ref) info.push(['المرجع', m0.ref]);
    const summary = [];
    if (P) { summary.push(['إجمالي السند', `${N(tv)} ${cur()}`, !c]); if (c) summary.push(['الرصيد المستحق على العميل', `${N(custStats(c.id).balance)} ${cur()}`, true]); }
    else summary.push(['إجمالي الكميات', N(tq)]);
    return { title: KIND[kind].pdf, fileName: `${KIND[kind].pdf}-${m0.docNo}${c ? '-' + c.name : ''}.pdf`, info,
      sections: [{ title: `الأصناف (${ms.length})`, cols, rows, foot: ['', 'الإجمالي', '', N(tq)].concat(P ? ['', N(tv)] : []) }],
      summary, note: m0.note || '', sign: kind === 'receive' ? null : ['توقيع المستلم', 'توقيع المسلِّم'] };
  }
  function voucherPdf(docId) {
    const ms = docMovements(docId); if (!ms.length) return;
    pdfSheet({ title: `سند رقم ${ms[0].docNo}`, prices: ms.some((m) => m.priced !== false), build: (o) => voucherSpec(docId, o) });
  }
  function statementSpec(cid, o) {
    const c = getCustomer(cid); const P = o.prices; const from = o.from || 0; const to = o.to || Infinity;
    const st = custStats(cid, from, to); const open = from ? custStats(cid, 0, from - 1).balance : 0; const all = custStats(cid, 0, to);
    const info = [['العميل', c.name], ['المحل', c.shop || '—'], ['الجوال', c.phone || '—'], ['الفترة', from ? `${D(from)} - ${D(to === Infinity ? Date.now() : to)}` : 'كل الفترات']];
    const sections = []; const summary = [];
    if (o.mode === 'items') {
      const cols = [{ t: '#', w: 28, a: 'n' }, { t: 'الصنف' }, { t: 'الوحدة', w: 60, a: 'c' }, { t: 'الكمية', w: 60, a: 'n' }].concat(P ? [{ t: 'متوسط السعر', w: 76, a: 'n' }, { t: 'القيمة', w: 82, a: 'n' }] : []).concat([{ t: 'آخر صرف', w: 70, a: 'n' }]);
      let tq = 0, tv = 0;
      const items = all.itemList.filter((it) => it.qty > 0);
      const rows = items.map((it, i) => { tq += it.qty; tv += it.val; return [i + 1, it.name, it.unit || '', N(it.qty)].concat(P ? [it.pricedQty > 0 ? N(it.val / it.pricedQty) : '—', it.val ? N(it.val) : '—'] : []).concat([D(it.last)]); });
      sections.push({ title: 'الأصناف الموجودة لدى العميل', cols, rows, empty: 'لا توجد أصناف', foot: ['', 'الإجمالي', '', N(tq)].concat(P ? ['', N(tv)] : []).concat(['']) });
      if (P) summary.push(['قيمة الأصناف', `${N(tv)} ${cur()}`], ['إجمالي المدفوع', `${N(all.paid)} ${cur()}`], ['الرصيد المستحق', `${N(all.balance)} ${cur()}`, true]);
      else summary.push(['إجمالي القطع', N(tq)], ['عدد الأصناف', N(items.length)]);
    } else {
      const ms = S.movements.filter((m) => m.customerId === cid && m.date >= from && m.date <= to).sort((a, b) => a.date - b.date);
      const cols = [{ t: 'التاريخ', w: 64, a: 'n' }, { t: 'السند', w: 40, a: 'n' }, { t: 'الصنف' }, { t: 'الكمية', w: 50, a: 'n' }].concat(P ? [{ t: 'السعر', w: 62, a: 'n' }, { t: 'الإجمالي', w: 76, a: 'n' }] : []);
      let tq = 0, tv = 0;
      const rows = ms.map((m) => { const p = getProduct(m.productId); const sgn = m.type === 'in' ? -1 : 1; const v = m.priced === false ? 0 : m.qty * m.price; tq += sgn * m.qty; tv += sgn * v;
        return [D(m.date), m.docNo ? '#' + m.docNo : '', (m.type === 'in' ? 'مرتجع: ' : '') + (p ? p.name : m.productName), N(sgn * m.qty)].concat(P ? [m.priced === false ? 'بدون سعر' : N(m.price), m.priced === false ? '—' : N(sgn * v)] : []); });
      sections.push({ title: 'البضاعة المسحوبة والمرتجعات', cols, rows, empty: 'لا توجد حركات في هذه الفترة', foot: ['', '', 'الإجمالي', N(tq)].concat(P ? ['', N(tv)] : []) });
      if (P) {
        const pays = S.payments.filter((p) => p.customerId === cid && p.date >= from && p.date <= to).sort((a, b) => a.date - b.date);
        sections.push({ title: 'الدفعات', cols: [{ t: 'التاريخ', w: 80, a: 'n' }, { t: 'طريقة الدفع', w: 90 }, { t: 'ملاحظة' }, { t: 'المبلغ', w: 90, a: 'n' }],
          rows: pays.map((p) => [D(p.date), p.method || '', p.note || '', N(p.amount)]), empty: 'لا توجد دفعات', foot: ['', '', 'إجمالي المدفوع', N(st.paid)] });
        if (from) summary.push(['رصيد سابق', `${N(open)} ${cur()}`]);
        summary.push(['إجمالي البضاعة', `${N(st.taken)} ${cur()}`], ['المرتجعات', `${N(st.returned)} ${cur()}`], ['المدفوع', `${N(st.paid)} ${cur()}`], ['الرصيد المستحق', `${N(open + st.balance)} ${cur()}`, true]);
      } else summary.push(['صافي القطع', N(tq)]);
    }
    const unpriced = all.unpriced;
    return { title: o.mode === 'items' ? 'بيان الأصناف لدى العميل' : 'كشف حساب عميل', fileName: `${o.mode === 'items' ? 'بيان أصناف' : 'كشف حساب'} - ${c.name}.pdf`, info, sections, summary,
      note: P && unpriced ? `ملاحظة: يوجد ${unpriced} صنف مسجّل بدون سعر ولم يُحتسب في المبالغ.` : '' };
  }
  function statementSheet(cid) {
    const c = getCustomer(cid); if (!c) return;
    let mode = 'detail', period = 'all';
    const PER = [['all', 'الكل'], ['month', 'هذا الشهر'], ['30', '30 يوم'], ['custom', 'مخصص']];
    pdfSheet({ title: `كشف ${c.name}`,
      extra: `<div class="field"><label>نوع الكشف</label><div class="seg" id="st_m"><button class="active" data-v="detail">كشف حساب تفصيلي</button><button data-v="items">الأصناف الموجودة عنده</button></div></div>
        <div class="field" id="st_pf"><label>الفترة</label><div class="chips" style="margin:0;padding:0 0 4px">${PER.map(([k, l]) => `<button class="chip ${k === period ? 'active' : ''}" data-p="${k}">${l}</button>`).join('')}</div>
          <div class="grid2" id="st_cus" style="display:none;margin-top:8px"><input type="date" id="st_from" class="input"><input type="date" id="st_to" class="input"></div></div>`,
      wire: (el) => {
        $('#st_m', el).onclick = (e) => { const b = e.target.closest('button'); if (!b) return; mode = b.dataset.v; $$('#st_m button', el).forEach((x) => x.classList.toggle('active', x === b)); $('#st_pf', el).style.display = mode === 'items' ? 'none' : ''; };
        $('#st_pf', el).onclick = (e) => { const b = e.target.closest('[data-p]'); if (!b) return; period = b.dataset.p; $$('#st_pf .chip', el).forEach((x) => x.classList.toggle('active', x === b)); $('#st_cus', el).style.display = period === 'custom' ? 'grid' : 'none'; };
        $('#st_to', el).value = new Date().toISOString().slice(0, 10);
      },
      read: (el) => {
        let from = 0, to = null;
        if (mode === 'detail') {
          if (period === 'month' || period === '30') from = periodStart(period);
          if (period === 'custom') { const f = $('#st_from', el).value, t = $('#st_to', el).value; if (f) from = new Date(f + 'T00:00').getTime(); if (t) to = new Date(t + 'T23:59:59').getTime(); }
        }
        return { mode, from, to };
      },
      build: (o) => statementSpec(cid, o) });
  }
  function dailySpec(day, o) {
    const r = dayData(day); const P = o.prices;
    const name = (m) => { const p = getProduct(m.productId); return p ? p.name : m.productName; };
    const inCols = [{ t: '#', w: 26, a: 'n' }, { t: 'الصنف' }, { t: 'الكمية', w: 54, a: 'n' }, { t: 'الوحدة', w: 54, a: 'c' }].concat(P ? [{ t: 'التكلفة', w: 62, a: 'n' }, { t: 'الإجمالي', w: 72, a: 'n' }] : []).concat([{ t: 'المورد/المرجع', w: 96 }]);
    const outCols = [{ t: '#', w: 26, a: 'n' }, { t: 'الصنف' }, { t: 'الكمية', w: 54, a: 'n' }, { t: 'العميل/المرجع', w: 110 }].concat(P ? [{ t: 'السعر', w: 60, a: 'n' }, { t: 'الإجمالي', w: 70, a: 'n' }] : []);
    const who = (m) => { const c = getCustomer(m.customerId); const s = getSup(m.supplierId); return [c ? c.name : s ? s.name : '', m.ref].filter(Boolean).join(' · '); };
    const sections = [
      { title: `الوارد (${r.ins.length})`, cols: inCols, empty: 'لا يوجد وارد', rows: r.ins.map((m, i) => [i + 1, name(m), N(m.qty), m.unit || ''].concat(P ? [N(m.price), N(m.qty * m.price)] : []).concat([who(m)])),
        foot: ['', 'الإجمالي', N(r.inQty), ''].concat(P ? ['', N(r.inVal)] : []).concat(['']) },
      { title: `الصادر (${r.outs.length})`, cols: outCols, empty: 'لا يوجد صادر', rows: r.outs.map((m, i) => [i + 1, name(m), N(m.qty), who(m)].concat(P ? [m.priced === false ? '—' : N(m.price), m.priced === false ? '—' : N(m.qty * m.price)] : [])),
        foot: ['', 'الإجمالي', N(r.outQty), ''].concat(P ? ['', N(r.outVal)] : []) }
    ];
    if (r.rets.length) sections.push({ title: `مرتجعات العملاء (${r.rets.length})`, cols: outCols, rows: r.rets.map((m, i) => [i + 1, name(m), N(m.qty), who(m)].concat(P ? [N(m.price), N(m.qty * m.price)] : [])) });
    if (r.adj.length) sections.push({ title: 'تسويات الجرد', cols: [{ t: '#', w: 26, a: 'n' }, { t: 'الصنف' }, { t: 'قبل', w: 60, a: 'n' }, { t: 'بعد', w: 60, a: 'n' }, { t: 'الفرق', w: 60, a: 'n' }, { t: 'ملاحظة', w: 110 }],
      rows: r.adj.map((m, i) => [i + 1, name(m), N(m.before), N(m.after), N(m.delta), m.note || '']) });
    if (P && r.pays.length) sections.push({ title: 'الدفعات المحصّلة', cols: [{ t: '#', w: 26, a: 'n' }, { t: 'العميل' }, { t: 'الطريقة', w: 80 }, { t: 'المبلغ', w: 90, a: 'n' }],
      rows: r.pays.map((p, i) => [i + 1, (getCustomer(p.customerId) || { name: '—' }).name, p.method || '', N(p.amount)]), foot: ['', 'الإجمالي', '', N(r.payTot)] });
    const info = [['التاريخ', dayFmt.format(day)], ['عدد الحركات', N(r.ins.length + r.outs.length + r.rets.length + r.adj.length)], ['القطع الواردة', `${N(r.inQty)} قطعة (${r.inProducts} صنف)`], ['القطع الصادرة', `${N(r.outQty)} قطعة`]];
    if (P) info.push(['قيمة الوارد', `${N(r.inVal)} ${cur()}`], ['قيمة الصادر', `${N(r.outVal)} ${cur()}`], ['التحصيل', `${N(r.payTot)} ${cur()}`]);
    return { title: 'يومية المخزون', fileName: `يومية-${new Date(day).toISOString().slice(0, 10)}.pdf`, info, sections };
  }

  const VIEWS = { home: viewHome, products: viewProducts, daily: viewDaily, customers: viewCustomers, reports: viewReports, more: viewMore };

  /* ----------------------------------------------------------------- boot */
  async function boot() {
    $$('[data-ic]').forEach((i) => { i.outerHTML = ic(i.dataset.ic); });
    $('#view').innerHTML = '<div class="splash">جارٍ التحميل…</div>';
    await DB.open();
    try {
      for (const k of KEYS) { const v = await DB.get(k); if (v != null) S[k] = k === 'settings' ? Object.assign({}, DEFAULT_SETTINGS, v) : v; }
    } catch (e) { toast('تعذر تحميل البيانات'); }
    try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) { /* ignore */ }
    applyTheme();
    render();
    lockScreen();
    if (!Native && 'serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    }
  }
  boot();
})();
