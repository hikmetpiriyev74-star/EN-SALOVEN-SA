// SADECE DENEME DALI: Apps Script yerine tarayıcıda sahte veri kullanır. Canlıya gitmez.
(function () {
  const URL0 = window.AYAR.SCRIPT_URL, orj = window.fetch.bind(window), DEPO = "deneme_urunler";
  try { sessionStorage.setItem("enisa_yonet", "deneme"); } catch (e) {}
  const R = o => new Response(JSON.stringify(o), {headers: {"Content-Type": "application/json"}});
  async function veri() {
    let d = JSON.parse(localStorage.getItem(DEPO) || "null");
    if (!d) { const r = await orj(URL0); d = (await r.json()).urunler; localStorage.setItem(DEPO, JSON.stringify(d)); }
    return d;
  }
  const yaz = d => localStorage.setItem(DEPO, JSON.stringify(d));
  window.fetch = async function (u, o) {
    if (String(u) !== URL0) return orj(u, o);
    await new Promise(r => setTimeout(r, 300));
    const d = await veri();
    if (!o || !o.method || o.method === "GET") return R({ok: true, urunler: d.filter(x => x.durum !== "gizli")});
    const v = JSON.parse(o.body);
    if (v.islem === "giris") return R({ok: true});
    if (v.islem === "liste") return R({ok: true, urunler: d});
    if (v.islem === "kaydet") {
      const g = v.urun || {};
      if (!g.kod || !g.ad || !(g.fotolar || []).length) return R({ok: false, hata: "Eksik alan"});
      if (d.some(x => x.kod === g.kod && x.id !== g.id)) return R({ok: false, hata: g.kod + " kodu başka bir üründe kullanılıyor."});
      const u = Object.assign({}, g, {id: g.id || Math.random().toString(16).slice(2, 10), aciklama: String(g.aciklama || "").trim().slice(0, 1500), sira: 0, tarih: new Date().toISOString()});
      const i = d.findIndex(x => x.id === g.id); if (i >= 0) { u.sira = d[i].sira; d[i] = u; } else d.unshift(u);
      yaz(d); return R({ok: true, urun: u});
    }
    if (v.islem === "durum") { const x = d.find(x => x.id === v.id); if (x) x.durum = v.durum; yaz(d); return R({ok: true}); }
    if (v.islem === "sil") { yaz(d.filter(x => x.id !== v.id)); return R({ok: true}); }
    if (v.islem === "sirala") { return R({ok: true}); }
    return R({ok: false, hata: "Bilinmeyen işlem"});
  };
  addEventListener("DOMContentLoaded", () => {
    const b = document.createElement("div");
    b.textContent = "DENEME SÜRÜMÜ · SAHTE VERİ · GERÇEK TABLOYA YAZMAZ";
    b.style.cssText = "position:fixed;left:0;right:0;bottom:0;z-index:999;background:#c0392b;color:#fff;font:600 11px sans-serif;text-align:center;padding:3px;pointer-events:none";
    document.body.appendChild(b);
  });
})();
