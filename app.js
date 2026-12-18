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
        zones: ['nasr', 'heliopolis', 'tagamoa'], leadDays: 2,
        commission: { tiles: 22, paint: 95, sanitary: 180, doors: 300, marble: 45, gypsum: 16, lighting: 14 },
        stock: { t1: 420, t2: 150, t3: 200, p1: 40, p2: 18, p3: 0, s1: 18, s2: 9, d1: 6, d2: 4, m1: 0, m2: 0, g1: 320, g2: 400, l1: 0, l2: 30 },
    },
    {
        id: 'nile', name: 'النيل لمواد البناء', warehouse: 'maadi',
        zones: ['maadi', 'nasr', 'mohandessin'], leadDays: 3,
        commission: { tiles: 16, paint: 130, sanitary: 140, doors: 340, marble: 58, gypsum: 12, lighting: 16 },
        stock: { t1: 260, t2: 0, t3: 140, p1: 25, p2: 12, p3: 20, s1: 0, s2: 6, d1: 9, d2: 0, m1: 80, m2: 45, g1: 0, g2: 150, l1: 120, l2: 18 },
    },
    {
        id: 'safa', name: 'الصفا للدهانات والأدوات', warehouse: 'nasr',
        zones: ['nasr', 'zayed', 'tagamoa', 'mohandessin'], leadDays: 1,
        commission: { tiles: 12, paint: 150, sanitary: 160, doors: 220, marble: 40, gypsum: 14, lighting: 18 },
        stock: { t1: 0, t2: 90, t3: 60, p1: 80, p2: 30, p3: 45, s1: 22, s2: 0, d1: 0, d2: 0, m1: 0, m2: 0, g1: 90, g2: 120, l1: 200, l2: 24 },
    },
    {
        id: 'motaheda', name: 'المتحدة للتشطيبات', warehouse: 'tagamoa',
        zones: ['maadi', 'zayed', 'tagamoa', 'mohandessin'], leadDays: 4,
        commission: { tiles: 24, paint: 85, sanitary: 200, doors: 380, marble: 52, gypsum: 15, lighting: 11 },
        stock: { t1: 600, t2: 220, t3: 0, p1: 0, p2: 22, p3: 10, s1: 30, s2: 14, d1: 12, d2: 8, m1: 120, m2: 60, g1: 0, g2: 0, l1: 0, l2: 40 },
    },
    {
        id: 'ahram', name: 'الأهرام للرخام والجرانيت', warehouse: 'maadi',
        zones: ['maadi', 'nasr', 'zayed'], leadDays: 2,
        commission: { tiles: 18, paint: 60, sanitary: 110, doors: 200, marble: 75, gypsum: 10, lighting: 9 },
        stock: { t1: 180, t2: 0, t3: 90, p1: 0, p2: 0, p3: 0, s1: 0, s2: 0, d1: 0, d2: 0, m1: 240, m2: 150, g1: 0, g2: 0, l1: 0, l2: 0 },
    },
    {
        id: 'sharq', name: 'الشرق للأبواب والجبس', warehouse: 'nasr',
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

const SEED_ORDERS = [
    {
        code: 'T-1041', zoneId: 'maadi', speedId: 'normal', placedAt: 'النهاردة 10:15 ص',
        lines: [{ productId: 'm1', qty: 45 }, { productId: 'p1', qty: 6 }, { productId: 'l1', qty: 24 }],
    },
    {
        code: 'T-1042', zoneId: 'tagamoa', speedId: 'fast', placedAt: 'النهاردة 12:40 م',
        lines: [{ productId: 't1', qty: 60 }, { productId: 's1', qty: 4 }, { productId: 'd1', qty: 3 }],
    },
];

const SEED_STATUSES = {
    'T-1041-0': 'collected', 'T-1041-1': 'ready', 'T-1041-2': 'supplier_pending',
    'T-1042-0': 'supplier_pending', 'T-1042-1': 'supplier_pending', 'T-1042-2': 'supplier_pending',
};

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

// ---------------------------------------------------------------- routing

// The whole product is this function: exclude suppliers that cannot cover the
// line, then take the one whose agreement pays the engineer the most.
function routeLine(order, line) {
    const product = PRODUCT[line.productId];
    const maxLead = SPEED[order.speedId].maxLeadDays;

    const candidates = SUPPLIERS.map((supplier) => {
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

const state = {
    route: 'store',
    cart: {},
    category: 'all',
    zoneId: 'nasr',
    speedId: 'normal',
    supplierId: 'rowad',
    orders: SEED_ORDERS.map((o) => ({ ...o })),
    statuses: { ...SEED_STATUSES },
    lastOrder: null,
    openRouting: {},
    nextCode: 1043,
};

const ROUTES = [
    { id: 'store', name: 'المتجر' },
    { id: 'supplier', name: 'المورد' },
    { id: 'engineer', name: 'المهندس' },
    { id: 'courier', name: 'الدليفري' },
];

const cartCount = () => Object.values(state.cart).reduce((a, b) => a + b, 0);

function tabCount(route) {
    if (route === 'store') return cartCount() || '';
    if (route === 'supplier') return supplierLines(state.supplierId).length || '';
    if (route === 'engineer') return state.orders.length;
    if (route === 'courier') return courierTrips().filter((t) => t.status === 'ready').length || '';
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
        '<span class="eyebrow">توريد من غير وسيط</span>' +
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
        '<div class="timeline"><i class="on"></i><i></i><i></i><i></i></div>' +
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
        (lines.length ? '<div class="sum">' +
            '<div class="sum-row"><span>قيمة البنود</span><strong>' + money(total) + '</strong></div>' +
            '<div class="sum-row"><span>التوريد</span><strong>' + SPEED[state.speedId].name + '</strong></div>' +
            '<div class="sum-total"><span>الإجمالي</span><strong>' + money(total) + '</strong></div>' +
            '</div><div style="margin-top:14px"><button class="btn btn-block" data-act="place">تأكيد الطلب</button></div>' +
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
    const supplier = SUPPLIER[state.supplierId];
    const mine = supplierLines(supplier.id);
    const open = mine.filter((l) => state.statuses[l.key] === 'supplier_pending').length;

    const cards = SUPPLIERS.map((s) =>
        '<button class="sup-card" data-act="sup" data-id="' + s.id + '" aria-pressed="' + (s.id === supplier.id) + '">' +
        '<div class="sup-name">' + s.name + '</div>' +
        '<div class="sup-meta">' + s.zones.length + ' مناطق · توريد ' + days(s.leadDays) + '</div></button>').join('');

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
        '<div class="sup-row">' + cards + '</div></section>' +

        '<section class="section"><div class="card">' +
        '<div class="card-head"><h3>' + supplier.name + '</h3><span class="hint">مخزن ' + ZONE[supplier.warehouse].name + '</span></div>' +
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

// ---------------------------------------------------------------- actions and render

function placeOrder() {
    const lines = Object.entries(state.cart).map(([productId, qty]) => ({ productId, qty: Number(qty) }));
    if (!lines.length) return;
    const code = 'T-' + state.nextCode++;
    state.orders.unshift({ code, zoneId: state.zoneId, speedId: state.speedId, placedAt: 'دلوقتي', lines });
    lines.forEach((_, i) => { state.statuses[code + '-' + i] = 'supplier_pending'; });
    state.lastOrder = code;
    state.cart = {};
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
}

function routeFromHash() {
    const id = (location.hash || '').replace(/^#\/?/, '');
    return ROUTES.some((r) => r.id === id) ? id : 'store';
}

function setRoute(id) {
    if (state.route === id) { render(true); return; }
    state.route = id;
    if (location.hash !== '#/' + id) {
        location.hash = '#/' + id;
    } else {
        render(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function render(animate) {
    const tabs = document.getElementById('tabs');
    tabs.innerHTML = ROUTES.map((r) => {
        const count = tabCount(r.id);
        return '<button class="tab" role="tab" aria-selected="' + (r.id === state.route) + '" data-act="go" data-id="' + r.id + '">' +
            r.name + (count ? ' <span class="count">' + count + '</span>' : '') + '</button>';
    }).join('');

    const view = document.getElementById('view');
    view.innerHTML =
        state.route === 'store' ? viewStore() :
        state.route === 'supplier' ? viewSupplier() :
        state.route === 'engineer' ? viewEngineer() :
        viewCourier();
    view.dataset.anim = animate ? '1' : '0';
}

document.addEventListener('click', onClick);
window.addEventListener('hashchange', () => {
    state.route = routeFromHash();
    render(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

state.route = routeFromHash();
render(false);
