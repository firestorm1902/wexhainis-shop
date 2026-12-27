/* Übung: ersetzt den Server (functions/shop.js) im Übungsspeicher. Nur was ein Mitglied tut: bestellen, stornieren, Überweisung melden. */
const err = m => { throw Object.assign(new Error(m), { userMsg: m }); };
export async function run(op, d, { F, db, uid, name }) {
  const ref = (c, id) => F.doc(db, c, id), read = async (c, id) => { const s = await F.getDoc(ref(c, id)); return s.exists() ? s.data() : null; }, now = Date.now(), h = (s, x) => Object.assign({ s, t: now, by: uid, n: name }, x ? { x } : {});
  if (op === 'order') {
    const c = await read('shopcfg', 'shop'), all = await F.getDocs(F.query(F.collection(db, 'shopOrders'), F.where('uid', '==', uid))), items = [], y = new Date().getFullYear();
    for (const x of d.items) { const it = await read('shopItems', x.id); if (!it) err('Ein Artikel ist nicht mehr im Shop.'); const v = (it.vars || []).find(k => k.k === x.v), st = ((await read('shopStock', x.id)) || {}).s || {}, lag = typeof st[x.v] === 'number';
      items.push({ id: x.id, v: x.v, q: x.q, name: it.name, vn: v ? v.n : '', p: v && typeof v.p === 'number' ? v.p : it.price, st: lag }); if (lag) await F.updateDoc(ref('shopStock', x.id), { ['s.' + x.v]: st[x.v] - x.q }); }
    const sum = Math.round(items.reduce((a, i) => a + i.p * i.q, 0) * 100) / 100, seq = 17 + all.docs.length, nr = 'S-' + y + '-' + String(seq).padStart(4, '0'), pl = (c.places || []).find(p => p.id === d.place);
    await F.setDoc(ref('shopOrders', nr), { nr, year: y, seq, uid, name, items, sum, paid: 0, pay: d.pay, place: pl ? pl.n + (pl.w ? ' · ' + pl.w : '') : '', note: d.note || '', st: 'neu', t: now, h: [h('neu')], due: sum > 0 }); return { ok: true, nr };
  }
  const o = await read('shopOrders', d.nr); if (!o) err('Die Bestellung gibt es nicht mehr.');
  if (op === 'cancel') { if (o.st !== 'neu') err('Die Bestellung ist schon bestätigt.'); await F.updateDoc(ref('shopOrders', d.nr), { st: 'x', xt: now, due: false, h: [...o.h, h('x')] }); return { ok: true }; }
  if (op === 'told') { await F.updateDoc(ref('shopOrders', d.nr), { told: d.on ? { t: now } : F.deleteField() }); return { ok: true }; }
  err('Das geht in der Übung nicht.');
}
