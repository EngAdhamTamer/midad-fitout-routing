/* مَدَد demo: a fit-out supply routing prototype.
   Everything here is fictional: suppliers, customers, prices and agreements.
   No build step, no dependencies. Open index.html and it runs. */

// ---------------------------------------------------------------- data

const CATEGORIES = [
    { id: 'tiles', name: 'سيراميك وبورسلين' },
    { id: 'paint', name: 'دهانات' },
    { id: 'sanitary', name: 'أدوات صحية' },
    { id: 'doors', name: 'أبواب وشبابيك' },
    { id: 'marble', name: 'رخام وجرانيت' },
    { id: 'gypsum', name: 'جبس وأسقف معلقة' },
    { id: 'lighting', name: 'كهرباء وإضاءة' },
];

const ZONES = [
    { id: 'nasr', name: 'مدينة نصر' },
    { id: 'maadi', name: 'المعادي' },
    { id: 'heliopolis', name: 'مصر الجديدة' },
    { id: 'zayed', name: 'الشيخ زايد' },
    { id: 'tagamoa', name: 'التجمع الخامس' },
    { id: 'mohandessin', name: 'المهندسين' },
];

// price is the fixed customer price per unit. It never changes with the supplier.
const PRODUCTS = [
    { id: 't1', name: 'سيراميك أرضيات 60×60', category: 'tiles', price: 285, unit: 'م²', photo: 'cat-tiles' },
    { id: 't2', name: 'بورسلين حائط 30×90', category: 'tiles', price: 340, unit: 'م²', photo: 'cat-tiles' },
    { id: 't3', name: 'سيراميك حمام 25×40', category: 'tiles', price: 240, unit: 'م²', photo: 'cat-tiles' },
    { id: 'p1', name: 'دهان بلاستيك مطفي 20 لتر', category: 'paint', price: 1150, unit: 'بستلة', photo: 'cat-paint' },
    { id: 'p2', name: 'دهان خارجي مقاوم 15 لتر', category: 'paint', price: 1480, unit: 'بستلة', photo: 'cat-paint' },
    { id: 'p3', name: 'أساس مقاوم للرطوبة 10 لتر', category: 'paint', price: 690, unit: 'بستلة', photo: 'cat-paint' },
    { id: 's1', name: 'خلاط دش كروم', category: 'sanitary', price: 2350, unit: 'قطعة', photo: 'cat-sanitary' },
    { id: 's2', name: 'حوض حمام معلق 60 سم', category: 'sanitary', price: 3100, unit: 'قطعة', photo: 'cat-sanitary' },
    { id: 'd1', name: 'باب داخلي MDF 90 سم', category: 'doors', price: 4200, unit: 'قطعة', photo: 'cat-doors' },
    { id: 'd2', name: 'شباك ألومنيوم 120×140', category: 'doors', price: 5600, unit: 'قطعة', photo: 'cat-doors' },
    { id: 'm1', name: 'رخام كرارة أرضيات', category: 'marble', price: 780, unit: 'م²', photo: 'cat-marble' },
    { id: 'm2', name: 'جرانيت مطبخ 3 سم', category: 'marble', price: 1250, unit: 'م²', photo: 'cat-marble' },
    { id: 'g1', name: 'جبس بورد سقف', category: 'gypsum', price: 210, unit: 'م²', photo: 'cat-gypsum' },
    { id: 'g2', name: 'كرنيش جبس 10 سم', category: 'gypsum', price: 95, unit: 'م', photo: 'cat-gypsum' },
    { id: 'l1', name: 'سبوت LED 7 وات', category: 'lighting', price: 180, unit: 'قطعة', photo: 'cat-lighting' },
    { id: 'l2', name: 'كابل كهرباء 3×2.5', category: 'lighting', price: 1320, unit: 'لفة', photo: 'cat-lighting' },
];

// Each supplier has its own agreement with the engineer. `commission` is the
// amount that supplier pays per unit of each category, agreed separately and
// independent of the others. It is not a percentage of the customer price.
// `leadDays` is its delivery time and `zones` the areas it covers.
const SUPPLIERS = [
    {
        id: 'rowad', name: 'الرواد للتوريدات', warehouse: 'heliopolis',
        phone: '201000000141', display: '+20 100 000 0141',
        zones: ['nasr', 'heliopolis', 'tagamoa'], leadDays: 2,
        commission: { tiles: 22, paint: 95, sanitary: 180, doors: 300, marble: 45, gypsum: 16, lighting: 14 },
        stock: { t1: 420, t2: 150, t3: 200, p1: 40, p2: 18, p3: 0, s1: 18, s2: 9, d1: 6, d2: 4, m1: 0, m2: 0, g1: 320, g2: 400, l1: 0, l2: 30 },
    },
    {
        id: 'nile', name: 'النيل لمواد البناء', warehouse: 'maadi',
        phone: '201000000142', display: '+20 101 000 0142',
        zones: ['maadi', 'nasr', 'mohandessin'], leadDays: 3,
        commission: { tiles: 16, paint: 130, sanitary: 140, doors: 340, marble: 58, gypsum: 12, lighting: 16 },
        stock: { t1: 260, t2: 0, t3: 140, p1: 25, p2: 12, p3: 20, s1: 0, s2: 6, d1: 9, d2: 0, m1: 80, m2: 45, g1: 0, g2: 150, l1: 120, l2: 18 },
    },
    {
        id: 'safa', name: 'الصفا للدهانات والأدوات', warehouse: 'nasr',
        phone: '201000000143', display: '+20 102 000 0143',
        zones: ['nasr', 'zayed', 'tagamoa', 'mohandessin'], leadDays: 1,
        commission: { tiles: 12, paint: 150, sanitary: 160, doors: 220, marble: 40, gypsum: 14, lighting: 18 },
        stock: { t1: 0, t2: 90, t3: 60, p1: 80, p2: 30, p3: 45, s1: 22, s2: 0, d1: 0, d2: 0, m1: 0, m2: 0, g1: 90, g2: 120, l1: 200, l2: 24 },
    },
    {
        id: 'motaheda', name: 'المتحدة للتشطيبات', warehouse: 'tagamoa',
        phone: '201000000144', display: '+20 106 000 0144',
        zones: ['maadi', 'zayed', 'tagamoa', 'mohandessin'], leadDays: 4,
        commission: { tiles: 24, paint: 85, sanitary: 200, doors: 380, marble: 52, gypsum: 15, lighting: 11 },
        stock: { t1: 600, t2: 220, t3: 0, p1: 0, p2: 22, p3: 10, s1: 30, s2: 14, d1: 12, d2: 8, m1: 120, m2: 60, g1: 0, g2: 0, l1: 0, l2: 40 },
    },
    {
        id: 'ahram', name: 'الأهرام للرخام والجرانيت', warehouse: 'maadi',
        phone: '201000000145', display: '+20 109 000 0145',
        zones: ['maadi', 'nasr', 'zayed'], leadDays: 2,
        commission: { tiles: 18, paint: 60, sanitary: 110, doors: 200, marble: 75, gypsum: 10, lighting: 9 },
        stock: { t1: 180, t2: 0, t3: 90, p1: 0, p2: 0, p3: 0, s1: 0, s2: 0, d1: 0, d2: 0, m1: 240, m2: 150, g1: 0, g2: 0, l1: 0, l2: 0 },
    },
    {
        id: 'sharq', name: 'الشرق للأبواب والجبس', warehouse: 'nasr',
        phone: '201000000146', display: '+20 111 000 0146',
        zones: ['heliopolis', 'tagamoa', 'nasr', 'mohandessin'], leadDays: 2,
        commission: { tiles: 10, paint: 70, sanitary: 100, doors: 400, gypsum: 20, marble: 30, lighting: 10 },
        stock: { t1: 0, t2: 40, t3: 0, p1: 15, p2: 0, p3: 6, s1: 0, s2: 0, d1: 15, d2: 10, m1: 0, m2: 0, g1: 380, g2: 500, l1: 60, l2: 0 },
    },
];

const SPEEDS = [
    { id: 'normal', name: 'عادي، خلال 4 أيام', maxLeadDays: 4 },
    { id: 'fast', name: 'سريع، خلال يومين', maxLeadDays: 2 },
];

const STATUS_STEPS = [
    { id: 'supplier_pending', name: 'قيد التجهيز عند المورد' },
    { id: 'ready', name: 'جاهز لاستلام الدليفري' },
    { id: 'collected', name: 'الدليفري استلمه' },
    { id: 'delivered', name: 'اتسلّم للعميل' },
];

// ---------------------------------------------------------------- demo accounts

// Demo authentication only. Customers and the admin live in this browser's
// localStorage in plain text, so the demo runs with no server and no database.
// It is not real security, and every auth screen in the UI says so.
const DB_KEY = 'midad.demo.v3';
const ADMIN_LOGIN = { user: 'admin', password: 'midad2026', name: 'إدارة مَدَد' };

const DEMO_CUSTOMERS = [
    { id: 'c1', name: 'سارة عبد الرحمن', phone: '01001234567', password: 'demo1234', since: '2026-09' },
    { id: 'c2', name: 'محمود السيد', phone: '01112223344', password: 'demo1234', since: '2026-10' },
    { id: 'c3', name: 'نور حسن', phone: '01223334455', password: 'demo1234', since: '2026-11' },
];

// Every order carries the same three-stage plan: a deposit when it is placed,
// a payment when the materials are supplied, and the balance on installation.
const STAGE_PLAN = [
    { id: 'deposit', name: 'عربون عند الطلب', when: 'مع تأكيد الطلب', share: 0.3, afterDays: 0 },
    { id: 'supply', name: 'دفعة عند التوريد', when: 'عند استلام مواد البناء', share: 0.4, afterDays: 5 },
    { id: 'install', name: 'المتبقي عند التركيب', when: 'بعد التركيب والتسليم', share: 0.3, afterDays: 14 },
];

const NO_UNIT = 'بدون وحدة';

const STAGE_STATE = {
    due: { name: 'مستحق', cls: 'due' },
    paid: { name: 'مدفوع', cls: 'paid' },
    late: { name: 'متأخر', cls: 'late' },
};

// Fictional contact numbers for the demo. Every one of them is made up.
const CONTACTS = {
    company: { name: 'مَدَد للتوريدات', role: 'رقم الشركة', phone: '201000000140', display: '+20 100 000 0140' },
    engineer: { name: 'م. طارق منصور', role: 'المهندس المسؤول', phone: '201220000148', display: '+20 122 000 0148' },
    courier: { name: 'كريم فؤاد', role: 'مندوب شركة الشحن', phone: '201000000147', display: '+20 100 000 0147' },
};

