/* tv-inzendingen.js — toetsvoorbereiding: rapport van een afgewerkte poging automatisch naar de leerkracht.
   Gebruikt door remediering.html?soort=voorbereiding. Geen toewijzing.
   Anoniem: enkel de leerlingcode en de klas gaan naar Supabase, nooit een naam.
   Veilig om opnieuw te versturen: hetzelfde id geeft nooit een tweede inzending. */
(function () {
  'use strict';
  const SUPABASE_URL = 'https://jscqyywfvjipgodhfvuv.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_O_SPCiTTcGwRXzkXROZrlg_yFz4O_5O';
  const BUCKET = 'tv-rapporten';
  const tijdslimiet = { rpc: 8000, upload: 60000 };
  async function metLimiet(url, opt, ms) {
    const c = new AbortController(), t = setTimeout(() => c.abort(), ms);
    try { return await fetch(url, { ...opt, signal: c.signal }); } finally { clearTimeout(t); }
  }
  const schoneCode = c => String(c || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 40);
  const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

  async function rpc(body) {
    const res = await metLimiet(`${SUPABASE_URL}/rest/v1/rpc/tv_indienen`, {
      method: 'POST',
      headers: { apikey: SUPABASE_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    }, tijdslimiet.rpc);
    if (!res.ok) throw new Error(`tv_indienen: HTTP ${res.status}`);
    return res.json();
  }

  // Geeft { ok, fout }. ok = de inzending staat (nu of al eerder) bij de leerkracht.
  async function indienen({ id, code, klas, tvId, poging, score, maxPt, nTweede, vraag, pdfBlob }) {
    const c = schoneCode(code);
    if (!id || !UUID.test(id) || c.length < 4 || !klas || !tvId || !pdfBlob) return { ok: false, fout: 'onvolledig' };
    const body = pad => ({
      p_id: id, p_code: c, p_klas: klas, p_tv_id: tvId, p_poging: poging || 1,
      p_score: Math.max(0, Math.min(10, Number(score) || 0)), p_max_pt: maxPt, p_n_tweede: nTweede || 0,
      p_pdf_pad: pad, p_vraag: String(vraag || '').slice(0, 500)
    });
    try {
      const pad = `${id}/${c}_${Date.now()}.pdf`;
      const up = await metLimiet(`${SUPABASE_URL}/storage/v1/object/${BUCKET}/${pad}`, {
        method: 'POST',
        headers: { apikey: SUPABASE_KEY, 'Content-Type': 'application/pdf', 'x-upsert': 'false' },
        body: pdfBlob
      }, tijdslimiet.upload);
      if (!up.ok) {
        // Opladen geweigerd: misschien kwam de inzending al aan (antwoord onderweg verloren). Navragen.
        const al = await rpc(body(`${id}/${c}_0.pdf`)).catch(() => false);
        return al === true ? { ok: true } : { ok: false, fout: `upload HTTP ${up.status}` };
      }
      const ok = await rpc(body(pad));
      return ok === true ? { ok: true } : { ok: false, fout: 'niet aanvaard' };
    } catch (e) {
      return { ok: false, fout: String(e && e.message || e) };
    }
  }

  window.TvInzendingen = { indienen, tijdslimiet };
})();
