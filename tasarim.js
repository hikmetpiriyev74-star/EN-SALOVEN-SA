// ENİSA & LOVENİSA – yazı, renk ve kategori ayarları (site ve yönetim paneli birlikte kullanır)
// Ayarlar ürün tablosunda kodu "__AYARLAR__" olan özel bir satırda saklanır (açıklama sütununda JSON).
// O satır yokken aşağıdaki varsayılanlar kullanılır.
(function () {
  const AYAR_KOD = "__AYARLAR__";

  // Türkçe harfleri (ç ğ ı İ ö ş ü) destekleyen Google yazı tipleri
  const FONTLAR = [
    {ad: "Montserrat", tur: "sans-serif", spec: "ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700"},
    {ad: "Poppins", tur: "sans-serif", spec: "ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700"},
    {ad: "Raleway", tur: "sans-serif", spec: "ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700"},
    {ad: "Jost", tur: "sans-serif", spec: "ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700"},
    {ad: "Josefin Sans", tur: "sans-serif", spec: "ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700"},
    {ad: "Nunito", tur: "sans-serif", spec: "ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700"},
    {ad: "Open Sans", tur: "sans-serif", spec: "ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700"},
    {ad: "Roboto", tur: "sans-serif", spec: "ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700"},
    {ad: "Inter", tur: "sans-serif", spec: "ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700"},
    {ad: "Quicksand", tur: "sans-serif", spec: "wght@400;500;600;700"},
    {ad: "Oswald", tur: "sans-serif", spec: "wght@400;500;600;700"},
    {ad: "Bebas Neue", tur: "sans-serif", spec: ""},
    {ad: "Tenor Sans", tur: "sans-serif", spec: ""},
    {ad: "Cormorant Garamond", tur: "serif", spec: "ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700"},
    {ad: "Playfair Display", tur: "serif", spec: "ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700"},
    {ad: "Bodoni Moda", tur: "serif", spec: "ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700"},
    {ad: "Lora", tur: "serif", spec: "ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700"},
    {ad: "Libre Baskerville", tur: "serif", spec: "ital,wght@0,400;0,700;1,400"},
    {ad: "DM Serif Display", tur: "serif", spec: "ital@0;1"},
    {ad: "Cinzel", tur: "serif", spec: "wght@400;500;600;700"},
    {ad: "Marcellus", tur: "serif", spec: ""},
    {ad: "Abril Fatface", tur: "serif", spec: ""},
    {ad: "Allura", tur: "cursive", spec: ""},
    {ad: "Great Vibes", tur: "cursive", spec: ""},
    {ad: "Dancing Script", tur: "cursive", spec: "wght@400;500;600;700"}
  ];

  // Ayarlanabilen yazı grupları. b = boyut sınırları (px)
  const OGELER = [
    {k: "logo",   ad: "Logo yazısı",                  ornek: "ENİSA & LOVENİSA", b: [14, 80]},
    {k: "alt",    ad: "Logo altı yazısı (HOMEWEAR)",  ornek: "HOMEWEAR", b: [6, 30]},
    {k: "serit",  ad: "Üst duyuru şeridi",            ornek: "Siparişleriniz için WhatsApp'tan yazın", b: [8, 20]},
    {k: "menu",   ad: "Menü yazıları",                ornek: "Koleksiyon · Nasıl Sipariş Verilir", b: [10, 24]},
    {k: "baslik", ad: "Bölüm başlıkları",             ornek: "Ev Giyim & Pijama", b: [18, 80]},
    {k: "sus",    ad: "Başlık üstü küçük yazı",       ornek: "Koleksiyon", b: [10, 60]},
    {k: "urun",   ad: "Ürün adları",                  ornek: "Kirazlı Düğmeli Takım", b: [12, 40]},
    {k: "kucuk",  ad: "Marka, kod ve küçük yazılar",  ornek: "Lovenisa · KOD 3555 · MİLAN", b: [8, 18]},
    {k: "fiyat",  ad: "Fiyat",                        ornek: "650 ₺", b: [12, 40]},
    {k: "metin",  ad: "Genel metin",                  ornek: "Beğendiğiniz modelleri sepete ekleyin.", b: [11, 22]},
    {k: "dugme",  ad: "Düğmeler ve kategori seçimi",  ornek: "Sepete Ekle", b: [9, 20]}
  ];

  // WhatsApp "Sipariş Ver" düğmesi için animasyonlar
  const WA_ANIM = [
    {k: "yok", ad: "Animasyon yok"},
    {k: "nabiz", ad: "Nabız (dalga yayılır)"},
    {k: "nefes", ad: "Nefes (büyüyüp küçülür)"},
    {k: "zipla", ad: "Zıplama"},
    {k: "salla", ad: "Sallanma (sağa sola)"},
    {k: "zil", ad: "Zil (hafif döner)"},
    {k: "parilti", ad: "Parıltı (ışık geçer)"},
    {k: "isik", ad: "Işıma (parlayıp söner)"},
    {k: "jole", ad: "Jöle (esner)"},
    {k: "suzul", ad: "Süzülme (yukarı aşağı)"},
    {k: "halka", ad: "Çift halka"}
  ];

  // f font, s boyut (px), c renk, w kalınlık, i eğik (1/0), l harf aralığı (em)
  const VARSAYILAN = {
    v: 1,
    b: 1,                       // tüm yazılar büyük harf
    k: null,                    // kategoriler (null = config.js'teki KATEGORILER)
    y: {alt: "HOMEWEAR", serit: "Siparişleriniz için WhatsApp'tan yazın · Türkiye'nin her yerine kargo", sus: "", baslik: ""}, // sayfa yazıları (boş = gösterme)
    h: 45,                      // kayan şerit hızı (px/saniye)
    kh: 45,                     // kategori düğmelerinin kayma hızı (px/saniye, 0 = durur)
    wa: "nabiz",                // WhatsApp sipariş düğmesinin animasyonu
    g: 16,                      // kayan şeritte görseller arası boşluk (px)
    r: {zemin: "#F6F1EC", kart: "#FBF8F5", bej: "#EADFD6", vurgu: "#B88A83", etiket: "#D6B1AB", koyu: "#231E1C", soluk: "#7D726D"},
    t: {
      logo:   {f: "Cormorant Garamond", s: 42, c: "#231E1C", w: 600, i: 0, l: 0.06},
      alt:    {f: "Montserrat", s: 9.5, c: "#7D726D", w: 400, i: 0, l: 0.62},
      serit:  {f: "Montserrat", s: 11.5, c: "#EFE5DE", w: 400, i: 0, l: 0.14},
      menu:   {f: "Montserrat", s: 13, c: "#231E1C", w: 500, i: 0, l: 0.12},
      baslik: {f: "Cormorant Garamond", s: 44, c: "#231E1C", w: 500, i: 0, l: 0.06},
      sus:    {f: "Cormorant Garamond", s: 17, c: "#B88A83", w: 500, i: 1, l: 0.3},
      urun:   {f: "Cormorant Garamond", s: 22, c: "#231E1C", w: 500, i: 0, l: 0.02},
      kucuk:  {f: "Montserrat", s: 11, c: "#7D726D", w: 500, i: 0, l: 0.18},
      fiyat:  {f: "Cormorant Garamond", s: 20, c: "#231E1C", w: 600, i: 0, l: 0},
      metin:  {f: "Montserrat", s: 15, c: "#231E1C", w: 400, i: 0, l: 0},
      dugme:  {f: "Montserrat", s: 12.5, c: "#231E1C", w: 500, i: 0, l: 0.14}
    }
  };
  const RENK_AD = {zemin: "Sayfa arka planı", kart: "Kart ve pencere zemini", bej: "Bilgi bandı zemini", vurgu: "Vurgu rengi", etiket: "Kod etiketi rengi", koyu: "Koyu renk (düğmeler, şerit)", soluk: "Soluk yazı rengi"};

  const kopya = o => JSON.parse(JSON.stringify(o));
  const renkMi = c => typeof c === "string" && /^#[0-9a-f]{6}$/i.test(c);
  const sayi = (x, alt, ust, vars) => { x = Number(x); return isFinite(x) ? Math.min(ust, Math.max(alt, x)) : vars; };
  const fontVar = ad => FONTLAR.some(f => f.ad === ad);

  // Gelen ayarı varsayılanlarla birleştirir, bozuk değerleri ayıklar
  function birlestir(g) {
    const a = kopya(VARSAYILAN);
    if (!g || typeof g !== "object") return a;
    if (g.b === 0 || g.b === 1) a.b = g.b;
    if (Array.isArray(g.k)) a.k = g.k.map(x => String(x || "").trim().toLocaleUpperCase("tr")).filter(Boolean).slice(0, 40);
    if (g.y) for (const k in a.y) if (typeof g.y[k] === "string") a.y[k] = g.y[k].trim().slice(0, 140);
    a.h = sayi(g.h, 5, 300, a.h);
    a.kh = sayi(g.kh, 0, 300, a.kh);
    if (WA_ANIM.some(x => x.k === g.wa)) a.wa = g.wa;
    a.g = sayi(g.g, 0, 60, a.g);
    if (g.r) for (const k in a.r) if (renkMi(g.r[k])) a.r[k] = g.r[k];
    if (g.t) OGELER.forEach(o => {
      const x = g.t[o.k], d = a.t[o.k]; if (!x) return;
      if (fontVar(x.f)) d.f = x.f;
      d.s = sayi(x.s, o.b[0], o.b[1], d.s);
      if (renkMi(x.c)) d.c = x.c;
      if ([400, 500, 600, 700].includes(Number(x.w))) d.w = Number(x.w);
      if (x.i === 0 || x.i === 1) d.i = x.i;
      d.l = sayi(x.l, -0.05, 1, d.l);
    });
    return a;
  }
  // Satırdan ayarı okur
  function cozumle(aciklama) {
    try { return birlestir(JSON.parse(aciklama)); } catch (e) { return birlestir(null); }
  }
  // Kaydedilecek metin: sadece varsayılandan farklı olan değerler (tablo hücresine sığsın)
  function paketle(a) {
    a = birlestir(a);
    const d = VARSAYILAN, o = {v: 1, b: a.b, h: a.h, g: a.g};
    if (a.kh !== d.kh) o.kh = a.kh;
    if (a.wa !== d.wa) o.wa = a.wa;
    if (a.k) o.k = a.k;
    const y = {}; for (const k in a.y) if (a.y[k] !== d.y[k]) y[k] = a.y[k];
    if (Object.keys(y).length) o.y = y;
    const r = {}; for (const k in a.r) if (a.r[k] !== d.r[k]) r[k] = a.r[k];
    if (Object.keys(r).length) o.r = r;
    const t = {};
    OGELER.forEach(x => {
      const z = {}; for (const k in a.t[x.k]) if (a.t[x.k][k] !== d.t[x.k][k]) z[k] = a.t[x.k][k];
      if (Object.keys(z).length) t[x.k] = z;
    });
    if (Object.keys(t).length) o.t = t;
    return JSON.stringify(o);
  }

  // Kullanılan yazı tiplerini Google Fonts'tan yükler (her biri bir kez)
  const yuklu = new WeakMap();
  function fontYukle(ad, belge) {
    belge = belge || document;
    let set = yuklu.get(belge);
    if (!set) { set = new Set(belge === document ? ["Cormorant Garamond", "Montserrat"] : []); yuklu.set(belge, set); }
    if (set.has(ad)) return;
    const f = FONTLAR.find(x => x.ad === ad); if (!f) return;
    const l = belge.createElement("link"); l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=" + f.ad.replace(/ /g, "+") + (f.spec ? ":" + f.spec : "") + "&display=swap";
    belge.head.appendChild(l);
    set.add(ad);
  }
  const aile = ad => { const f = FONTLAR.find(x => x.ad === ad) || FONTLAR[0]; return `"${f.ad}", ${f.tur === "cursive" ? "cursive" : f.tur === "serif" ? "Georgia, serif" : "system-ui, sans-serif"}`; };

  // Ayarı sayfaya uygular (CSS değişkenleri)
  function uygula(a, kok) {
    a = birlestir(a);
    kok = kok || document.documentElement;
    const st = kok.style;
    for (const k in a.r) st.setProperty("--r-" + k, a.r[k]);
    OGELER.forEach(o => {
      const d = a.t[o.k];
      fontYukle(d.f, kok.ownerDocument);
      st.setProperty(`--${o.k}-f`, aile(d.f));
      st.setProperty(`--${o.k}-s`, d.s + "px");
      st.setProperty(`--${o.k}-c`, d.c);
      st.setProperty(`--${o.k}-w`, d.w);
      st.setProperty(`--${o.k}-i`, d.i ? "italic" : "normal");
      st.setProperty(`--${o.k}-l`, d.l + "em");
    });
    st.setProperty("--kayan-bosluk", a.g + "px");
    kok.classList.toggle("buyuk-harf", !!a.b);
    return a;
  }

  window.TASARIM = {AYAR_KOD, FONTLAR, OGELER, WA_ANIM, VARSAYILAN, RENK_AD, birlestir, cozumle, paketle, uygula, aile, fontYukle};
})();