const isoDaysAgo = (n) => {
    const d = new Date();
    d.setHours(10, 0, 0, 0);
    d.setDate(d.getDate() - n);
    return d.toISOString();
};

const orderTotal = (lines) => lines.reduce((sum, l) => sum + PRODUCT[l.productId].price * l.qty, 0);

function buildStages(total, placedISO, states) {
    let used = 0;
    return STAGE_PLAN.map((plan, i) => {
        const amount = i === STAGE_PLAN.length - 1 ? total - used : Math.round(total * plan.share);
        used += amount;
        const due = new Date(placedISO);
        due.setDate(due.getDate() + plan.afterDays);
        return { id: plan.id, amount, due: due.toISOString(), status: states[i] || 'due' };
    });
}

// Seeded so a visitor lands on a populated dashboard: three customers, four
// orders, two units for one customer, and one stage already late.
const SEED_ORDERS = [
    {
        code: 'T-1041', ownerId: 'c1', unit: 'شقة ٣ - الدور الثاني',
        zoneId: 'maadi', speedId: 'normal', placedISO: isoDaysAgo(9),
        lines: [{ productId: 'm1', qty: 45 }, { productId: 'p1', qty: 6 }, { productId: 'l1', qty: 24 }],
        stages: ['paid', 'paid', 'due'],
    },
    {
        code: 'T-1042', ownerId: 'c2', unit: 'شقة ١٢ - الدور الخامس',
        zoneId: 'tagamoa', speedId: 'fast', placedISO: isoDaysAgo(3),
        lines: [{ productId: 't1', qty: 60 }, { productId: 's1', qty: 4 }, { productId: 'd1', qty: 3 }],
        stages: ['paid', 'due', 'due'],
    },
    {
        code: 'T-1043', ownerId: 'c1', unit: 'فيلا ٧ - الدور الأرضي',
        zoneId: 'nasr', speedId: 'normal', placedISO: isoDaysAgo(30),
        lines: [{ productId: 't2', qty: 40 }, { productId: 'p2', qty: 4 }, { productId: 'g1', qty: 60 }],
        stages: ['paid', 'paid', 'late'],
    },
    {
        code: 'T-1044', ownerId: 'c3', unit: 'شقة ٨ - الدور الثالث',
        zoneId: 'zayed', speedId: 'normal', placedISO: isoDaysAgo(1),
        lines: [{ productId: 'm2', qty: 12 }, { productId: 'l1', qty: 30 }, { productId: 'd1', qty: 2 }],
        stages: ['due', 'due', 'due'],
    },
];

const SEED_STATUSES = {
    'T-1041-0': 'delivered', 'T-1041-1': 'delivered', 'T-1041-2': 'collected',
    'T-1042-0': 'ready', 'T-1042-1': 'ready', 'T-1042-2': 'supplier_pending',
    'T-1043-0': 'delivered', 'T-1043-1': 'delivered', 'T-1043-2': 'delivered',
    'T-1044-0': 'supplier_pending', 'T-1044-1': 'supplier_pending', 'T-1044-2': 'supplier_pending',
};

function seedOrders() {
    return SEED_ORDERS.map((o) => ({
        code: o.code, ownerId: o.ownerId, unit: o.unit, zoneId: o.zoneId, speedId: o.speedId,
        placedISO: o.placedISO, placedAt: dayLabel(o.placedISO),
        lines: o.lines.map((l) => ({ ...l })),
        stages: buildStages(orderTotal(o.lines), o.placedISO, o.stages),
    }));
}

// ---------------------------------------------------------------- helpers

const byId = (list) => Object.fromEntries(list.map((x) => [x.id, x]));
const PRODUCT = byId(PRODUCTS);
const SUPPLIER = byId(SUPPLIERS);
const ZONE = byId(ZONES);
const CATEGORY = byId(CATEGORIES);
const SPEED = byId(SPEEDS);
const STEP = byId(STATUS_STEPS);

const nf = new Intl.NumberFormat('en-US');
const money = (n) => nf.format(Math.round(n)) + ' ج.م';
const num = (n) => nf.format(n);

const days = (n) => (n === 1 ? 'يوم' : n === 2 ? 'يومين' : n + ' أيام');
const stepIndex = (id) => STATUS_STEPS.findIndex((s) => s.id === id);

const esc = (s) => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const dateFmt = new Intl.DateTimeFormat('ar-EG-u-nu-latn', { day: 'numeric', month: 'long' });
const dateFmtFull = new Intl.DateTimeFormat('ar-EG-u-nu-latn', { day: 'numeric', month: 'long', year: 'numeric' });

function dayLabel(iso) {
    try { return dateFmt.format(new Date(iso)); } catch (e) { return ''; }
}

function dayLabelFull(iso) {
    try { return dateFmtFull.format(new Date(iso)); } catch (e) { return ''; }
}

const waLink = (phone, display, small) =>
    '<a class="wa' + (small ? ' wa-sm' : '') + '" href="https://wa.me/' + phone + '" target="_blank" rel="noopener">' +
    '<svg class="wa-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 4.54 0 8.24 3.7 8.24 8.24 0 4.55-3.7 8.24-8.24 8.24zm4.52-6.16c-.25-.12-1.47-.72-1.7-.8-.23-.09-.4-.13-.57.12-.17.25-.66.8-.81.96-.15.17-.3.19-.55.06-.25-.12-1.06-.39-2.02-1.25-.75-.67-1.25-1.49-1.4-1.74-.15-.25-.02-.39.11-.51.11-.11.25-.29.37-.44.12-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.12-.57-1.37-.78-1.87-.2-.49-.41-.42-.57-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.02 2.61.12.17 1.75 2.79 4.25 3.81 2.5 1.02 2.5.68 2.95.64.45-.04 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.11-.23-.17-.48-.29z"/></svg>' +
    '<span class="wa-num" dir="ltr">' + display + '</span>' +
    '<span class="wa-tag">وهمي</span></a>';

// ---------------------------------------------------------------- routing

// The whole product is this function: exclude suppliers that cannot cover the
// line, then take the one whose agreement pays the engineer the most.
function routeLine(order, line) {
    const product = PRODUCT[line.productId];
    const maxLead = SPEED[order.speedId].maxLeadDays;

    const candidates = state.suppliers.map((supplier) => {
        const stock = supplier.stock[product.id] || 0;
        const coversStock = stock >= line.qty;
        const coversZone = supplier.zones.includes(order.zoneId);
        const withinLead = supplier.leadDays <= maxLead;
        return {
            supplier, stock, coversStock, coversZone, withinLead,
            unit: supplier.commission[product.category],
            eligible: coversStock && coversZone && withinLead,
        };
    });

    const ranked = candidates
        .filter((c) => c.eligible)
        .sort((a, b) => b.unit - a.unit || a.supplier.leadDays - b.supplier.leadDays || b.stock - a.stock);

    const chosen = ranked[0] || null;
    return {
        product,
        qty: line.qty,
        total: product.price * line.qty,
        candidates,
        chosen,
        commission: chosen ? chosen.unit * line.qty : 0,
    };
}

function failReason(candidate, order, product, qty) {
    if (!candidate.coversStock) return 'المخزون ' + num(candidate.stock) + ' والمطلوب ' + num(qty);
    if (!candidate.coversZone) return 'مش بيغطي ' + ZONE[order.zoneId].name;
    if (!candidate.withinLead) {
        return 'التوريد ' + days(candidate.supplier.leadDays) + ' والمطلوب ' + days(SPEED[order.speedId].maxLeadDays);
    }
    return '';
}

function routeOrder(order) {
    const lines = order.lines.map((line, index) => ({ ...routeLine(order, line), index, key: order.code + '-' + index }));
    return {
        ...order,
        lines,
        total: lines.reduce((sum, l) => sum + l.total, 0),
        commission: lines.reduce((sum, l) => sum + l.commission, 0),
    };
}

const routed = (order) => routeOrder(order);

// ---------------------------------------------------------------- state

// ---------------------------------------------------------------- persistence

function cloneSupplier(s) {
    return { ...s, zones: [...s.zones], commission: { ...s.commission }, stock: { ...s.stock } };
}

function readSaved() {
    try {
        const raw = window.localStorage.getItem(DB_KEY);
        if (!raw) return null;
        const data = JSON.parse(raw);
        if (!data || data.v !== 3) return null;
        if (!Array.isArray(data.orders) || !Array.isArray(data.customers) || !Array.isArray(data.suppliers)) return null;
        return data;
    } catch (e) {
        return null;
    }
}

const savedDB = readSaved();

const state = {
    route: 'store',
    cart: {},
    category: 'all',
    zoneId: 'nasr',
    speedId: 'normal',
    supplierId: 'rowad',
    customers: savedDB ? savedDB.customers : DEMO_CUSTOMERS.map((c) => ({ ...c })),
    orders: savedDB ? savedDB.orders : seedOrders(),
    statuses: savedDB ? savedDB.statuses : { ...SEED_STATUSES },
    suppliers: savedDB ? savedDB.suppliers : SUPPLIERS.map(cloneSupplier),
    session: savedDB ? savedDB.session : null,
    adminSession: savedDB ? !!savedDB.adminSession : false,
    nextCode: savedDB ? savedDB.nextCode : 1045,
    lastOrder: null,
    openRouting: {},
    openInvoice: {},
    authMode: 'login',
    authError: '',
    form: { name: '', phone: '', password: '' },
    adminForm: { user: '', password: '' },
    adminError: '',
    unitDraft: '',
    confirmReset: false,
};

function save() {
    try {
        window.localStorage.setItem(DB_KEY, JSON.stringify({
            v: 3,
            customers: state.customers,
            orders: state.orders,
            statuses: state.statuses,
            suppliers: state.suppliers,
            session: state.session,
            adminSession: state.adminSession,
            nextCode: state.nextCode,
        }));
    } catch (e) {
        // Storage blocked (private mode): the demo keeps working in memory.
    }
}

function resetDemo() {
    try { window.localStorage.removeItem(DB_KEY); } catch (e) { /* ignore */ }
    state.customers = DEMO_CUSTOMERS.map((c) => ({ ...c }));
    state.orders = seedOrders();
    state.statuses = { ...SEED_STATUSES };
    state.suppliers = SUPPLIERS.map(cloneSupplier);
    state.session = null;
    state.nextCode = 1045;
    state.cart = {};
    state.lastOrder = null;
    state.openInvoice = {};
    state.openRouting = {};
    state.confirmReset = false;
    save();
}

const ROUTES = [
    { id: 'store', name: 'المتجر' },
    { id: 'supplier', name: 'المورد' },
    { id: 'engineer', name: 'المهندس' },
    { id: 'courier', name: 'الدليفري' },
];

