(()=>{
let a = [
    { id: "all", label: "Все" },
    { id: "bento", label: "Бенто в наличии" },
    { id: "pastries", label: "Пирожные и Макаронс" },
    { id: "bakery", label: "Печенье и Выпечка" },
    { id: "cheesecakes", label: "Чизкейки" },
    { id: "drinks", label: "Напитки и Кофе" },
  ],
  i = [
    {
      id: "bento-raspberry-cloud",
      name: "Бенто \xabМалиновый бархат\xbb",
      category: "bento",
      price: 1550,
      weightOrVolume: "420 г",
      shortDescription: "Ванильный бисквит, маскарпоне и спелая малина",
      fullDescription:
        "Готовый бенто-торт в нежном кремовом покрытии с ягодным конфи и воздушным крем-чизом на сливочном маскарпоне. Упакован в ланч-бокс с атласной лентой, деревянной ложкой и свечкой.",
      ingredients:
        "Сливки 33%, сыр маскарпоне, пшеничная мука высшего сорта, фермерские яйца, сахар тростниковый, свежая малина, бурбонская ваниль, сливочное масло 82,5%.",
      allergens: ["Молочные продукты", "Яйца", "Глютен"],
      storageNote:
        "Готов к выдаче сегодня \xb7 Хранить при +2…+6 \xb0C до 48 часов",
      badge: "Готов сегодня",
      artwork: "bento-berry",
    },
    {
      id: "bento-vanilla-pistachio",
      name: "Бенто \xabФисташка и пломбир\xbb",
      category: "bento",
      price: 1650,
      weightOrVolume: "420 г",
      shortDescription: "Фисташковый бисквит и ганаш на белом шоколаде",
      fullDescription:
        "Бархатистый фисташковый бисквит с прослойкой из пралине и невесомого ганаша на белом шоколаде Callebaut. Идеальный подарок на 1–2 персоны без ожидания предзаказа.",
      ingredients:
        "Сицилийская фисташковая паста, белый шоколад 28%, сливки 33%, творожный сыр, яйца, мука миндальная и пшеничная, тростниковый сахар.",
      allergens: ["Орехи", "Молочные продукты", "Яйца", "Глютен"],
      storageNote:
        "Готов к выдаче сегодня \xb7 Хранить при +2…+6 \xb0C до 48 часов",
      badge: "Хит витрины",
      artwork: "bento-vanilla",
    },
    {
      id: "macaron-coffret-6",
      name: "Сет макаронс \xabПариж\xbb (6 шт.)",
      category: "pastries",
      price: 1180,
      weightOrVolume: "180 г",
      shortDescription: "Фисташка, малина, карамель и ванильный ганаш",
      fullDescription:
        "Шесть фирменных французских миндальных пирожных в подарочной шкатулке: сочный ганаш на бельгийском шоколаде и натуральные фруктовые пюре.",
      ingredients:
        "Миндальная мука тонкого помола, сахарная пудра, альбумин, сливки 33%, белый и тёмный шоколад, пюре малины, фисташковая паста, морская соль флёр-де-сель.",
      allergens: [
        "Орехи (миндаль, фисташка)",
        "Яйца",
        "Молочные продукты",
      ],
      storageNote: "Без глютена \xb7 Хранить при +2…+6 \xb0C до 5 суток",
      badge: "Без глютена",
      artwork: "macaron-box",
    },
    {
      id: "eclair-pistachio-gold",
      name: "Эклер \xabФисташка и золото\xbb",
      category: "pastries",
      price: 490,
      weightOrVolume: "115 г",
      shortDescription: "Тесто шу, крем дипломат и сицилийская фисташка",
      fullDescription:
        "Хрустящая заварная основа с кракелином, наполненная до краёв бархатным фисташковым кремом дипломат. Покрыт зеркальной глазурью и лепестками жареной фисташки.",
      ingredients:
        "Сливочное масло 82,5%, молоко, мука пшеничная, яйца, паста из сицилийской фисташки, белый шоколад, стручок ванили, дроблёная фисташка.",
      allergens: ["Глютен", "Молочные продукты", "Яйца", "Орехи"],
      storageNote:
        "Выпечка сегодняшнего утра \xb7 Употребить в течение 24 часов",
      artwork: "eclair-pistachio",
    },
    {
      id: "tartlet-raspberry-champagne",
      name: "Тарталетка \xabМалина-шампань\xbb",
      category: "pastries",
      price: 540,
      weightOrVolume: "125 г",
      shortDescription: "Миндальное сабле, лимонный курд и свежие ягоды",
      fullDescription:
        "Тонкая хрустящая корзинка из миндального песочного теста сабле с лёгким заварным муссом шампань, малиновым кули в центре и короной из отборной свежей малины.",
      ingredients:
        "Мука пшеничная и миндальная, масло сливочное, свежая малина, сок и цедра лимона, сливки 33%, белый шоколад, желатин.",
      allergens: ["Глютен", "Молочные продукты", "Орехи", "Яйца"],
      storageNote:
        "Ручная сборка \xb7 Хранить при +2…+6 \xb0C до 24 часов",
      badge: "Шеф-десерт",
      artwork: "tart-raspberry",
    },
    {
      id: "croissant-almond-double",
      name: "Миндальный круассан",
      category: "bakery",
      price: 420,
      weightOrVolume: "145 г",
      shortDescription: "Слоёное тесто AOP, франжипан и лепестки миндаля",
      fullDescription:
        "27 воздушных слоёв на французском сливочном масле, пропитанных ванильным сиропом, с щедрой начинкой из миндального крема франжипан и хрустящей корочкой.",
      ingredients:
        "Мука пшеничная высшего сорта, сливочное масло AOP 84%, миндальная мука, сахар, яйца, молоко, миндальные лепестки, ванильный экстракт.",
      allergens: [
        "Глютен",
        "Молочные продукты",
        "Яйца",
        "Орехи (миндаль)",
      ],
      storageNote:
        "Утренняя выпечка \xb7 Разогреть 2 мин при 160 \xb0C перед подачей",
      badge: "Тёплая партия",
      artwork: "croissant-almond",
    },
    {
      id: "cookie-valrhona-salt",
      name: "Кукис \xabValrhona и соль\xbb",
      category: "bakery",
      price: 360,
      weightOrVolume: "110 г",
      shortDescription: "Тягучий центр, тёмный шоколад 70% и соль",
      fullDescription:
        "Толстое нью-йоркское печенье с хрустящими карамелизированными краями, нежной расплавленной серединой и крупными каплями тёмного шоколада 70% с хлопьями морской соли.",
      ingredients:
        "Тёмный шоколад Valrhona 70%, сливочное масло, коричневый тростниковый сахар мусковадо, мука пшеничная, яйцо, какао-порошок, соль флёр-де-сель.",
      allergens: ["Глютен", "Молочные продукты", "Яйца"],
      storageNote: "Идеально к эспрессо \xb7 Срок хранения 5 суток",
      artwork: "cookie-choc",
    },
    {
      id: "canele-bordeaux-duo",
      name: "Канеле де Бордо (2 шт.)",
      category: "bakery",
      price: 460,
      weightOrVolume: "130 г",
      shortDescription: "Карамельная корочка и заварной ванильный центр",
      fullDescription:
        "Два аутентичных французских канеле, выпеченных в медных формах с пчелиным воском: глубокий карамельно-ромовый аромат снаружи и шёлковый ванильный крем внутри.",
      ingredients:
        "Молоко цельное, сахар, мука пшеничная, желтки фермерских яиц, сливочное масло, натуральная ваниль Бурбон, выдержанный тёмный ром.",
      allergens: ["Глютен", "Молочные продукты", "Яйца"],
      storageNote: "Выпечено в медных формах \xb7 Лучше в день покупки",
      artwork: "canele-duo",
    },
    {
      id: "cheesecake-san-sebastian",
      name: "Чизкейк \xabСан-Себастьян\xbb",
      category: "cheesecakes",
      price: 590,
      weightOrVolume: "190 г",
      shortDescription: "Нежная тающая середина и жжёная карамель",
      fullDescription:
        "Фирменный обожжённый баскский чизкейк с шёлковой, почти муссовой текстурой в центре и тонким вкусом жжёной карамели.",
      ingredients:
        "Творожный сливочный сыр, сливки 33%, фермерские яйца, сахар мелкий, кукурузный крахмал, семена мадагаскарской ванили.",
      allergens: ["Молочные продукты", "Яйца"],
      storageNote: "Без глютена \xb7 Хранить при +2…+6 \xb0C до 72 часов",
      badge: "Хит",
      artwork: "cheesecake-basque",
    },
    {
      id: "cheesecake-berry-velvet",
      name: "Чизкейк \xabЛесные ягоды\xbb",
      category: "cheesecakes",
      price: 620,
      weightOrVolume: "185 г",
      shortDescription: "Сливочный крем-чиз и конфи из диких ягод",
      fullDescription:
        "Нежнейший сливочный чизкейк холодного приготовления на хрустящей основе из миндального печенья, покрытый слоем пюре из дикой черники, ежевики и малины.",
      ingredients:
        "Сыр творожный, сливки 33%, песочное печенье сабле, масло сливочное, черника, малина, ежевика, тростниковый сахар, сок лимона.",
      allergens: ["Молочные продукты", "Глютен", "Орехи"],
      storageNote: "Хранить при +2…+6 \xb0C до 48 часов",
      artwork: "cheesecake-berry",
    },
    {
      id: "coffee-salted-caramel-latte",
      name: "Раф \xabСолёная карамель\xbb",
      category: "drinks",
      price: 390,
      weightOrVolume: "300 мл",
      shortDescription: "Эспрессо Эфиопия, сливки, карамель и бобы тонка",
      fullDescription:
        "Шелковистый авторский раф на свежей арабике Эфиопия Иргачефф со сливками, пряными нотами бобов тонка и тягучей домашней карамелью с щепоткой морской соли.",
      ingredients:
        "Эспрессо 100% арабика (спешелти обжарка), сливки 10%, молоко, домашняя солёная карамель, экстракт бобов тонка.",
      allergens: ["Молочные продукты"],
      storageNote: "Готовим к моменту выдачи или доставки",
      badge: "Спешелти",
      artwork: "coffee-latte",
    },
    {
      id: "matcha-strawberry-iced",
      name: "Айс-матча \xabКлубника\xbb",
      category: "drinks",
      price: 440,
      weightOrVolume: "320 мл",
      shortDescription: "Матча Удзи, миндальное молоко и клубничное кули",
      fullDescription:
        "Слоистый освежающий напиток из церемониальной японской матчи первого сбора, нежного миндального молока и авторского клубничного кули со льдом.",
      ingredients:
        "Церемониальный зелёный чай матча (Удзи, Япония), миндальное молоко, клубничное пюре без сахара, лёд, сироп агавы.",
      allergens: ["Орехи (миндаль)"],
      storageNote: "На растительном молоке \xb7 Готовим перед отправкой",
      badge: "Vegan",
      artwork: "matcha-iced",
    },
    {
      id: "espresso-tonic-yuzu",
      name: "Эспрессо-тоник \xabЮдзу\xbb",
      category: "drinks",
      price: 380,
      weightOrVolume: "280 мл",
      shortDescription: "Арабика Кения, крафтовый тоник и цитрус юдзу",
      fullDescription:
        "Игристый бодрящий микс яркой кенийской арабики, сухого ботанического тоника и кисло-сладкого японского цитруса юдзу с веточкой свежего розмарина.",
      ingredients:
        "Двойной эспрессо Кения, крафтовый тоник, сок и цедра юдзу, лёд, свежий розмарин.",
      allergens: [],
      storageNote:
        "Освежающий тонизирующий напиток \xb7 Подаётся со льдом",
      artwork: "espresso-tonic",
    },
  ],
  n = {
    brand: {
      name: "Твоя Кондитерская",
      tagline: "Собери свой идеальный торт",
      accentColor: "#111111",
    },
    limits: {
      inscriptionMaxLength: 25,
      nameMinLength: 2,
      nameMaxLength: 60,
      contactMaxLength: 80,
      commentMaxLength: 400,
    },
    tiers: [
      {
        id: "bento",
        name: "Бенто-торт",
        shortName: "Бенто",
        weight: "400 г",
        weightGrams: 400,
        price: 1500,
        layers: 1,
        scale: 0.72,
        servings: "1–2 порции",
      },
      {
        id: "classic",
        name: "1 ярус",
        shortName: "1 ярус",
        weight: "1.5 кг",
        weightGrams: 1500,
        price: 3200,
        layers: 1,
        scale: 1,
        servings: "6–8 порций",
      },
      {
        id: "festive",
        name: "2 яруса",
        shortName: "2 яруса",
        weight: "3.5 кг",
        weightGrams: 3500,
        price: 7500,
        layers: 2,
        scale: 1.15,
        servings: "15–18 порций",
      },
    ],
    coatings: [
      {
        id: "white",
        name: "Белый пломбир",
        shortName: "Белый",
        hex: "#FFFDF9",
        highlightHex: "#FFFFFF",
        shadowHex: "#F3ECE1",
        deepShadowHex: "#E5DACB",
        borderHex: "#E7E0D6",
        isDark: !1,
        inscriptionHex: "#3E2723",
      },
      {
        id: "pink",
        name: "Нежно-розовый",
        shortName: "Розовый",
        hex: "#FBCFE8",
        highlightHex: "#FCE7F3",
        shadowHex: "#F4A9CE",
        deepShadowHex: "#E484B3",
        borderHex: "#F9A8D4",
        isDark: !1,
        inscriptionHex: "#3E2723",
      },
      {
        id: "pistachio",
        name: "Фисташковый",
        shortName: "Фисташка",
        hex: "#D9F99D",
        highlightHex: "#ECFCCB",
        shadowHex: "#B7E070",
        deepShadowHex: "#94C447",
        borderHex: "#BEF264",
        isDark: !1,
        inscriptionHex: "#3E2723",
      },
      {
        id: "chocolate",
        name: "Шоколадный",
        shortName: "Шоколад",
        hex: "#5C3A21",
        highlightHex: "#7A5033",
        shadowHex: "#432815",
        deepShadowHex: "#2E1A0C",
        borderHex: "#432815",
        isDark: !0,
        inscriptionHex: "#FFFDF9",
      },
      {
        id: "red-velvet",
        name: "Красный бархат",
        shortName: "Бархат",
        hex: "#9F1239",
        highlightHex: "#BE123C",
        shadowHex: "#7C0D2C",
        deepShadowHex: "#59071E",
        borderHex: "#881337",
        isDark: !0,
        inscriptionHex: "#FFFDF9",
      },
    ],
    fillings: [
      {
        id: "strawberry",
        name: "Клубника-сливки",
        description:
          "Ванильный бисквит, сливочный крем, клубничное конфи",
        price: 0,
        dotHex: "#FB7185",
        spongeHex: "#FDE6B8",
        spongeShadeHex: "#F3CF8A",
        creamHex: "#FFFDF9",
        accentLayerHex: "#E11D48",
        textureType: "strawberry",
      },
      {
        id: "snickers",
        name: "Сникерс",
        description:
          "Шоколадный бисквит, солёная карамель и жареный арахис",
        price: 300,
        dotHex: "#854D0E",
        spongeHex: "#4A2C18",
        spongeShadeHex: "#331C0E",
        creamHex: "#E7D3BC",
        accentLayerHex: "#C27824",
        textureType: "snickers",
      },
      {
        id: "mango",
        name: "Манго-маракуйя",
        description:
          "Воздушный бисквит, кули маракуйя и мусс из спелого манго",
        price: 400,
        dotHex: "#F59E0B",
        spongeHex: "#FBE5A4",
        spongeShadeHex: "#EECA6B",
        creamHex: "#FDE047",
        accentLayerHex: "#EA580C",
        textureType: "mango",
      },
      {
        id: "red-velvet",
        name: "Красный бархат",
        description:
          "Влажный бархатный корж с нежным крем-чизом на сливках",
        price: 200,
        dotHex: "#BE123C",
        spongeHex: "#9F1239",
        spongeShadeHex: "#7A0B2B",
        creamHex: "#FFFDF9",
        accentLayerHex: "#F9FAFB",
        textureType: "red-velvet",
      },
    ],
    decors: [
      { id: "berries", name: "Свежие ягоды", price: 500, icon: "cherry" },
      {
        id: "drips",
        name: "Шоколадные подтеки",
        price: 300,
        icon: "droplets",
      },
      {
        id: "gold-leaf",
        name: "Золотая поталь",
        price: 250,
        icon: "sparkles",
      },
      {
        id: "topper",
        name: "Акриловый топпер",
        price: 350,
        icon: "crown",
      },
    ],
    legal: {
      ownerName: "ИП Иванов И.И.",
      inn: "720300000000",
      city: "Тюмень",
      email: "orders@tvoya-konditerskaya.ru",
    },
  };
function c(amount, symbol = shop.currencySymbol) {
  return `${new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 2 }).format(amount)} ${symbol}`;
}
function o(e) {
  var t, s;
  let r =
      null != (t = n.tiers.find((t) => t.id === e.tierId))
        ? t
        : n.tiers[1],
    l =
      null != (s = n.fillings.find((t) => t.id === e.fillingId))
        ? s
        : n.fillings[0],
    a = e.decorIds.reduce((e, t) => {
      var s;
      let r = n.decors.find((e) => e.id === t);
      return e + (null != (s = null == r ? void 0 : r.price) ? s : 0);
    }, 0);
  return r.price + l.price + a;
}
function d(e, t) {
  let s = e.customCakes.reduce((e, t) => e + t.quantity, 0),
    r = e.customCakes.reduce((e, t) => e + t.unitPrice * t.quantity, 0);
  return {
    totalItems: s + e.catalogItems.reduce((e, t) => e + t.quantity, 0),
    totalPrice:
      r +
      e.catalogItems.reduce((e, s) => {
        let r = t.find((e) => e.id === s.productId);
        return e + (r ? r.price * s.quantity : 0);
      }, 0),
  };
}
function h(e) {
  if (!e || !/^\d{4}-\d{2}-\d{2}$/.test(e)) return "";
  let [t, s, r] = e.split("-");
  return "".concat(r, ".").concat(s, ".").concat(t);
}
function m(e, t) {
  let s = String(null == e ? "" : e)
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/[<>]/g, "")
    .trim();
  let r = Number(t);
  if (null != t && isFinite(r)) {
    s = s.slice(0, Math.max(0, Math.floor(r)));
    if (/[\uD800-\uDBFF]$/.test(s)) s = s.slice(0, -1);
  }
  return s;
}
  function fulfillment(cart, now = new Date()) {
    const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Yekaterinburg' }).format(now);
    const earliest = new Date(today + 'T00:00:00Z');
    const custom = cart.customCakes.length > 0;
    if (custom) earliest.setUTCDate(earliest.getUTCDate() + 2);
    return {today, custom, mixed: custom && cart.catalogItems.length > 0, minimum: earliest.toISOString().slice(0, 10)};
  }
  const shop = {categories:a, products:i, config:n, currencySymbol:'₽', currency:c, cakePrice:o, totals:d, formatDate:h, clean:m, fulfillment};
  if (typeof module !== 'undefined' && module.exports) module.exports = shop;
  else {
    window.PatisserieShop = shop;
    const pending = document.createElement('style');
    pending.textContent = `
      [aria-label="Категории витрины"], [aria-label="Каталог готовых позиций"] > * { display: none; }
      [aria-label="Каталог готовых позиций"]::before { content: 'Загружаем витрину…'; }
    `;
    document.head.append(pending);
    shop.showCatalog = () => pending.remove();

    function isCatalogData(data) {
      if (!data || typeof data !== 'object') return false;
      if (!Array.isArray(data.products) || !Array.isArray(data.categories)) return false;
      if (data.products.length > 500 || data.categories.length > 60) return false;
      const productIds = new Set();
      for (const item of data.products) {
        if (!item || typeof item !== 'object') return false;
        if (typeof item.id !== 'string' || !item.id || item.id.length > 120 || productIds.has(item.id)) return false;
        if (typeof item.name !== 'string' || !item.name.trim()) return false;
        if (typeof item.category !== 'string') return false;
        const price = typeof item.price === 'string' && item.price.trim() !== '' ? Number(item.price) : item.price;
        if (typeof price !== 'number' || !isFinite(price) || price < 0) return false;
        productIds.add(item.id);
      }
      const categoryIds = new Set();
      for (const category of data.categories) {
        if (!category || typeof category !== 'object') return false;
        if (typeof category.id !== 'string' || !category.id || categoryIds.has(category.id)) return false;
        categoryIds.add(category.id);
      }
      return true;
    }

    async function loadCatalogSafely() {
      let timer = 0;
      try {
        const controller = typeof AbortController === 'function' ? new AbortController() : null;
        if (controller) timer = setTimeout(() => controller.abort(), 6500);
        const response = await fetch('/api/catalog', controller ? { signal: controller.signal } : undefined);
        if (response.ok) {
          const data = await response.json();
          if (isCatalogData(data)) return data;
        }
      } catch (error) {
      } finally {
        if (timer) clearTimeout(timer);
      }
      return shop;
    }

    shop.catalog = loadCatalogSafely();
  }
})();

