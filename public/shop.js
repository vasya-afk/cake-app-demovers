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
      accentColor: "#E11D48",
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
  return e
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/[<>]/g, "")
    .trim()
    .slice(0, t);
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
    shop.catalog = (async () => {
      try {
        const response = await fetch('/api/catalog', { signal: AbortSignal.timeout(6500) });
        if (response.ok) {
          const data = await response.json();
          if (Array.isArray(data.products) && Array.isArray(data.categories)) return data;
        }
      } catch {}
      return shop;
    })();
  }
})();