const ALL_ROUTES = ['store', 'supplier', 'engineer', 'courier', 'login', 'portal', 'admin'];

function currentCustomer() {
    if (!state.session) return null;
    return state.customers.find((c) => c.id === state.session) || null;
}

function customerById(id) {
    return state.customers.find((c) => c.id === id) || null;
}

const cartCount = () => Object.values(state.cart).reduce((a, b) => a + b, 0);

function tabCount(route) {
    if (route === 'store') return cartCount() || '';
    if (route === 'supplier') return supplierLines(state.supplierId).length || '';
    if (route === 'engineer') return state.orders.length;
    if (route === 'courier') return courierTrips().filter((t) => t.status === 'ready').length || '';
    if (route === 'portal') {
        const customer = currentCustomer();
        return customer ? state.orders.filter((o) => o.ownerId === customer.id).length || '' : '';
    }
    return '';
}

// ---------------------------------------------------------------- shared markup

const chips = (items, activeId, act) =>
    '<div class="chips">' +
    items.map((i) => '<button class="chip" data-act="' + act + '" data-id="' + i.id + '" aria-pressed="' + (i.id === activeId) + '">' + i.name + '</button>').join('') +
    '</div>';

const statusPill = (id) => '<span class="status status-' + id + '">' + STEP[id].name + '</span>';

const stat = (value, label) => '<div class="stat"><div class="stat-value">' + value + '</div><div class="stat-label">' + label + '</div></div>';

const sectionHead = (title, hint) =>
    '<div class="section-head"><h2>' + title + '</h2>' + (hint ? '<span class="hint">' + hint + '</span>' : '') + '</div>';

const nextStep = (label, text, route) =>
    '<div class="next"><div><div class="lbl">' + label + '</div><div class="txt">' + text + '</div></div>' +
    '<button class="btn btn-ghost" data-act="go" data-id="' + route + '">افتح ' + ROUTES.find((r) => r.id === route).name + '</button></div>';

// ---------------------------------------------------------------- storefront

function hero() {
    return '<section class="hero">' +
        '<div class="hero-media"><img src="./img/hero.webp" alt="شقة تحت التشطيب، بليط رخام واقف على الحيطة وسلّم خشب ودلو دهان" loading="eager">' +
        '<span class="hero-tag">تصوير توضيحي</span></div>' +
        '<div class="hero-copy">' +
        '<span class="eyebrow">توريد من غير وسيط · القاهرة، مصر</span>' +
        '<h1 class="h1">الطلب بيوصل،<br>والنظام بيوزّعه لوحده</h1>' +
        '<p class="lead">العميل بيطلب مواد التشطيب من المتجر. النظام بيستبعد أي مورد مش قادر يغطي البند، وبعدين بيختار اللي اتفاقه بيدفع للمهندس أعلى عمولة. المورد بيشوف بنوده هو بس، والعميل ما بيعرفش مين ورّده.</p>' +
        '<div class="stats">' + stat('6', 'موردين باتفاقات مختلفة') + stat('16', 'بند تشطيب') + stat('6', 'مناطق تغطية') + stat('4', 'أدوار في الرحلة') + '</div>' +
        '</div></section>';
}

function confirmation(order) {
    const r = routed(order);
    const speed = SPEED[order.speedId];
    return '<section class="section"><div class="confirm">' +
        '<span class="eyebrow">تم تسجيل الطلب</span>' +
        '<div class="code">' + order.code + '</div>' +
        '<p>بنجهز بنودك وبنحدد المورد المناسب لكل بند. ميعاد التوريد: ' + speed.name + '.</p>' +
        '<div class="meta"><span>' + r.lines.length + ' بنود</span><span>' + ZONE[order.zoneId].name + '</span><span>' + money(r.total) + '</span></div>' +
        '<div class="meta"><span>الوحدة: ' + esc(order.unit) + '</span><span>عربون مستحق دلوقتي: ' + money(order.stages[0].amount) + '</span></div>' +
        '<div class="timeline"><i class="on"></i><i></i><i></i><i></i></div>' +
        '<div class="confirm-cta">' + (order.ownerId
            ? '<a class="btn btn-clay" href="#/portal">افتح حسابي وشوف الفاتورة وخطة الدفع</a>'
            : '<a class="btn btn-clay" href="#/login">سجّل دخولك عشان طلباتك الجاية تتحفظ في حسابك</a>') + '</div>' +
        '</div>' +
        '<div class="card"><div class="card-head"><h3>اللي بتشوفه انت</h3><span class="hint">دور العميل</span></div>' +
        '<ul class="vis">' +
        '<li>بنودك وأسعارها وإجمالي طلبك</li>' +
        '<li>ميعاد التوريد وحالة الطلب لحظة بلحظة</li>' +
        '<li class="no">اسم المورد اللي بيورّد البند</li>' +
        '<li class="no">اتفاق المورد مع المهندس أو عمولته</li>' +
        '</ul></div></section>';
}

function productCard(p) {
    const inCart = state.cart[p.id] || 0;
    return '<article class="prod">' +
        '<div class="prod-media"><img src="./img/' + p.photo + '.webp" alt="' + p.name + '"></div>' +
        '<div class="prod-body">' +
        '<h3 class="prod-name">' + p.name + '</h3>' +
        '<div class="prod-meta">' + CATEGORY[p.category].name + ' · ' + p.unit + '</div>' +
        '<div class="prod-foot"><span class="price">' + num(p.price) + ' ج.م</span>' +
        '<button class="btn btn-clay btn-sm" data-act="add" data-id="' + p.id + '">' + (inCart ? 'أضيف تاني' : 'أضف') + '</button></div>' +
        '</div></article>';
}

function cartCard() {
    const lines = Object.entries(state.cart);
    const rows = lines.map(([id, qty]) => {
        const p = PRODUCT[id];
        return '<div class="cart-row">' +
            '<div><div class="cart-name">' + p.name + '</div><div class="cart-sub">' + num(p.price) + ' ج.م / ' + p.unit + '</div></div>' +
            '<div class="cart-side"><div class="qty">' +
            '<button data-act="dec" data-id="' + id + '" aria-label="قلل الكمية">−</button><span>' + qty + '</span>' +
            '<button data-act="inc" data-id="' + id + '" aria-label="زود الكمية">+</button></div>' +
            '<span class="cart-total">' + money(p.price * qty) + '</span></div></div>';
    }).join('');

    const total = lines.reduce((sum, [id, qty]) => sum + PRODUCT[id].price * qty, 0);

    return '<div class="card">' +
        '<div class="card-head"><h3>السلة</h3><span class="hint">' + (lines.length ? num(cartCount()) + ' وحدة في ' + lines.length + ' بنود' : 'فاضية') + '</span></div>' +
        (lines.length ? rows : '<div class="empty">اختار بند من اللي فوق، والسلة هتتجمع هنا.</div>') +
        '<div class="field"><span class="field-label">منطقة التسليم</span>' + chips(ZONES, state.zoneId, 'zone') + '</div>' +
        '<div class="field"><span class="field-label">مدة التوريد</span>' + chips(SPEEDS, state.speedId, 'speed') + '</div>' +
        '<div class="field"><span class="field-label">الوحدة / الشقة <span class="opt">اختياري</span></span>' +
        '<input class="inp" data-live="unitDraft" placeholder="مثال: شقة ٣ - الدور الثاني" value="' + esc(state.unitDraft) + '">' +
        '<p class="field-hint">لو الوحدة تابعة لعميل من الشركة، اكتب اسمها عشان مصروفها وفواتيرها تتجمّع لوحدها في الحساب.</p></div>' +
        (lines.length ? '<div class="sum">' +
            '<div class="sum-row"><span>قيمة البنود</span><strong>' + money(total) + '</strong></div>' +
            '<div class="sum-row"><span>التوريد</span><strong>' + SPEED[state.speedId].name + '</strong></div>' +
            '<div class="sum-total"><span>الإجمالي</span><strong>' + money(total) + '</strong></div>' +
            '<div class="sum-row" style="margin-top:6px"><span>عربون مستحق مع الطلب</span><strong>' + money(Math.round(total * STAGE_PLAN[0].share)) + '</strong></div>' +
            '</div>' +
            (currentCustomer() ? '' : '<p class="guest-note">انت بتطلب كزائر. <a href="#/login">سجّل دخولك</a> عشان طلباتك الجاية تتحفظ في حسابك.</p>') +
            '<div style="margin-top:14px"><button class="btn btn-block" data-act="place">تأكيد الطلب</button></div>' +
            '<p style="margin-top:9px;font-size:11px;color:var(--ink-3)">الأسعار ثابتة للعميل ومش بتتغير حسب المورد. مفيش دفع في النموذج ده.</p>'
            : '') +
        '</div>';
}

function viewStore() {
    const last = state.lastOrder ? state.orders.find((o) => o.code === state.lastOrder) : null;
    const list = state.category === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === state.category);
    return (last ? confirmation(last) : '') + hero() +
        '<section class="section">' + sectionHead('اطلب مواد التشطيب', num(list.length) + ' بند') +
        chips([{ id: 'all', name: 'كل الفئات' }].concat(CATEGORIES), state.category, 'cat') +
        '<div class="grid">' + list.map(productCard).join('') + '</div></section>' +
        '<section class="section">' + cartCard() + '</section>' +
        nextStep('بعد ما تأكد الطلب', 'شوف إزاي البنود وصلت للموردين، ومين فيهم اللي اتختار.', 'supplier');
}

// ---------------------------------------------------------------- supplier side

function supplierLines(supplierId) {
    const out = [];
    state.orders.forEach((order) => {
        routed(order).lines.forEach((l) => {
            if (l.chosen && l.chosen.supplier.id === supplierId) out.push({ order, ...l });
        });
    });
    return out;
}