/* ==========================================================================
   Sipwave Soft UI — браузерный слой
   storage / search / ui / haptic / viewport / motion
   В Node (серверные функции) этот блок ничего не делает.
   ========================================================================== */
(() => {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  const shop = window.PatisserieShop;
  if (!shop || shop.__swBrowserModule) return;
  shop.__swBrowserModule = true;

  const root = document.documentElement;

  function telegram() {
    try {
      return (window.Telegram && window.Telegram.WebApp) || null;
    } catch (error) {
      return null;
    }
  }

  function requestFrame(callback) {
    if (typeof window.requestAnimationFrame === "function") return window.requestAnimationFrame(callback);
    return window.setTimeout(() => callback(Date.now()), 16);
  }

  function cancelFrame(id) {
    if (!id) return;
    if (typeof window.cancelAnimationFrame === "function") window.cancelAnimationFrame(id);
    else window.clearTimeout(id);
  }

  function noop() {}

  shop.telegram = telegram;

  /* ------------------------------------------------------------------
     Storage: localStorage / sessionStorage с запасным хранилищем в памяти.
     write() возвращает true, если значение записано в настоящий Storage,
     и false, если оно сохранено только в памяти.
     React читает и пишет Storage сам, на него это не влияет.
     ------------------------------------------------------------------ */
  function createStorage(kind) {
    const memory = new Map();

    function backend() {
      try {
        const store = kind === "session" ? window.sessionStorage : window.localStorage;
        return store || null;
      } catch (error) {
        return null;
      }
    }

    function read(key, fallback) {
      const name = String(key);
      try {
        const store = backend();
        if (store) {
          const value = store.getItem(name);
          if (value !== null) return value;
        }
      } catch (error) {}
      if (memory.has(name)) return memory.get(name);
      return fallback === undefined ? null : fallback;
    }

    function write(key, value) {
      const name = String(key);
      const text = String(value);
      try {
        const store = backend();
        if (store) {
          store.setItem(name, text);
          memory.delete(name);
          return true;
        }
      } catch (error) {}
      memory.set(name, text);
      return false;
    }

    function remove(key) {
      const name = String(key);
      memory.delete(name);
      try {
        const store = backend();
        if (store) store.removeItem(name);
      } catch (error) {}
    }

    function readJson(key, fallback) {
      const raw = read(key, null);
      if (raw === null) return fallback;
      try {
        return JSON.parse(raw);
      } catch (error) {
        return fallback;
      }
    }

    function writeJson(key, value) {
      try {
        return write(key, JSON.stringify(value));
      } catch (error) {
        return false;
      }
    }

    return { read, write, remove, readJson, writeJson };
  }

  shop.storage = {
    local: createStorage("local"),
    session: createStorage("session"),
  };

  /* ------------------------------------------------------------------
     UI: безопасное создание узлов (без innerHTML) и SVG-иконки.
     ------------------------------------------------------------------ */
  const SVG_NS = "http://www.w3.org/2000/svg";
  const ATTRIBUTE_NAME = /^[a-zA-Z_:][-a-zA-Z0-9_:.]*$/;

  function appendChild(parent, child) {
    if (child === null || child === undefined || child === false) return;
    if (Array.isArray(child)) {
      child.forEach((item) => appendChild(parent, item));
      return;
    }
    if (typeof child === "string" || typeof child === "number") {
      parent.appendChild(document.createTextNode(String(child)));
      return;
    }
    if (child && child.nodeType) parent.appendChild(child);
  }

  function element(tag, props, children) {
    if (props && (Array.isArray(props) || typeof props === "string" || typeof props === "number" || props.nodeType)) {
      children = props;
      props = null;
    }
    const node = document.createElement(String(tag));
    if (props) {
      Object.keys(props).forEach((key) => {
        const value = props[key];
        if (value === undefined || value === null || value === false) return;
        if (key === "class" || key === "className") {
          node.className = String(value);
        } else if (key === "text") {
          node.textContent = String(value);
        } else if (key === "dataset" && typeof value === "object") {
          Object.keys(value).forEach((name) => {
            if (value[name] !== undefined && value[name] !== null) node.dataset[name] = String(value[name]);
          });
        } else if (key === "style" && typeof value === "object") {
          Object.keys(value).forEach((name) => {
            if (value[name] !== undefined && value[name] !== null) node.style.setProperty(name, String(value[name]));
          });
        } else if (key.slice(0, 2).toLowerCase() === "on") {
          if (typeof value === "function") node.addEventListener(key.slice(2).toLowerCase(), value);
        } else if (key === "html" || key === "innerHTML" || key === "outerHTML" || key === "srcdoc") {
          return;
        } else if (ATTRIBUTE_NAME.test(key)) {
          const text = value === true ? "" : String(value);
          if ((key === "href" || key === "src" || key === "action" || key === "formaction") && /^\s*(javascript|data|vbscript):/i.test(text)) return;
          node.setAttribute(key, text);
        }
      });
    }
    appendChild(node, children);
    return node;
  }

  const ICONS = {
    search: { circles: [[11, 11, 7]], paths: ["M20 20l-3.6-3.6"] },
    close: { paths: ["M6 6l12 12", "M18 6L6 18"] },
    check: { paths: ["M5 12.5l4.5 4.5L19 7.5"] },
    "arrow-right": { paths: ["M5 12h14", "M13 6l6 6-6 6"] },
    "chevrons-right": { paths: ["M6 7l5 5-5 5", "M13 7l5 5-5 5"] },
    clock: { circles: [[12, 12, 9]], paths: ["M12 7v5l3 2"] },
    alert: { circles: [[12, 12, 9]], paths: ["M12 8v5", "M12 16.5v.01"] },
    message: {
      paths: ["M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8l-4.5 3.5V17H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"],
    },
    cake: {
      paths: [
        "M4 20h16",
        "M5 20v-6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v6",
        "M12 12V8.5",
        "M12 4.5c.9 1.1 1.3 1.8 0 2.8-1.3-1-.9-1.7 0-2.8z",
      ],
    },
    bag: { paths: ["M6 8h12l1 12H5L6 8z", "M9 8a3 3 0 0 1 6 0"] },
  };

  function icon(name, options) {
    options = options || {};
    const size = Number(options.size) > 0 ? Number(options.size) : 20;
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("width", String(size));
    svg.setAttribute("height", String(size));
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", String(Number(options.strokeWidth) > 0 ? Number(options.strokeWidth) : 2));
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    svg.setAttribute("class", options.className ? "sw-icon " + String(options.className) : "sw-icon");
    const definition = Object.prototype.hasOwnProperty.call(ICONS, name) ? ICONS[name] : null;
    if (definition) {
      (definition.circles || []).forEach((circle) => {
        const node = document.createElementNS(SVG_NS, "circle");
        node.setAttribute("cx", String(circle[0]));
        node.setAttribute("cy", String(circle[1]));
        node.setAttribute("r", String(circle[2]));
        svg.appendChild(node);
      });
      (definition.paths || []).forEach((d) => {
        const node = document.createElementNS(SVG_NS, "path");
        node.setAttribute("d", d);
        svg.appendChild(node);
      });
    }
    return svg;
  }

  shop.ui = { element, icon };

  /* ------------------------------------------------------------------
     Haptic
     ------------------------------------------------------------------ */
  const IMPACT_STYLES = ["light", "medium", "heavy", "rigid", "soft"];
  const NOTIFICATION_TYPES = ["success", "warning", "error"];
  let lastHaptic = 0;

  function haptic(type, value) {
    try {
      const app = telegram();
      const feedback = app && app.HapticFeedback;
      if (!feedback) return false;
      const now = Date.now();
      if (now - lastHaptic < 40) return false;
      const kind = String(type || "selection");
      let done = true;
      if (kind === "selection") {
        feedback.selectionChanged();
      } else if (kind === "notification") {
        feedback.notificationOccurred(NOTIFICATION_TYPES.indexOf(value) >= 0 ? value : "success");
      } else if (kind === "impact") {
        feedback.impactOccurred(IMPACT_STYLES.indexOf(value) >= 0 ? value : "light");
      } else if (NOTIFICATION_TYPES.indexOf(kind) >= 0) {
        feedback.notificationOccurred(kind);
      } else if (IMPACT_STYLES.indexOf(kind) >= 0) {
        feedback.impactOccurred(kind);
      } else {
        done = false;
      }
      if (done) lastHaptic = now;
      return done;
    } catch (error) {
      return false;
    }
  }

  shop.haptic = haptic;

  /* ------------------------------------------------------------------
     Motion
     ------------------------------------------------------------------ */
  const motionQuery = typeof window.matchMedia === "function" ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;

  function reduced() {
    return !!(motionQuery && motionQuery.matches);
  }

  function syncMotion() {
    if (reduced()) root.setAttribute("data-sw-motion", "reduced");
    else root.removeAttribute("data-sw-motion");
  }

  syncMotion();
  if (motionQuery) {
    if (typeof motionQuery.addEventListener === "function") motionQuery.addEventListener("change", syncMotion);
    else if (typeof motionQuery.addListener === "function") motionQuery.addListener(syncMotion);
  }

  const priceFrames = new WeakMap();

  function price(target, to, options) {
    if (!target) return noop;
    const pendingFrame = priceFrames.get(target);
    if (pendingFrame) {
      cancelFrame(pendingFrame);
      priceFrames.delete(target);
    }
    const end = Number(to);
    if (!isFinite(end)) {
      target.textContent = String(to === null || to === undefined ? "" : to);
      return noop;
    }
    const hasStored = target.hasAttribute("data-sw-value");
    let start = options && options.from !== undefined ? Number(options.from) : hasStored ? Number(target.getAttribute("data-sw-value")) : end;
    if (!isFinite(start)) start = end;
    target.setAttribute("data-sw-value", String(end));
    if (reduced() || start === end || typeof performance === "undefined") {
      target.textContent = shop.currency(end);
      return noop;
    }
    const duration = options && Number(options.duration) > 0 ? Number(options.duration) : 360;
    const startedAt = performance.now();
    let stopped = false;
    let frameId = 0;

    function step() {
      if (stopped) return;
      const progress = Math.min(1, (performance.now() - startedAt) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = progress >= 1 ? end : Math.round(start + (end - start) * eased);
      target.textContent = shop.currency(value);
      if (progress < 1) {
        frameId = requestFrame(step);
        priceFrames.set(target, frameId);
      } else {
        priceFrames.delete(target);
      }
    }

    frameId = requestFrame(step);
    priceFrames.set(target, frameId);
    return () => {
      stopped = true;
      cancelFrame(frameId);
      priceFrames.delete(target);
      target.textContent = shop.currency(end);
    };
  }

  function animate(target, keyframes, timing) {
    if (!target || typeof target.animate !== "function") return null;
    try {
      return target.animate(keyframes, timing);
    } catch (error) {
      return null;
    }
  }

  function badge(target, options) {
    if (!target || reduced()) return false;
    const scale = options && Number(options.scale) > 1 ? Number(options.scale) : 1.18;
    target.classList.add("sw-bump");
    const animation = animate(
      target,
      [{ transform: "scale(1)" }, { transform: "scale(" + scale + ")", offset: 0.45 }, { transform: "scale(1)" }],
      { duration: 380, easing: "cubic-bezier(0.34, 1.56, 0.64, 1)" }
    );
    const cleanup = () => target.classList.remove("sw-bump");
    if (animation) {
      animation.onfinish = cleanup;
      animation.oncancel = cleanup;
    }
    window.setTimeout(cleanup, 600);
    return !!animation;
  }

  function fadeUp(target) {
    if (!target || reduced()) return false;
    target.classList.add("sw-fade-up");
    const animation = animate(
      target,
      [
        { opacity: 0, transform: "translateY(10px)" },
        { opacity: 1, transform: "translateY(0)" },
      ],
      { duration: 320, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
    );
    const cleanup = () => target.classList.remove("sw-fade-up");
    if (animation) {
      animation.onfinish = cleanup;
      animation.oncancel = cleanup;
    }
    window.setTimeout(cleanup, 600);
    return !!animation;
  }

  function findCartTarget() {
    const nav = document.querySelector('nav[aria-label="Основная навигация"]');
    if (!nav) return null;
    const buttons = nav.querySelectorAll("button");
    for (let index = 0; index < buttons.length; index += 1) {
      if (/корзин/i.test(buttons[index].textContent || "")) return buttons[index];
    }
    return buttons[2] || null;
  }

  function flyToCart(source, target) {
    try {
      if (reduced() || !source || typeof source.getBoundingClientRect !== "function") return false;
      const destination = target || findCartTarget();
      if (!destination) return false;
      const from = source.getBoundingClientRect();
      const to = destination.getBoundingClientRect();
      if ((!from.width && !from.height) || (!to.width && !to.height)) return false;
      if (typeof Element.prototype.animate !== "function") return false;
      const size = 14;
      const startX = from.left + from.width / 2;
      const startY = from.top + from.height / 2;
      const dx = to.left + to.width / 2 - startX;
      const dy = to.top + to.height / 2 - startY;
      const dot = document.createElement("span");
      dot.className = "sw-fly";
      dot.setAttribute("aria-hidden", "true");
      const style = dot.style;
      style.position = "fixed";
      style.left = startX - size / 2 + "px";
      style.top = startY - size / 2 + "px";
      style.width = size + "px";
      style.height = size + "px";
      style.borderRadius = "50%";
      style.background = "#111111";
      style.boxShadow = "0 6px 14px rgba(17, 17, 17, 0.28)";
      style.zIndex = "2147483000";
      style.pointerEvents = "none";
      style.willChange = "transform, opacity";
      document.body.appendChild(dot);
      let finished = false;
      const done = () => {
        if (finished) return;
        finished = true;
        if (dot.parentNode) dot.parentNode.removeChild(dot);
      };
      const animation = animate(
        dot,
        [
          { transform: "translate3d(0, 0, 0) scale(1)", opacity: 1 },
          {
            transform: "translate3d(" + dx * 0.55 + "px, " + (dy * 0.55 - 42) + "px, 0) scale(1.15)",
            opacity: 1,
            offset: 0.5,
          },
          { transform: "translate3d(" + dx + "px, " + dy + "px, 0) scale(0.35)", opacity: 0.2 },
        ],
        { duration: 560, easing: "cubic-bezier(0.22, 0.9, 0.3, 1)", fill: "forwards" }
      );
      if (!animation) {
        done();
        return false;
      }
      animation.onfinish = () => {
        done();
        badge(destination, { scale: 1.08 });
      };
      animation.oncancel = done;
      window.setTimeout(done, 900);
      return true;
    } catch (error) {
      return false;
    }
  }

  shop.motion = { reduced, sync: syncMotion, price, badge, fadeUp, flyToCart };

  /* ------------------------------------------------------------------
     Viewport: Safe Area, высота и клавиатура.
     Переменные переопределяются, только если Telegram сообщил значения;
     иначе удаляются, и действуют значения по умолчанию из CSS.
     ------------------------------------------------------------------ */
  const viewport = (() => {
    const SIDES = ["top", "bottom", "left", "right"];
    const NON_TEXT_INPUTS = ["button", "checkbox", "radio", "range", "color", "file", "submit", "reset", "image", "hidden"];
    let connected = false;
    let baseline = 0;
    let lastWidth = 0;
    let frame = 0;
    let timers = [];
    let cleanups = [];
    let state = { keyboard: false, height: 0, insets: { top: 0, bottom: 0, left: 0, right: 0 } };

    function positive(value) {
      const number = Number(value);
      return isFinite(number) && number > 0 ? number : 0;
    }

    function isTextField(target) {
      if (!target || target === document.body || !target.tagName) return false;
      const tag = target.tagName;
      if (tag === "TEXTAREA" || target.isContentEditable) return true;
      if (tag !== "INPUT") return false;
      const type = (target.getAttribute("type") || "text").toLowerCase();
      return NON_TEXT_INPUTS.indexOf(type) < 0;
    }

    function currentHeight() {
      const visual = window.visualViewport;
      if (visual && positive(visual.height)) return visual.height;
      return window.innerHeight || root.clientHeight || 0;
    }

    function refresh() {
      const app = telegram();
      const insets = { top: 0, bottom: 0, left: 0, right: 0 };
      SIDES.forEach((side) => {
        const safe = app && app.safeAreaInset ? positive(app.safeAreaInset[side]) : 0;
        const content = app && app.contentSafeAreaInset ? positive(app.contentSafeAreaInset[side]) : 0;
        const total = Math.round((safe + content) * 100) / 100;
        insets[side] = total;
        if (total > 0) root.style.setProperty("--sw-safe-" + side, total + "px");
        else root.style.removeProperty("--sw-safe-" + side);
      });

      const current = currentHeight();
      const width = window.innerWidth || 0;
      if (!baseline || width !== lastWidth) {
        baseline = current;
        lastWidth = width;
      }
      const focused = isTextField(document.activeElement);
      if (!focused || current > baseline) baseline = current;

      const stable = app ? positive(app.viewportStableHeight) : 0;
      const live = app ? positive(app.viewportHeight) : 0;
      const telegramDrop = stable && live ? stable - live : 0;
      const drop = Math.max(baseline - current, telegramDrop);
      const keyboard = focused && drop > 120;

      if (keyboard) {
        if (root.getAttribute("data-sw-keyboard") !== "true") root.setAttribute("data-sw-keyboard", "true");
      } else if (root.hasAttribute("data-sw-keyboard")) {
        root.removeAttribute("data-sw-keyboard");
      }

      const height = stable || live;
      if (app && height) root.style.setProperty("--sw-viewport", Math.round(height) + "px");
      else root.style.removeProperty("--sw-viewport");

      state = { keyboard, height: height || current, insets };
      return state;
    }

    function clearTimers() {
      timers.forEach((id) => window.clearTimeout(id));
      timers = [];
    }

    function later(delays) {
      clearTimers();
      delays.forEach((delay) => {
        timers.push(window.setTimeout(refresh, delay));
      });
    }

    function listen(target, name, handler, options) {
      if (!target || typeof target.addEventListener !== "function") return;
      target.addEventListener(name, handler, options);
      cleanups.push(() => target.removeEventListener(name, handler, options));
    }

    function disconnect() {
      if (!connected) return;
      connected = false;
      cleanups.forEach((cleanup) => {
        try {
          cleanup();
        } catch (error) {}
      });
      cleanups = [];
      clearTimers();
      cancelFrame(frame);
      frame = 0;
      root.removeAttribute("data-sw-keyboard");
    }

    function connect() {
      if (connected) return disconnect;
      connected = true;
      const onResize = () => {
        if (frame) return;
        frame = requestFrame(() => {
          frame = 0;
          refresh();
        });
      };
      listen(window, "resize", onResize);
      listen(window, "orientationchange", () => {
        baseline = 0;
        later([60, 320]);
      });
      listen(window, "pageshow", onResize);
      listen(document, "visibilitychange", onResize);
      listen(document, "focusin", () => later([0, 120, 360]));
      listen(document, "focusout", () => later([60, 320]));
      if (window.visualViewport) listen(window.visualViewport, "resize", onResize);
      const app = telegram();
      if (app && typeof app.onEvent === "function") {
        ["viewportChanged", "safeAreaChanged", "contentSafeAreaChanged"].forEach((name) => {
          try {
            app.onEvent(name, onResize);
            cleanups.push(() => {
              try {
                app.offEvent(name, onResize);
              } catch (error) {}
            });
          } catch (error) {}
        });
      }
      refresh();
      return disconnect;
    }

    return { refresh, connect, disconnect, state: () => state };
  })();

  shop.viewport = viewport;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => viewport.connect(), { once: true });
  } else {
    viewport.connect();
  }

  /* ------------------------------------------------------------------
     Живой поиск по витрине.
     Карточки сопоставляются с каталогом по названию и порядку. Если
     сопоставить не удалось, показываются штатные карточки без фильтрации.
     ------------------------------------------------------------------ */
  const search = (() => {
    let nonWord;
    try {
      nonWord = new RegExp("[^\\p{L}\\p{N}]+", "gu");
    } catch (error) {
      nonWord = /[^a-zа-я0-9]+/g;
    }

    function normalize(value) {
      let text = String(value === null || value === undefined ? "" : value);
      try {
        text = text.normalize("NFKC");
      } catch (error) {}
      return text.toLowerCase().replace(/ё/g, "е").replace(nonWord, " ").replace(/\s+/g, " ").trim();
    }

    function tokensOf(query) {
      const text = normalize(query);
      if (!text) return [];
      return text
        .split(" ")
        .filter(Boolean)
        .slice(0, 8)
        .map((token) => token.slice(0, 40));
    }

    function labelsOf(categories) {
      const labels = Object.create(null);
      if (Array.isArray(categories)) {
        categories.forEach((category) => {
          if (category && typeof category.id === "string" && typeof category.label === "string") labels[category.id] = category.label;
        });
      }
      return labels;
    }

    function haystackOf(product, labels) {
      const parts = [
        product.name,
        product.shortDescription,
        product.fullDescription,
        product.description,
        product.ingredients,
        product.badge,
        product.weightOrVolume,
        product.weight,
        product.category,
        labels[product.category],
      ];
      if (Array.isArray(product.allergens)) parts.push(product.allergens.join(" "));
      return normalize(
        parts
          .filter((part) => typeof part === "string" || typeof part === "number")
          .join(" ")
      );
    }

    function matchesText(haystack, tokens) {
      for (let index = 0; index < tokens.length; index += 1) {
        if (haystack.indexOf(tokens[index]) < 0) return false;
      }
      return true;
    }

    function filter(products, query, categories) {
      const list = Array.isArray(products) ? products : [];
      const tokens = tokensOf(query);
      if (!tokens.length) return list.slice();
      const labels = labelsOf(categories);
      return list.filter((product) => product && typeof product === "object" && matchesText(haystackOf(product, labels), tokens));
    }

    function positionLabel(count) {
      const number = Math.max(0, Math.floor(Number(count) || 0));
      const mod10 = number % 10;
      const mod100 = number % 100;
      let word = "позиций";
      if (mod10 === 1 && mod100 !== 11) word = "позиция";
      else if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) word = "позиции";
      return "Сегодня на витрине — " + number + " " + word;
    }

    function defaultCards() {
      const section = document.querySelector('[aria-label="Каталог готовых позиций"]');
      return section ? Array.prototype.slice.call(section.querySelectorAll('article[role="button"]')) : [];
    }

    function cardTitle(card) {
      const heading = card && card.querySelector ? card.querySelector("h3") : null;
      return heading ? normalize(heading.textContent) : "";
    }

    function mapCards(cards, entries) {
      const mapped = [];
      let cursor = 0;
      for (let index = 0; index < cards.length; index += 1) {
        const title = cardTitle(cards[index]);
        if (!title) return null;
        let found = -1;
        for (let position = cursor; position < entries.length; position += 1) {
          if (entries[position].name === title) {
            found = position;
            break;
          }
        }
        if (found < 0) return null;
        mapped.push(entries[found]);
        cursor = found + 1;
      }
      return mapped;
    }

    function setBoolAttribute(target, name, on) {
      if (!target) return;
      const has = target.hasAttribute(name);
      if (on && !has) target.setAttribute(name, "true");
      else if (!on && has) target.removeAttribute(name);
    }

    function setHidden(target, hidden) {
      if (target && target.hidden !== hidden) target.hidden = hidden;
    }

    function createEmpty(options) {
      options = options || {};
      const title = typeof options.title === "string" ? options.title : "Ничего не найдено";
      const text = typeof options.text === "string" ? options.text : "Попробуйте изменить запрос или выбрать другую категорию.";
      const children = [
        element("span", { class: "sw-empty__icon", "aria-hidden": "true" }, [icon("search", { size: 28 })]),
        element("p", { class: "sw-empty__title", text: title }),
        element("p", { class: "sw-empty__text", text }),
      ];
      if (typeof options.onAction === "function") {
        children.push(
          element("button", {
            class: "sw-button sw-button--ghost",
            type: "button",
            text: typeof options.actionLabel === "string" ? options.actionLabel : "Сбросить поиск",
            onclick: options.onAction,
          })
        );
      }
      return element("div", { class: "sw-empty sw-search-empty", role: "status", hidden: options.hidden === true }, children);
    }

    function create(options) {
      options = options || {};
      let entries = [];
      let labels = Object.create(null);
      let frame = 0;
      let destroyed = false;
      let state = { query: "", active: false, supported: true, count: 0, total: 0 };

      const input = element("input", {
        class: "sw-search__input",
        type: "search",
        name: "sw-search",
        placeholder: typeof options.placeholder === "string" ? options.placeholder : "Поиск по витрине",
        "aria-label": "Поиск по витрине",
        autocomplete: "off",
        autocapitalize: "off",
        autocorrect: "off",
        spellcheck: "false",
        enterkeyhint: "search",
        inputmode: "search",
        maxlength: 60,
      });
      const clearButton = element(
        "button",
        { class: "sw-search__clear", type: "button", hidden: true, "aria-label": "Очистить поиск" },
        [icon("close", { size: 16 })]
      );
      const field = element("div", { class: "sw-search__field" }, [
        element("span", { class: "sw-search__icon", "aria-hidden": "true" }, [icon("search", { size: 18 })]),
        input,
        clearButton,
      ]);
      const rootElement = element("div", { class: "sw-search", role: "search" }, [field]);
      const countElement = element("p", {
        class: "sw-search-result-count",
        hidden: true,
        "aria-live": "polite",
        "aria-atomic": "true",
      });
      const emptyElement = createEmpty({ hidden: true, onAction: () => clear(true) });

      function readCards() {
        let cards = [];
        try {
          cards = typeof options.getCards === "function" ? options.getCards() : defaultCards();
        } catch (error) {
          cards = [];
        }
        return Array.prototype.slice.call(cards || []).filter((card) => card && card.nodeType === 1);
      }

      function showAll(cards) {
        cards.forEach((card) => setBoolAttribute(card, "data-sw-search-hidden", false));
      }

      function render(next) {
        if (!next.supported) {
          setBoolAttribute(root, "data-sw-search-active", false);
          setHidden(countElement, true);
          setHidden(emptyElement, true);
          return;
        }
        setBoolAttribute(root, "data-sw-search-active", next.active);
        if (next.active && next.count > 0) {
          const label = positionLabel(next.count);
          if (countElement.textContent !== label) countElement.textContent = label;
          setHidden(countElement, false);
        } else {
          setHidden(countElement, true);
        }
        setHidden(emptyElement, !(next.active && next.count === 0));
      }

      function apply() {
        frame = 0;
        if (destroyed) return state;
        const raw = input.value;
        setHidden(clearButton, raw === "");
        const tokens = tokensOf(raw);
        const cards = readCards();
        const next = { query: raw, active: false, supported: true, count: cards.length, total: cards.length };

        if (!tokens.length || !cards.length) {
          showAll(cards);
        } else {
          const mapped = mapCards(cards, entries);
          if (!mapped) {
            showAll(cards);
            next.supported = false;
          } else {
            let visible = 0;
            cards.forEach((card, index) => {
              const match = matchesText(mapped[index].haystack, tokens);
              setBoolAttribute(card, "data-sw-search-hidden", !match);
              if (match) visible += 1;
            });
            next.active = true;
            next.count = visible;
          }
        }

        render(next);
        const changed =
          next.query !== state.query || next.active !== state.active || next.supported !== state.supported || next.count !== state.count || next.total !== state.total;
        state = next;
        if (changed && typeof options.onChange === "function") {
          try {
            options.onChange(next);
          } catch (error) {}
        }
        return state;
      }

      function schedule() {
        if (frame || destroyed) return;
        frame = requestFrame(apply);
      }

      function clear(keepFocus) {
        if (input.value === "") return;
        input.value = "";
        haptic("selection");
        cancelFrame(frame);
        frame = 0;
        apply();
        if (keepFocus) {
          try {
            input.focus();
          } catch (error) {}
        }
      }

      function setCatalog(products, categories) {
        let list = products;
        let cats = categories;
        if (products && !Array.isArray(products) && typeof products === "object") {
          list = products.products;
          cats = products.categories;
        }
        labels = labelsOf(cats);
        entries = (Array.isArray(list) ? list : [])
          .filter((product) => product && typeof product === "object" && typeof product.name === "string")
          .map((product) => ({ product, name: normalize(product.name), haystack: haystackOf(product, labels) }));
        schedule();
      }

      function onKeydown(event) {
        if (event.key === "Enter") {
          event.preventDefault();
          input.blur();
        } else if (event.key === "Escape" && input.value !== "") {
          event.preventDefault();
          clear(true);
        }
      }

      function onClearClick() {
        clear(true);
      }

      input.addEventListener("input", schedule);
      input.addEventListener("search", schedule);
      input.addEventListener("keydown", onKeydown);
      clearButton.addEventListener("click", onClearClick);

      function destroy() {
        if (destroyed) return;
        destroyed = true;
        cancelFrame(frame);
        frame = 0;
        input.removeEventListener("input", schedule);
        input.removeEventListener("search", schedule);
        input.removeEventListener("keydown", onKeydown);
        clearButton.removeEventListener("click", onClearClick);
        showAll(readCards());
        setBoolAttribute(root, "data-sw-search-active", false);
        [rootElement, countElement, emptyElement].forEach((node) => {
          if (node.parentNode) node.parentNode.removeChild(node);
        });
      }

      setCatalog(options.products, options.categories);

      return {
        element: rootElement,
        input,
        countElement,
        emptyElement,
        refresh: schedule,
        flush: apply,
        clear,
        setCatalog,
        destroy,
        getState: () => state,
      };
    }

    return { normalize, filter, positionLabel, create, createEmpty };
  })();

  shop.search = search;
})();
