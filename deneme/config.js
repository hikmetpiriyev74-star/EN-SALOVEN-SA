// ENİSA & LOVENİSA – site ayarları
// Taşıma ya da numara değişikliğinde sadece bu dosya değişir.
window.AYAR = {
  // Apps Script "Web uygulaması URL'si" (…/exec ile biter). Boşken site örnek ürünleri gösterir.
  SCRIPT_URL: "https://script.google.com/macros/s/AKfycbxKLVL8HnLXL5fqHHLd8JZyZxfDdrcWd1vYPcchK8iqt-Sx-T311ZoschneRm-qLZUW/exec",

  // WhatsApp sipariş hattı (başında 90, boşluksuz)
  WA_NUMARA: "905378783502",

  // Birden fazla hat: WhatsApp butonlarına basınca müşteri hangi hattan yazacağını seçer
  WA_NUMARALAR: [
    { ad: "1. Hat", no: "905378783502" },
    { ad: "2. Hat", no: "905362588202" }
  ],

  INSTAGRAM: "enisahomewear",

  // Markalar (panelde seçim listesi olarak çıkar)
  MARKALAR: ["Lovenisa", "Enisa"],

  // Kategoriler: yönetim panelindeki "Kategoriler" sekmesinden yönetilir (ürünün "Kategori" alanına göre).
  // Panelde hiç kayıt yapılmadıysa bu liste kullanılır.
  KATEGORILER: [
    "SÜPREM GENÇ KAPRİ TAKIM", "SÜPREM GENÇ KISAKOL TAKIM", "SÜPREM GENÇ UZUNKOL TAKIM", "SÜPREM GENÇ KISAKOL ŞORTLU TAKIM",
    "SÜPREM ANNE KAPRİ TAKIM", "SÜPREM ANNE KISAKOL TAKIM", "SÜPREM ANNE UZUNKOL TAKIM", "SÜPREM ANNE UZUNKOL DÜĞMELİ TAKIM",
    "VİSKON ANNE UZUNKOL", "VİSKON ANNE KISAKOL", "VİSKON ANNE KAPRİ", "VİSKON ANNE BOYDAN GECELİK",
    "VİSKON ŞORTLU TAKIM", "VİSKON GENÇ KISAKOL TAKIM", "VİSKON FIRFIRLI ASKILI TAKIM", "RİNG VİSKON ŞORTLU TAKIM",
    "PİJABOX PENYE ERKEK KISAKOL TAKIM", "MİLAN DÜĞMELİ KISAKOL TAKIM", "LOVENİSA DOKUMA DÜĞMELİ ŞORTLU TAKIM"
  ],

  // Kumaş önerileri (ürün formunda yazarken çıkar; kartta "KOD 3545 · MİLAN" gibi görünür)
  KUMASLAR: ["SÜPREM", "MİLAN", "KADİFE", "VİSKON", "İNTERLOK", "PENYE", "DOKUMA", "SÜET", "PELUŞ"]
};

// Fotoğraf adresi: Drive dosya kimliği ya da doğrudan bir https adresi
window.fotoUrl = function (id, genislik) {
  if (/^(https?:|data:)/.test(id) || /\.(jpe?g|png|webp)$/i.test(id)) return id;
  return "https://lh3.googleusercontent.com/d/" + id + "=w" + (genislik || 1000);
};
window.fotoYedekUrl = function (id, genislik) {
  return "https://drive.google.com/thumbnail?id=" + id + "&sz=w" + (genislik || 1000);
};