function viewSupplier() {
    const supplier = state.suppliers.find((s) => s.id === state.supplierId) || state.suppliers[0];
    const mine = supplierLines(supplier.id);
    const open = mine.filter((l) => state.statuses[l.key] === 'supplier_pending').length;

    const cards = state.suppliers.map((s) =>
        '<div class="sup-card" aria-pressed="' + (s.id === supplier.id) + '">' +
        '<button class="sup-pick" data-act="sup" data-id="' + s.id + '">' +
        '<span class="sup-name">' + s.name + '</span>' +
        '<span class="sup-meta">' + s.zones.length + ' مناطق · توريد ' + days(s.leadDays) + '</span>' +
        '</button>' +
        waLink(s.phone, s.display, true) +
        '</div>').join('');

    const agreement = CATEGORIES.map((c) =>
        '<div class="sum-row"><span>' + c.name + '</span><strong>' + num(supplier.commission[c.id]) + ' ج.م للوحدة</strong></div>').join('');

    const lines = mine.map((l) => {
        const status = state.statuses[l.key];
        const act = status === 'supplier_pending'
            ? '<button class="btn btn-clay btn-sm" data-act="ready" data-id="' + l.key + '">علّم كجاهز للاستلام</button>'
            : status === 'ready' ? '<span class="tag tag-clay">مستني مندوب الشحن</span>' : '';
        return '<div class="line-card">' +
            '<div class="line-top"><div><div class="line-name">' + l.product.name + '</div>' +
            '<div class="line-sub">' + num(l.qty) + ' ' + l.product.unit + ' · طلب ' + l.order.code + ' · ' + ZONE[l.order.zoneId].name + '</div></div>' +
            statusPill(status) + '</div>' +
            '<div class="line-actions">' +
            '<span class="tag">عمولتك ' + num(l.chosen.unit) + ' ج.م / ' + l.product.unit + '</span>' +
            '<span class="tag tag-teal">مستحق ' + money(l.commission) + '</span>' +
            act + '</div></div>';
    }).join('');

    return '<section class="section">' + sectionHead('سجّل دخول كمورد', 'كل مورد بيشوف بنوده هو بس') +
        '<div class="sup-row">' + cards + '</div>' +
        '<p class="mini-note">أرقام الواتساب دي وهمية للعرض، ومش بتوصل لأي حد.</p></section>' +

        '<section class="section"><div class="card">' +
        '<div class="card-head"><h3>' + supplier.name + '</h3><span class="hint">مخزن ' + ZONE[supplier.warehouse].name + '</span></div>' +
        '<div class="contact-line">' + waLink(supplier.phone, supplier.display) +
        '<span class="mini-note">رقم واتساب وهمي للعرض</span></div>' +
        '<div class="chips">' +
        '<span class="tag">بيغطي ' + supplier.zones.map((z) => ZONE[z].name).join('، ') + '</span>' +
        '<span class="tag">توريد ' + days(supplier.leadDays) + '</span>' +
        '<span class="tag">' + mine.length + ' بنود مسندة</span></div>' +
        '<div class="sum" style="margin-top:14px"><div class="sum-row" style="color:var(--ink-3)"><span>اتفاقك مع المهندس، لكل وحدة</span><strong></strong></div>' + agreement + '</div>' +
        '</div></section>' +

        '<section class="section">' + sectionHead('بنودك', open ? num(open) + ' مستنية تجهيز' : 'مفيش مستني') +
        (mine.length ? lines : '<div class="empty">مفيش بنود مسندة للمورد ده لحد دلوقتي.</div>') + '</section>' +

        '<section class="section"><div class="card"><div class="card-head"><h3>اللي بتشوفه انت</h3><span class="hint">دور المورد</span></div>' +
        '<ul class="vis">' +
        '<li>بنودك انت بس، والكمية ومدة التوريد</li>' +
        '<li>منطقة التسليم، من غير اسم العميل أو عنوانه أو رقمه</li>' +
        '<li>عمولتك المتفق عليها مع المهندس</li>' +
        '<li class="no">اسم العميل أو رقمه أو عنوانه</li>' +
        '<li class="no">سعر البيع للعميل أو بنود مورد تاني</li>' +
        '</ul>' +
        '<p style="margin-top:10px;font-size:11px;color:var(--ink-3)">البنود بتوصلك من شركة الشحن بتاعة المهندس، ومندوبها هو اللي بيستلم منك. انت ما بتتعاملش مع العميل مباشرة.</p>' +
        '</div></section>' +
        nextStep('بعد ما تجهز البنود', 'شوف لوحة المهندس: كل طلب، والمورد اللي اتختار لكل بند، والعمولة.', 'engineer');
}

// ---------------------------------------------------------------- courier side

function courierTrips() {
    const out = [];
    state.orders.forEach((order) => {
        routed(order).lines.forEach((l) => {
            if (l.chosen) out.push({ order, ...l, status: state.statuses[l.key] });
        });
    });
    return out;
}

function tripCard(t) {
    const action =
        t.status === 'ready' ? '<button class="btn btn-clay btn-sm" data-act="pickup" data-id="' + t.key + '">استلمت من المورد</button>' :
        t.status === 'collected' ? '<button class="btn btn-sm" data-act="deliver" data-id="' + t.key + '">سلّمت للعميل</button>' : '';
    return '<div class="line-card">' +
        '<div class="line-top"><div><div class="line-name">' + t.product.name + '</div>' +
        '<div class="line-sub">' + num(t.qty) + ' ' + t.product.unit + ' · طلب ' + t.order.code + '</div></div>' + statusPill(t.status) + '</div>' +
        '<div class="trip">' +
        '<div><div class="lbl">من</div><div class="val">مخزن ' + t.chosen.supplier.name.split(' ')[0] + ' · ' + ZONE[t.chosen.supplier.warehouse].name + '</div></div>' +
        '<div class="arrow">←</div>' +
        '<div><div class="lbl">إلى</div><div class="val">عميل ' + t.order.code + ' · ' + ZONE[t.order.zoneId].name + '</div></div>' +
        '</div>' +
        (action ? '<div class="line-actions">' + action + '</div>' : '') +
        '</div>';
}

function viewCourier() {
    const trips = courierTrips();
    const ready = trips.filter((t) => t.status === 'ready');
    const moving = trips.filter((t) => t.status === 'collected');
    const done = trips.filter((t) => t.status === 'delivered');

    return '<section class="section"><div class="card">' +
        '<div class="card-head"><h3>شغل النهاردة</h3><span class="hint">شركة الشحن بتاعة المهندس</span></div>' +
        '<div class="kpis">' +
        '<div class="kpi"><div class="kpi-label">مستني استلام</div><div class="kpi-value">' + ready.length + '</div></div>' +
        '<div class="kpi"><div class="kpi-label">معاك في الطريق</div><div class="kpi-value">' + moving.length + '</div></div>' +
        '<div class="kpi"><div class="kpi-label">اتسلّم</div><div class="kpi-value">' + done.length + '</div></div>' +
        '<div class="kpi"><div class="kpi-label">إجمالي الرحلات</div><div class="kpi-value">' + trips.length + '</div></div>' +
        '</div></div></section>' +

        '<section class="section"><div class="contact-card">' +
        '<div class="cc-main"><span class="avatar avatar-lg">ك</span><div>' +
        '<div class="cc-name">' + CONTACTS.courier.name + '</div>' +
        '<div class="cc-role">' + CONTACTS.courier.role + ' · بيتعامل مع المورد والعميل، ومحدش فيهم بيعرف التاني</div></div></div>' +
        waLink(CONTACTS.courier.phone, CONTACTS.courier.display) +
        '</div><p class="mini-note">رقم الواتساب وهمي للعرض.</p></section>' +

        '<section class="section">' + sectionHead('للاستلام من الموردين', ready.length ? num(ready.length) + ' رحلة' : 'مفيش') +
        (ready.length ? ready.map(tripCard).join('') : '<div class="empty">مفيش بنود جاهزة للاستلام. علّم المورد بند كجاهز عشان يظهر هنا.</div>') + '</section>' +

        '<section class="section">' + sectionHead('في الطريق للعميل', moving.length ? num(moving.length) + ' رحلة' : 'مفيش') +
        (moving.length ? moving.map(tripCard).join('') : '<div class="empty">مفيش رحلات في الطريق.</div>') + '</section>' +

        (done.length ? '<section class="section">' + sectionHead('اتسلّم', num(done.length) + ' رحلة') + done.map(tripCard).join('') + '</section>' : '') +

        '<section class="section"><div class="card"><div class="card-head"><h3>اللي بتشوفه انت</h3><span class="hint">دور الدليفري</span></div>' +
        '<ul class="vis">' +
        '<li>البند والكمية، ومخزن المورد اللي هتستلم منه</li>' +
        '<li>منطقة التسليم وبيانات العميل عشان تسلّم</li>' +
        '<li class="no">اتفاق المورد مع المهندس أو عمولته</li>' +
        '<li class="no">سعر البيع للعميل</li>' +
        '<li class="no">بنود تانية مش من نصيبك في نفس الطلب</li>' +
        '</ul>' +
        '<p style="margin-top:10px;font-size:11px;color:var(--ink-3)">الدليفري هو الحلقة الوحيدة اللي بتشوف الطرفين، وده اللي بيخلي المورد والعميل ما يتقابلوش.</p>' +
        '</div></section>' +
        nextStep('كمّل من الأول', 'ارجع للمتجر واطلب بند جديد، وشوف التوزيع بيتغير.', 'store');
}

// ---------------------------------------------------------------- engineer side

function candidateRow(c, order, l) {
    const isChosen = l.chosen && c.supplier.id === l.chosen.supplier.id;
    const tick = (ok) => (ok ? '✓' : '✕');
    const zone = ZONE[order.zoneId].name;
    const checks =
        '<span class="chk ' + (c.coversStock ? 'chk-ok' : 'chk-bad') + '">' + tick(c.coversStock) + ' مخزون ' + num(c.stock) + '</span>' +
        '<span class="chk ' + (c.coversZone ? 'chk-ok' : 'chk-bad') + '">' + tick(c.coversZone) + ' ' + (c.coversZone ? 'بيغطي ' : 'مش بيغطي ') + zone + '</span>' +
        '<span class="chk ' + (c.withinLead ? 'chk-ok' : 'chk-bad') + '">' + tick(c.withinLead) + ' توريد ' + days(c.supplier.leadDays) + '</span>';
    const eligibleCount = l.candidates.filter((x) => x.eligible).length;
    const note = isChosen
        ? (eligibleCount > 1 ? 'اتختار: أعلى عمولة بين المؤهلين' : 'اتختار: هو المؤهل الوحيد')
        : c.eligible
            ? 'مؤهل، بس عمولته أقل من المختار'
            : 'مستبعد: ' + failReason(c, order, l.product, l.qty);
    const cls = isChosen ? 'is-chosen' : c.eligible ? '' : 'is-out';
    return '<div class="cand ' + cls + '">' +
        '<div class="cand-top"><span class="cand-name">' + c.supplier.name + '</span>' +
        '<span class="cand-pay">' + num(c.unit) + ' ج.م / ' + l.product.unit + '</span></div>' +
        '<div class="cand-checks">' + checks + '</div>' +
        '<div class="cand-note">' + note + '</div></div>';
}

function engineerLine(order, l) {
    const status = state.statuses[l.key];
    const open = !!state.openRouting[l.key];
    const sorted = [...l.candidates].sort((a, b) => (b.eligible - a.eligible) || (b.unit - a.unit));
    const pick = l.chosen
        ? '<div class="line-pick"><span class="pick-name">' + l.chosen.supplier.name + '</span>' +
          '<span class="tag">' + num(l.chosen.unit) + ' ج.م / ' + l.product.unit + '</span>' +
          '<span class="pick-comm">عمولة ' + money(l.commission) + '</span></div>'
        : '<div class="line-pick"><span class="tag tag-clay">مفيش مورد بيغطي البند في المدة المطلوبة</span></div>' +
          '<p style="margin-top:6px;font-size:11.5px;color:var(--ink-2)">النظام ما بيختارش مورد مش قادر يغطي. البند ده مستني قرارك: تمدد المدة، أو تقسّمه على أكتر من مورد.</p>';
    return '<div class="line">' +
        '<div class="line-head"><div><div class="line-name">' + l.product.name + '</div>' +
        '<div class="line-sub">' + CATEGORY[l.product.category].name + ' · ' + num(l.qty) + ' ' + l.product.unit + '</div></div>' +
        '<span class="line-qty">' + money(l.total) + '</span></div>' +
        pick +
        '<div class="line-foot">' + (l.chosen ? statusPill(status) : '<span class="status status-alert">محتاج قرارك</span>') +
        '<button class="link-btn" data-act="routing" data-id="' + l.key + '">' + (open ? 'اخفي الترشيح' : 'شوف الترشيح') + '</button></div>' +
        (open ? '<div class="cands">' + sorted.map((c) => candidateRow(c, order, l)).join('') + '</div>' : '') +
        '</div>';
}

function orderCard(order) {
    const r = routed(order);
    return '<article class="order">' +
        '<div class="order-head"><div><h3>طلب ' + order.code + '</h3>' +
        '<div class="meta">' + ZONE[order.zoneId].name + ' · ' + SPEED[order.speedId].name + ' · ' + order.placedAt + '</div></div>' +
        '<div class="order-total"><strong>' + money(r.total) + '</strong><span>عمولة ' + money(r.commission) + '</span></div></div>' +
        '<div class="order-body">' + r.lines.map((l) => engineerLine(order, l)).join('') + '</div>' +
        '<div class="order-foot"><span>إجمالي عمولة الطلب</span><strong>' + money(r.commission) + '</strong></div>' +
        '</article>';
}

function viewEngineer() {
    const orders = state.orders.map(routed);
    const sales = orders.reduce((s, o) => s + o.total, 0);
    const commission = orders.reduce((s, o) => s + o.commission, 0);
    const lines = orders.reduce((s, o) => s + o.lines.length, 0);

    const roles = [
        { title: 'العميل', yes: ['بنوده وأسعاره', 'ميعاد التوريد وحالة الطلب'], no: ['اسم المورد', 'اتفاق المورد وعمولته'] },
        { title: 'المورد', yes: ['بنوده هو بس', 'منطقة التسليم بدون عنوان', 'عمولته المتفق عليها'], no: ['اسم العميل ورقمه وعنوانه', 'سعر البيع'] },
        { title: 'المهندس', yes: ['كل الطلبات والبنود', 'المورد المختار وسبب اختياره', 'عمولة كل بند والطلب', 'حالة الدليفري'], no: [] },
        { title: 'الدليفري', yes: ['البند ومخزن المورد', 'منطقة التسليم وبيانات العميل'], no: ['اتفاق المورد وعمولته', 'سعر البيع'] },
    ].map((r) =>
        '<div class="role-card"><h4>' + r.title + '</h4><ul class="vis">' +
        r.yes.map((t) => '<li>' + t + '</li>').join('') +
        r.no.map((t) => '<li class="no">' + t + '</li>').join('') +
        '</ul></div>').join('');

    return '<section class="section"><div class="kpis">' +
        '<div class="kpi"><div class="kpi-label">طلبات</div><div class="kpi-value">' + orders.length + '</div></div>' +
        '<div class="kpi"><div class="kpi-label">إجمالي المبيعات</div><div class="kpi-value">' + money(sales) + '</div></div>' +
        '<div class="kpi"><div class="kpi-label">عمولة المهندس</div><div class="kpi-value">' + money(commission) + '</div></div>' +
        '<div class="kpi"><div class="kpi-label">بنود موزعة</div><div class="kpi-value">' + lines + '</div></div>' +
        '</div></section>' +

        '<section class="section"><div class="contact-card">' +
        '<div class="cc-main"><span class="avatar avatar-lg">ط</span><div>' +
        '<div class="cc-name">' + CONTACTS.engineer.name + '</div>' +
        '<div class="cc-role">' + CONTACTS.engineer.role + ' · صاحب الاتفاقات مع الموردين</div></div></div>' +
        waLink(CONTACTS.engineer.phone, CONTACTS.engineer.display) +
        '</div><p class="mini-note">رقم الواتساب وهمي للعرض.</p></section>' +

        '<section class="section">' + sectionHead('الطلبات والتوزيع', 'اضغط شوف الترشيح عشان تشوف كل مورد وليه اتستبعد') +
        state.orders.map(orderCard).join('') + '</section>' +

        '<section class="section"><div class="card"><div class="card-head"><h3>قواعد التوزيع</h3><span class="hint">3 خطوات</span></div>' +
        '<div class="rules">' +
        '<div class="rule"><span class="rule-num">1</span><div><h4>استبعاد</h4><p>أي مورد مخزونه أقل من الكمية، أو مش بيغطي منطقة التسليم، أو مدة توريده أطول من اللي العميل اختاره.</p></div></div>' +
        '<div class="rule"><span class="rule-num">2</span><div><h4>ترتيب</h4><p>المؤهلين بيترتبوا حسب عمولة الوحدة في اتفاق كل مورد مع المهندس، الأعلى الأول. لو اتساووا، الأسرع توريداً، وبعدها الأعلى مخزوناً.</p></div></div>' +
        '<div class="rule"><span class="rule-num">3</span><div><h4>إسناد وتسليم</h4><p>البند بيتسند للمورد المختار، وشركة الشحن بتستلم منه وتسلّم للعميل. مفيش اسم ولا عنوان بيتبادل بين المورد والعميل.</p></div></div>' +
        '</div>' +
        '<p style="margin-top:14px;font-size:11.5px;color:var(--ink-3)">العمولة متعاقد عليها في اتفاق كل مورد على حدة، مش نسبة من سعر البيع. سعر العميل ثابت مهما كان المورد. تحديد العمولة لكل فئة وسعر العميل الثابت افتراضات في النموذج ده.</p>' +
        '</div></section>' +

        '<section class="section">' + sectionHead('مين بيشوف إيه', 'نفس الطلب من أربع زوايا') +
        '<div class="roles">' + roles + '</div>' +
        '<p style="margin:12px 2px 0;font-size:11.5px;color:var(--ink-3)">مبدّل الأدوار فوق عرض تجريبي عشان تشوف الأربع زوايا. في المنتج الحقيقي كل دور بيدخل بحسابه، والصلاحيات متطبقة على السيرفر مش على الشاشة.</p></section>' +

        nextStep('بعد التوزيع', 'شوف الدليفري: بيستلم من المورد ويسلّم للعميل، ومحدش فيهم بيعرف التاني.', 'courier');
}

// ---------------------------------------------------------------- customer auth

function authFail(message) {
    state.authError = message;
    render();
}

function fillDemo(id) {
    const customer = customerById(id);
    if (!customer) return;
    state.authMode = 'login';
    state.form = { name: customer.name, phone: customer.phone, password: customer.password };
    state.authError = '';
    render();
}

function authGo() {
    const form = state.form;
    const phone = (form.phone || '').replace(/[\s-]/g, '');
    const password = (form.password || '').trim();

    if (state.authMode === 'signup') {
        const name = (form.name || '').trim();
        if (name.length < 3) return authFail('اكتب اسمك بالكامل');
        if (!/^01\d{9}$/.test(phone)) return authFail('رقم الموبايل لازم 11 رقم ويبدأ بـ 01');
        if (password.length < 4) return authFail('كلمة السر 4 حروف على الأقل');
        if (state.customers.some((c) => c.phone === phone)) return authFail('الرقم ده مسجل قبل كده، جرّب تدخل بيه');
        const customer = {
            id: 'u' + Date.now().toString(36),
            name,
            phone,
            password,
            since: new Date().toISOString().slice(0, 7),
        };
        state.customers.push(customer);
        state.session = customer.id;
        state.form = { name: '', phone: '', password: '' };
        state.authError = '';
        save();
        setRoute('portal');
        return;
    }

    if (!/^01\d{9}$/.test(phone)) return authFail('رقم الموبايل لازم 11 رقم ويبدأ بـ 01');
    const customer = state.customers.find((c) => c.phone === phone && c.password === password);
    if (!customer) return authFail('الرقم أو كلمة السر غلط. جرّب حساب من اللي تحت.');
    state.session = customer.id;
    state.form = { name: '', phone: '', password: '' };
    state.authError = '';
    save();
    setRoute('portal');
}

function logout() {
    state.session = null;
    save();
    setRoute('store');
}

function viewLogin() {
    const mode = state.authMode;
    const form = state.form;
    const creds = state.customers.slice(0, 3).map((c) =>
        '<div class="cred-row"><div><div class="cred-name">' + esc(c.name) + '</div>' +
        '<div class="cred-line" dir="ltr">' + esc(c.phone) + ' · ' + esc(c.password) + '</div></div>' +
        '<button class="btn btn-ghost btn-sm" data-act="fill" data-id="' + c.id + '">استخدم</button></div>').join('');

    return '<section class="auth">' +
        '<div class="auth-panel">' +
        '<span class="eyebrow">حساب العميل</span>' +
        '<h1 class="h1">طلباتك وفواتيرك<br>في مكان واحد</h1>' +
        '<p class="lead">سجّل دخولك تشوف كل طلب بإجماليه وفاتورته وخطة دفعه، ومصروفك متجمّع لكل شقة أو وحدة لوحدها.</p>' +
        '<ul class="auth-points">' +
        '<li>فاتورة وثلاث مراحل دفع لكل طلب</li>' +
        '<li>إجمالي المصروف والمدفوع والمتبقي لكل وحدة</li>' +
        '<li>حالة الطلب من التجهيز لحد التسليم</li>' +
        '<li class="no">اسم المورد اللي بيورّد البند</li>' +
        '</ul>' +
        '<div class="auth-warn"><strong>تنبيه صريح:</strong> الحسابات هنا تجريبية ومخزّنة في المتصفح بس، وكلمة السر محفوظة كنص عادي من غير تشفير. مفيش سيرفر ولا حماية حقيقية، فما تحطّش بيانات حقيقية.</div>' +
        '</div>' +
        '<div class="auth-card">' +
        '<div class="seg">' +
        '<button data-act="auth-mode" data-id="login" aria-pressed="' + (mode === 'login') + '">دخول</button>' +
        '<button data-act="auth-mode" data-id="signup" aria-pressed="' + (mode === 'signup') + '">حساب جديد</button>' +
        '</div>' +
        (mode === 'signup'
            ? '<label class="form-row"><span>الاسم</span><input class="inp" data-live="form.name" value="' + esc(form.name) + '" placeholder="اسمك بالكامل"></label>'
            : '') +
        '<label class="form-row"><span>رقم الموبايل</span><input class="inp" data-live="form.phone" inputmode="numeric" value="' + esc(form.phone) + '" placeholder="01xxxxxxxxx"></label>' +
        '<label class="form-row"><span>كلمة السر</span><input class="inp" type="password" data-live="form.password" value="' + esc(form.password) + '" placeholder="••••••"></label>' +
        (state.authError ? '<p class="err">' + esc(state.authError) + '</p>' : '') +
        '<button class="btn btn-block" data-act="auth-go">' + (mode === 'signup' ? 'أنشئ الحساب وادخل' : 'دخول') + '</button>' +
        '<div class="creds">' +
        '<div class="creds-head"><span>حسابات تجريبية</span><span class="tag">مكتوبة عمدًا</span></div>' +
        creds +
        '<p class="creds-note">كلمة السر للثلاثة: demo1234 · الحسابات دي محفوظة في المتصفح بس.</p>' +
        '</div>' +
        '<p class="auth-alt">انت مسؤول المنصة؟ <a href="#/admin">دخول الإدارة</a> · <a href="#/store">رجوع للمتجر</a></p>' +
        '</div></section>';
}

// ---------------------------------------------------------------- customer portal

const paidOf = (order) => order.stages.filter((s) => s.status === 'paid').reduce((sum, s) => sum + s.amount, 0);
const remainingOf = (order) => order.total - paidOf(order);
const invoiceNo = (code) => 'INV-' + code.replace(/^T-/, '');
const ordersWord = (n) => (n === 1 ? 'طلب واحد' : num(n) + ' طلبات');
const unitsWord = (n) => (n === 1 ? 'وحدة واحدة' : num(n) + ' وحدات');

function orderStage(order) {
    const idx = order.lines.reduce((min, l) => Math.min(min, Math.max(stepIndex(state.statuses[l.key] || 'supplier_pending'), 0)), 3);
    return STATUS_STEPS[idx].id;
}

function stagePill(status) {
    const s = STAGE_STATE[status] || STAGE_STATE.due;
    return '<span class="stage stage-' + s.cls + '">' + s.name + '</span>';
}

function portalOrders(customerId) {
    return state.orders.filter((o) => o.ownerId === customerId).map(routed);
}

function unitGroups(orders) {
    const map = new Map();
    orders.forEach((o) => {
        const key = (o.unit || '').trim() || NO_UNIT;
        if (!map.has(key)) map.set(key, { unit: key, orders: [], total: 0, paid: 0 });
        const g = map.get(key);
        g.orders.push(o);
        g.total += o.total;
        g.paid += paidOf(o);
    });
    return [...map.values()].sort((a, b) => b.total - a.total);
}

function stageLine(stage, plan) {
    const when = stage.status === 'paid'
        ? plan.when + ' · اتدفع ' + dayLabel(stage.due)
        : stage.status === 'late'
            ? plan.when + ' · متأخر عن ' + dayLabel(stage.due)
            : plan.when + ' · مستحق ' + dayLabel(stage.due);
    return '<div class="pay-row">' +
        '<div class="pay-main"><div class="pay-name">' + plan.name + '</div>' +
        '<div class="pay-when">' + when + '</div></div>' +
        '<div class="pay-side"><div class="pay-amount">' + money(stage.amount) + '</div>' + stagePill(stage.status) + '</div>' +
        '</div>';
}

function invoiceBlock(order) {
    const customer = customerById(order.ownerId);
    const rows = order.lines.map((l) =>
        '<div class="inv-row"><span>' + l.product.name + '</span><span>' + num(l.qty) + ' ' + l.product.unit + '</span><span>' + money(l.total) + '</span></div>').join('');
    return '<div class="invoice">' +
        '<div class="inv-head"><div><div class="inv-brand">مَدَد</div>' +
        '<div class="inv-sub">فاتورة تجريبية · مفيش دفع حقيقي</div></div>' +
        '<div class="inv-no">' + invoiceNo(order.code) + '<span>' + dayLabelFull(order.placedISO) + '</span></div></div>' +
        '<div class="inv-to">' + (customer ? 'العميل: ' + esc(customer.name) + ' <span dir="ltr">(' + esc(customer.phone) + ')</span><br>' : '') +
        'الوحدة: ' + esc(order.unit) + ' · ' + ZONE[order.zoneId].name + '</div>' +
        '<div class="inv-rows"><div class="inv-row inv-row-head"><span>البند</span><span>الكمية</span><span>الإجمالي</span></div>' + rows + '</div>' +
        '<div class="inv-sum">' +
        '<div><span>الإجمالي</span><strong>' + money(order.total) + '</strong></div>' +
        '<div><span>المدفوع</span><strong>' + money(paidOf(order)) + '</strong></div>' +
        '<div><span>المتبقي</span><strong>' + money(remainingOf(order)) + '</strong></div>' +
        '</div>' +
        '<p class="inv-note">الفاتورة جزء من نموذج تجريبي. مفيش بوابة دفع ومفيش تحصيل حقيقي، والمورد مش ظاهر فيها.</p>' +
        '</div>';
}

function portalOrderCard(order) {
    const paid = paidOf(order);
    const remaining = order.total - paid;
    const status = orderStage(order);
    const step = Math.max(stepIndex(status), 0);
    const open = !!state.openInvoice[order.code];
    const lines = order.lines.map((l) =>
        '<div class="pl"><div><div class="pl-name">' + l.product.name + '</div>' +
        '<div class="pl-sub">' + num(l.qty) + ' ' + l.product.unit + ' × ' + num(l.product.price) + ' ج.م</div></div>' +
        '<span class="pl-total">' + money(l.total) + '</span></div>').join('');
    const stages = order.stages.map((s, i) => stageLine(s, STAGE_PLAN[i])).join('');
    return '<article class="porder">' +
        '<header class="porder-head">' +
        '<div class="porder-id"><div class="porder-code">طلب ' + order.code + '<span class="invoice-no">' + invoiceNo(order.code) + '</span></div>' +
        '<div class="porder-meta">' + esc(order.unit) + ' · ' + ZONE[order.zoneId].name + ' · ' + dayLabel(order.placedISO) + '</div></div>' +
        '<div class="porder-amt"><strong>' + money(order.total) + '</strong><span>متبقي ' + money(remaining) + '</span></div>' +
        '</header>' +
        '<div class="porder-status">' + statusPill(status) +
        '<div class="timeline">' + STATUS_STEPS.map((_, i) => '<i class="' + (i <= step ? 'on' : '') + '"></i>').join('') + '</div></div>' +
        '<div class="porder-lines">' + lines + '</div>' +
        '<div class="porder-money">' +
        '<div><span>إجمالي الطلب</span><strong>' + money(order.total) + '</strong></div>' +
        '<div><span>مدفوع</span><strong class="ok">' + money(paid) + '</strong></div>' +
        '<div><span>متبقي</span><strong class="' + (remaining ? 'due' : '') + '">' + money(remaining) + '</strong></div>' +
        '</div>' +
        '<div class="pay-plan"><div class="pay-plan-head"><span>خطة الدفع</span><span class="hint">ثلاث مراحل</span></div>' + stages + '</div>' +
        '<footer class="porder-foot"><button class="link-btn" data-act="invoice" data-id="' + order.code + '">' + (open ? 'اخفي الفاتورة' : 'اعرض الفاتورة') + '</button></footer>' +
        (open ? invoiceBlock(order) : '') +
        '</article>';
}

function viewPortal() {
    const customer = currentCustomer();
    if (!customer) return viewLogin();
    const orders = portalOrders(customer.id);
    const total = orders.reduce((s, o) => s + o.total, 0);
    const paid = orders.reduce((s, o) => s + paidOf(o), 0);
    const remaining = total - paid;
    const pct = total ? Math.max(2, Math.round((paid / total) * 100)) : 0;
    const groups = unitGroups(orders);
    const unitsTotal = groups.reduce((s, g) => s + g.total, 0) || 1;
    const late = orders.reduce((s, o) => s + o.stages.filter((x) => x.status === 'late').length, 0);

    const unitCards = groups.map((g) => {
        const gRemaining = g.total - g.paid;
        const share = Math.max(3, Math.round((g.total / unitsTotal) * 100));
        return '<article class="unit-card">' +
            '<div class="unit-top"><div><div class="unit-name">' + esc(g.unit) + '</div>' +
            '<div class="unit-sub">' + ordersWord(g.orders.length) + ' · ' + num(g.orders.reduce((s, o) => s + o.lines.length, 0)) + ' بنود</div></div>' +
            '<span class="unit-share">' + share + '% من مصروفك</span></div>' +
            '<div class="unit-bar"><i style="width:' + share + '%"></i></div>' +
            '<div class="unit-stats">' +
            '<div><span>إجمالي</span><strong>' + money(g.total) + '</strong></div>' +
            '<div><span>مدفوع</span><strong class="ok">' + money(g.paid) + '</strong></div>' +
            '<div><span>متبقي</span><strong class="' + (gRemaining ? 'due' : '') + '">' + money(gRemaining) + '</strong></div>' +
            '</div>' +
            '<div class="unit-inv">فواتير: ' + g.orders.map((o) => invoiceNo(o.code)).join(' · ') + '</div>' +
            '</article>';
    }).join('');

    return '<section class="section"><div class="portal-hero">' +
        '<div class="ph-top"><div>' +
        '<span class="eyebrow">حساب العميل</span>' +
        '<h1 class="ph-name">أهلاً، ' + esc(customer.name.split(' ')[0]) + '</h1>' +
        '<div class="ph-sub"><span dir="ltr">' + esc(customer.phone) + '</span> · ' + ordersWord(orders.length) + '</div>' +
        '</div><button class="btn btn-ghost btn-sm" data-act="logout">خروج</button></div>' +
        '<div class="ph-bar"><i style="width:' + pct + '%"></i><span>' + pct + '% مدفوع</span></div>' +
        '<div class="ph-kpis">' +
        '<div><span>إجمالي الطلبات</span><strong>' + money(total) + '</strong></div>' +
        '<div><span>المدفوع</span><strong class="ok">' + money(paid) + '</strong></div>' +
        '<div><span>المتبقي</span><strong class="due">' + money(remaining) + '</strong></div>' +
        '<div><span>مراحل متأخرة</span><strong class="' + (late ? 'late' : '') + '">' + num(late) + '</strong></div>' +
        '</div></div></section>' +

        '<section class="section">' + sectionHead('مصروفك لكل وحدة', groups.length ? unitsWord(groups.length) : 'مفيش') +
        (groups.length ? '<div class="units">' + unitCards + '</div>' : '<div class="empty">لسه مفيش طلبات في حسابك. اطلب من المتجر وسمّي الوحدة، وهتلاقي مصروفها هنا.</div>') +
        '</section>' +

        '<section class="section">' + sectionHead('طلباتي وفواتيري', orders.length ? ordersWord(orders.length) : 'مفيش') +
        (orders.length ? orders.map(portalOrderCard).join('') : '<div class="empty">مفيش طلبات لحد دلوقتي.</div>') +
        '</section>' +

        '<section class="section"><div class="card"><div class="card-head"><h3>اللي بتشوفه انت</h3><span class="hint">دور العميل</span></div>' +
        '<ul class="vis">' +
        '<li>كل طلباتك بإجماليها وفاتورتها</li>' +
        '<li>خطة الدفع: المدفوع والمستحق والمتأخر لكل مرحلة</li>' +
        '<li>مصروفك مجمّع لكل وحدة أو شقة</li>' +
        '<li class="no">اسم المورد اللي بيورّد البند</li>' +
        '<li class="no">اتفاق المورد مع المهندس أو عمولته</li>' +
        '</ul>' +
        '<p class="mini-note">الحساب ده تجريبي وبياناته محفوظة في المتصفح بس. مفيش دفع حقيقي في النموذج.</p>' +
        '</div></section>' +

        nextStep('عايز تطلب تاني؟', 'ارجع للمتجر، اطلب بنود جديدة، وسمّي الوحدة عشان تتحسب في حسابها.', 'store');
}

// ---------------------------------------------------------------- admin

function adminGo() {
    const form = state.adminForm;
    const user = (form.user || '').trim().toLowerCase();
    const password = (form.password || '').trim();
    if (user !== ADMIN_LOGIN.user || password !== ADMIN_LOGIN.password) {
        state.adminError = 'بيانات الإدارة غلط. البيانات التجريبية مكتوبة تحت.';
        render();
        return;
    }
    state.adminSession = true;
    state.adminError = '';
    state.adminForm = { user: '', password: '' };
    save();
    render(true);
}

function adminLogout() {
    state.adminSession = false;
    save();
    setRoute('store');
}

function viewAdminLogin() {
    return '<section class="gate">' +
        '<div class="gate-card">' +
        '<span class="eyebrow">منطقة الإدارة</span>' +
        '<h1 class="gate-title">دخول الإدارة</h1>' +
        '<p class="gate-lead">من هنا بتتعدل بيانات العملاء والطلبات ومراحل الدفع واتفاقات الموردين. الدخول ده منفصل عن مبدّل الأدوار اللي فوق.</p>' +
        '<label class="form-row"><span>اسم المستخدم</span><input class="inp" data-live="adminForm.user" dir="ltr" value="' + esc(state.adminForm.user) + '" placeholder="admin"></label>' +
        '<label class="form-row"><span>كلمة السر</span><input class="inp" type="password" data-live="adminForm.password" value="' + esc(state.adminForm.password) + '" placeholder="••••••"></label>' +
        (state.adminError ? '<p class="err">' + esc(state.adminError) + '</p>' : '') +
        '<button class="btn btn-block" data-act="admin-go">دخول الإدارة</button>' +
        '<div class="creds creds-dark"><div class="creds-head"><span>بيانات الإدارة التجريبية</span><span class="tag">مكتوبة عمدًا</span></div>' +
        '<div class="cred-row"><div><div class="cred-name" dir="ltr">admin</div><div class="cred-line" dir="ltr">midad2026</div></div>' +
        '<button class="btn btn-ghost btn-sm" data-act="fill-admin">استخدم</button></div></div>' +
        '<p class="gate-note">الدخول ده تجريبي ومخزّن في المتصفح، مش نظام صلاحيات حقيقي. <a href="#/store">رجوع للمتجر</a></p>' +
        '</div></section>';
}

function adminCustomerCard(c) {
    const orders = state.orders.filter((o) => o.ownerId === c.id).map(routed);
    const total = orders.reduce((s, o) => s + o.total, 0);
    const paid = orders.reduce((s, o) => s + paidOf(o), 0);
    const units = [...new Set(orders.map((o) => o.unit))];
    return '<div class="adm-card">' +
        '<div class="adm-card-head">' +
        '<div class="adm-who"><span class="avatar avatar-lg">' + esc(c.name.trim().charAt(0)) + '</span>' +
        '<div class="adm-who-fields">' +
        '<input class="inp inp-sm" data-act="set-cust" data-id="' + c.id + '" data-field="name" value="' + esc(c.name) + '" aria-label="اسم العميل">' +
        '<input class="inp inp-sm" data-act="set-cust" data-id="' + c.id + '" data-field="phone" dir="ltr" value="' + esc(c.phone) + '" aria-label="رقم العميل">' +
        '</div></div>' +
        '<div class="adm-figures"><span>' + ordersWord(orders.length) + '</span><span>' + money(total) + '</span>' +
        '<span class="ok">مدفوع ' + money(paid) + '</span><span class="due">متبقي ' + money(total - paid) + '</span></div>' +
        '</div>' +
        '<div class="adm-card-foot"><span class="mini-note">' + (units.length ? 'الوحدات: ' + units.map(esc).join(' · ') : 'مفيش طلبات') + '</span>' +
        '<button class="btn btn-ghost btn-sm" data-act="as-customer" data-id="' + c.id + '">افتح حسابه</button></div>' +
        '</div>';
}

function adminOrderCard(order) {
    const customer = customerById(order.ownerId);
    const lines = order.lines.map((l) =>
        '<div class="adm-line"><span class="adm-line-name">' + l.product.name + ' · ' + num(l.qty) + ' ' + l.product.unit + '</span>' +
        '<select class="select" data-act="set-line" data-id="' + l.key + '" aria-label="حالة البند">' +
        STATUS_STEPS.map((s) => '<option value="' + s.id + '"' + ((state.statuses[l.key] || 'supplier_pending') === s.id ? ' selected' : '') + '>' + s.name + '</option>').join('') +
        '</select></div>').join('');
    const stages = order.stages.map((s, i) => {
        const plan = STAGE_PLAN[i];
        return '<div class="adm-pay"><div class="adm-pay-main"><div class="adm-pay-name">' + plan.name + '</div>' +
            '<div class="adm-pay-amt">' + money(s.amount) + ' · ' + plan.when + '</div></div>' +
            '<div class="seg-mini">' + ['due', 'paid', 'late'].map((k) =>
                '<button data-act="stage" data-id="' + order.code + '" data-stage="' + i + '" data-status="' + k + '" aria-pressed="' + (s.status === k) + '">' + STAGE_STATE[k].name + '</button>').join('') + '</div></div>';
    }).join('');
    const paid = paidOf(order);
    return '<article class="adm-order">' +
        '<header class="adm-order-head"><div>' +
        '<div class="adm-order-code">' + order.code + ' <span class="invoice-no">' + invoiceNo(order.code) + '</span></div>' +
        '<div class="adm-order-meta">' + (customer ? esc(customer.name) : 'زائر') + ' · ' + dayLabel(order.placedISO) + '</div></div>' +
        '<div class="adm-order-amt"><strong>' + money(order.total) + '</strong><span>مدفوع ' + money(paid) + '</span></div></header>' +
        '<div class="adm-field"><span class="adm-label">الوحدة</span>' +
        '<input class="inp inp-sm" data-act="set-unit" data-id="' + order.code + '" value="' + esc(order.unit) + '" aria-label="الوحدة"></div>' +
        '<div class="adm-lines">' + lines + '</div>' +
        '<div class="adm-pays">' + stages + '</div>' +
        '</article>';
}

function adminSupplierCard(s) {
    const comm = CATEGORIES.map((c) =>
        '<label class="adm-comm-cell"><span>' + c.name + '</span>' +
        '<input class="inp inp-sm inp-num" type="number" min="0" step="1" data-act="set-comm" data-id="' + s.id + '" data-cat="' + c.id + '" value="' + s.commission[c.id] + '"></label>').join('');
    const zones = ZONES.map((z) =>
        '<button class="chip chip-xs" data-act="zone-toggle" data-id="' + s.id + '" data-zone="' + z.id + '" aria-pressed="' + s.zones.includes(z.id) + '">' + z.name + '</button>').join('');
    return '<div class="adm-card">' +
        '<div class="adm-card-head">' +
        '<div><h4 class="adm-sup-name">' + s.name + '</h4>' +
        '<div class="mini-note">مخزن ' + ZONE[s.warehouse].name + ' · بيغطي ' + s.zones.length + ' مناطق</div></div>' +
        '<label class="adm-lead"><span>التوريد (أيام)</span>' +
        '<input class="inp inp-sm inp-num" type="number" min="1" max="10" data-act="set-lead" data-id="' + s.id + '" value="' + s.leadDays + '"></label>' +
        '</div>' +
        '<div class="adm-zones">' + zones + '</div>' +
        '<div class="adm-comm-head">اتفاق العمولة لكل وحدة (ج.م)</div>' +
        '<div class="adm-comm-grid">' + comm + '</div>' +
        '</div>';
}

function viewAdmin() {
    if (!state.adminSession) return viewAdminLogin();
    const orders = state.orders.map(routed);
    const sales = orders.reduce((s, o) => s + o.total, 0);
    const paid = orders.reduce((s, o) => s + paidOf(o), 0);

    return '<section class="section"><div class="admin-top">' +
        '<div><div class="admin-kicker">لوحة الإدارة</div>' +
        '<h1 class="admin-title">' + ADMIN_LOGIN.name + '</h1>' +
        '<div class="admin-sub">أي تعديل هنا بيتحفظ على طول وبيبان في حساب العميل ولوحة المهندس.</div></div>' +
        '<div class="admin-actions">' +
        '<button class="btn btn-ghost btn-sm" data-act="reset">' + (state.confirmReset ? 'متأكد؟ اضغط تاني' : 'إعادة ضبط النموذج') + '</button>' +
        '<button class="btn btn-ghost btn-sm" data-act="admin-logout">خروج</button>' +
        '</div></div>' +
        '<div class="kpis" style="margin-top:14px">' +
        '<div class="kpi"><div class="kpi-label">عملاء</div><div class="kpi-value">' + num(state.customers.length) + '</div></div>' +
        '<div class="kpi"><div class="kpi-label">طلبات</div><div class="kpi-value">' + num(orders.length) + '</div></div>' +
        '<div class="kpi"><div class="kpi-label">إجمالي المبيعات</div><div class="kpi-value">' + money(sales) + '</div><div class="kpi-sub">محصّل ' + money(paid) + '</div></div>' +
        '<div class="kpi"><div class="kpi-label">متبقي على العملاء</div><div class="kpi-value">' + money(sales - paid) + '</div></div>' +
        '</div></section>' +

        '<div class="adm-nav">' +
        '<button data-act="jump" data-id="adm-customers">العملاء</button>' +
        '<button data-act="jump" data-id="adm-orders">الطلبات والدفع</button>' +
        '<button data-act="jump" data-id="adm-suppliers">الموردين والاتفاقات</button>' +
        '</div>' +

        '<section class="section" id="adm-customers">' + sectionHead('العملاء', num(state.customers.length) + ' حسابات') +
        '<div class="adm-list">' + state.customers.map(adminCustomerCard).join('') + '</div></section>' +

        '<section class="section" id="adm-orders">' + sectionHead('الطلبات ومراحل الدفع', ordersWord(orders.length)) +
        '<p class="mini-note" style="margin:-4px 2px 10px">غيّر حالة مرحلة دفع أو حالة بند، والتغيير بيظهر فورًا في حساب العميل.</p>' +
        orders.map(adminOrderCard).join('') + '</section>' +

        '<section class="section" id="adm-suppliers">' + sectionHead('الموردين والاتفاقات', 'العمولة لكل وحدة') +
        '<p class="mini-note" style="margin:-4px 2px 10px">تعديل العمولة أو مدة التوريد أو المناطق بيعيد حساب التوزيع في لوحة المهندس على طول.</p>' +
        '<div class="adm-list">' + state.suppliers.map(adminSupplierCard).join('') + '</div></section>' +

        '<section class="section"><div class="card">' +
        '<div class="card-head"><h3>حدود النموذج</h3><span class="hint">اقراها قبل أي عرض</span></div>' +
        '<ul class="vis">' +
        '<li>البيانات كلها في متصفحك، وبتترجع لحالتها الأصلية بزر إعادة الضبط</li>' +
        '<li class="no">مفيش صلاحيات حقيقية ولا تشفير ولا سيرفر</li>' +
        '<li class="no">مفيش بوابة دفع ولا تحصيل حقيقي</li>' +
        '<li class="no">لوحة الإدارة شايفة المورد والعميل مع بعض، ودور المورد والعميل مش شايفين بعض</li>' +
        '</ul></div></section>';
}

// ---------------------------------------------------------------- actions and render

function placeOrder() {
    const lines = Object.entries(state.cart).map(([productId, qty]) => ({ productId, qty: Number(qty) }));
    if (!lines.length) return;
    const unit = (state.unitDraft || '').trim() || NO_UNIT;
    const customer = currentCustomer();
    const code = 'T-' + state.nextCode++;
    const placedISO = new Date().toISOString();
    state.orders.unshift({
        code,
        ownerId: customer ? customer.id : null,
        unit,
        zoneId: state.zoneId,
        speedId: state.speedId,
        placedISO,
        placedAt: 'النهاردة',
        lines,
        stages: buildStages(orderTotal(lines), placedISO, ['due', 'due', 'due']),
    });
    lines.forEach((_, i) => { state.statuses[code + '-' + i] = 'supplier_pending'; });
    state.lastOrder = code;
    state.cart = {};
    state.unitDraft = '';
    save();
}

function advance(key, to) {
    state.statuses[key] = to;
}

function onClick(event) {
    const el = event.target.closest('[data-act]');
    if (!el) return;
    const act = el.dataset.act;
    const id = el.dataset.id;

    if (act === 'go') { setRoute(id); return; }
    if (act === 'add') { state.cart[id] = (state.cart[id] || 0) + 1; render(); return; }
    if (act === 'inc') { state.cart[id] = (state.cart[id] || 0) + 1; render(); return; }
    if (act === 'dec') {
        state.cart[id] = (state.cart[id] || 0) - 1;
        if (state.cart[id] <= 0) delete state.cart[id];
        render();
        return;
    }
    if (act === 'cat') { state.category = id; render(); return; }
    if (act === 'zone') { state.zoneId = id; render(); return; }
    if (act === 'speed') { state.speedId = id; render(); return; }
    if (act === 'place') { placeOrder(); render(true); return; }
    if (act === 'sup') { state.supplierId = id; render(true); return; }
    if (act === 'ready') { advance(id, 'ready'); render(); return; }
    if (act === 'pickup') { advance(id, 'collected'); render(); return; }
    if (act === 'deliver') { advance(id, 'delivered'); render(); return; }
    if (act === 'routing') { state.openRouting[id] = !state.openRouting[id]; render(); return; }

    if (act === 'auth-mode') { state.authMode = id; state.authError = ''; render(); return; }
    if (act === 'fill') { fillDemo(id); return; }
    if (act === 'auth-go') { authGo(); return; }
    if (act === 'logout') { logout(); return; }
    if (act === 'invoice') { state.openInvoice[id] = !state.openInvoice[id]; render(false, true); return; }
    if (act === 'admin-go') { adminGo(); return; }
    if (act === 'fill-admin') { state.adminForm = { user: ADMIN_LOGIN.user, password: ADMIN_LOGIN.password }; render(); return; }
    if (act === 'admin-logout') { adminLogout(); return; }
    if (act === 'as-customer') {
        if (!customerById(id)) return;
        state.session = id;
        save();
        setRoute('portal');
        return;
    }
    if (act === 'stage') {
        const order = state.orders.find((o) => o.code === id);
        const index = Number(el.dataset.stage);
        const status = el.dataset.status;
        if (order && order.stages[index] && STAGE_STATE[status]) {
            order.stages[index].status = status;
            save();
            render(false, true);
        }
        return;
    }
    if (act === 'zone-toggle') {
        const supplier = state.suppliers.find((s) => s.id === id);
        const zone = el.dataset.zone;
        if (!supplier) return;
        supplier.zones = supplier.zones.includes(zone)
            ? supplier.zones.filter((z) => z !== zone)
            : supplier.zones.concat(zone);
        save();
        render(false, true);
        return;
    }
    if (act === 'jump') {
        const target = document.getElementById(id);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
    }
    if (act === 'reset') {
        if (!state.confirmReset) { state.confirmReset = true; render(false, true); return; }
        resetDemo();
        render(true);
        return;
    }
}

function onChange(event) {
    const el = event.target.closest('[data-act]');
    if (!el) return;
    const act = el.dataset.act;
    const id = el.dataset.id;
    const value = el.value;

    if (act === 'set-cust') {
        const customer = customerById(id);
        if (!customer) return;
        customer[el.dataset.field] = String(value).trim();
        save();
        render(false, true);
        return;
    }
    if (act === 'set-unit') {
        const order = state.orders.find((o) => o.code === id);
        if (!order) return;
        order.unit = String(value).trim() || NO_UNIT;
        save();
        render(false, true);
        return;
    }
    if (act === 'set-line') {
        state.statuses[id] = value;
        save();
        render(false, true);
        return;
    }
    if (act === 'set-lead') {
        const supplier = state.suppliers.find((s) => s.id === id);
        if (!supplier) return;
        supplier.leadDays = Math.min(10, Math.max(1, parseInt(value, 10) || supplier.leadDays));
        save();
        render(false, true);
        return;
    }
    if (act === 'set-comm') {
        const supplier = state.suppliers.find((s) => s.id === id);
        if (!supplier) return;
        supplier.commission[el.dataset.cat] = Math.max(0, parseInt(value, 10) || 0);
        save();
        render(false, true);
    }
}

function setDeep(path, value) {
    const parts = path.split('.');
    let node = state;
    for (let i = 0; i < parts.length - 1; i += 1) node = node[parts[i]];
    node[parts[parts.length - 1]] = value;
}

function onInput(event) {
    const el = event.target.closest('[data-live]');
    if (!el) return;
    setDeep(el.dataset.live, el.value);
}

function routeFromHash() {
    const id = (location.hash || '').replace(/^#\/?/, '');
    return ALL_ROUTES.includes(id) ? id : 'store';
}

function setRoute(id) {
    if (id === 'portal' && !currentCustomer()) id = 'login';
    if (state.route === id) { render(true); return; }
    state.route = id;
    if (location.hash !== '#/' + id) {
        location.hash = '#/' + id;
    } else {
        render(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function render(animate, keepScroll) {
    const y = keepScroll ? window.scrollY : 0;
    const customer = currentCustomer();
    const nav = ROUTES.concat(customer ? [{ id: 'portal', name: 'حسابي' }] : []);

    const tabs = document.getElementById('tabs');
    tabs.dataset.count = String(nav.length);
    tabs.innerHTML = nav.map((r) => {
        const count = tabCount(r.id);
        return '<button class="tab" role="tab" aria-selected="' + (r.id === state.route) + '" data-act="go" data-id="' + r.id + '">' +
            r.name + (count ? ' <span class="count">' + count + '</span>' : '') + '</button>';
    }).join('');

    const authRoute = state.route === 'login' || state.route === 'admin';
    tabs.classList.toggle('hidden', authRoute);
    const note = document.getElementById('tabsNote');
    if (note) note.classList.toggle('hidden', authRoute);

    const account = document.getElementById('account');
    if (account) {
        account.innerHTML = customer
            ? '<a class="acct" href="#/portal"><span class="avatar">' + esc(customer.name.trim().charAt(0)) + '</span><span class="acct-name">' + esc(customer.name.split(' ')[0]) + '</span></a>'
            : '<a class="acct" href="#/login">دخول العميل</a>';
    }

    const view = document.getElementById('view');
    view.innerHTML =
        state.route === 'supplier' ? viewSupplier() :
        state.route === 'engineer' ? viewEngineer() :
        state.route === 'courier' ? viewCourier() :
        state.route === 'login' ? viewLogin() :
        state.route === 'portal' ? viewPortal() :
        state.route === 'admin' ? viewAdmin() :
        viewStore();
    view.dataset.anim = animate ? '1' : '0';
    if (keepScroll) window.scrollTo(0, y);
}

document.addEventListener('click', onClick);
document.addEventListener('change', onChange);
document.addEventListener('input', onInput);

window.addEventListener('hashchange', () => {
    state.route = routeFromHash();
    if (state.route === 'portal' && !currentCustomer()) state.route = 'login';
    if (state.route === 'login' && currentCustomer()) state.route = 'portal';
    render(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

state.route = routeFromHash();
if (state.route === 'portal' && !currentCustomer()) state.route = 'login';
render(false);
