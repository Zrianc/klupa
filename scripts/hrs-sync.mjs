// Preuzima raspored, rezultate i ljestvicu GRK Varaždina s HRS-a u datoteku hrs.json.
// Pokreće ga GitHub Actions (.github/workflows/hrs.yml). Ručno: node scripts/hrs-sync.mjs
//
// HRS (hrs.hr) podatke natjecanja objavljuje preko sustava Sportinfo centar:
//   https://www.sportinfocentar2.com/coman/natjecanje<ID>.js   (var natjecanjeobjekt = {…})
// ID natjecanja je isti kao na hrs.hr/natjecanje/?natjecanje=<ID>.
// Isti postupak koristi i web stranica kluba (Zrianc/grk-varazdin, src/lib/hrs.ts).
import { readFile, writeFile } from "node:fs/promises";

const CFG = { natjecanje: 2005, klub: 1388, naziv: "1. HRL Sjever", ime: "GRK Varaždin" };
const DATA = "https://www.sportinfocentar2.com/coman/";
const OUT = process.argv[2] || "hrs.json";
const UA = { "User-Agent": "GRK-Varazdin-Klupa (automatsko preuzimanje rezultata, nekoliko puta dnevno)" };

/** HRS datoteka je JavaScript objekt, ne strogi JSON – pretvara se bez izvršavanja koda. */
export function toStrictJson(src) {
  let out = "", i = 0, last = "";
  const n = src.length;
  while (i < n) {
    const c = src[i];
    if (c === '"') { let j = i + 1; while (j < n && src[j] !== '"') j += src[j] === "\\" ? 2 : 1; out += src.slice(i, j + 1); i = j + 1; last = '"'; continue; }
    if (/[A-Za-z_$]/.test(c) && (last === "{" || last === ",")) {
      let j = i; while (j < n && /[A-Za-z0-9_$]/.test(src[j])) j++;
      let k = j; while (k < n && /\s/.test(src[k])) k++;
      if (src[k] === ":") { out += `"${src.slice(i, j)}"`; i = j; last = "k"; continue; }
    }
    if (/[0-9-]/.test(c) && /[:,\[]/.test(last)) {
      let j = i; while (j < n && /[0-9.eE+-]/.test(src[j])) j++;
      out += src.slice(i, j).replace(/^(-?)0+(?=\d)/, "$1"); i = j; last = "0"; continue;
    }
    if (c === "/" && src[i + 1] === "/") { while (i < n && src[i] !== "\n") i++; continue; }
    if (c === "/" && src[i + 1] === "*") { const e = src.indexOf("*/", i + 2); i = e < 0 ? n : e + 2; continue; }
    if (!/\s/.test(c)) last = c;
    out += c; i++;
  }
  return out.replace(/,(\s*[}\]])/g, "$1");
}
export function parseCompetition(text) {
  const s = text.indexOf("{"), e = text.lastIndexOf("}");
  if (s < 0 || e < s) throw new Error("HRS: neočekivan format podataka");
  const body = text.slice(s, e + 1);
  let d; try { d = JSON.parse(body); } catch { d = JSON.parse(toStrictJson(body)); }
  if (!Array.isArray(d?.lige)) throw new Error("HRS: nema popisa liga");
  return d;
}
const finished = (m) => m.st === 2 && typeof m.r1 === "number" && typeof m.r2 === "number";
function venue(m) {
  const n = (m.mnaziv || "").trim();
  if (/arena/i.test(n) && /vara[žz]din/i.test(`${n} ${m.mmjesto}`)) return "Arena Varaždin";
  if (!m.mmjesto || n.toLowerCase().includes(String(m.mmjesto).toLowerCase())) return n;
  return n ? `${n}, ${m.mmjesto}` : m.mmjesto;
}
/** Ljestvica iz rezultata: bodovi → međusobni (kad su odigrani svi) → gol razlika → dani golovi. */
export function standings(ms) {
  const rows = new Map();
  const row = (id, name) => { if (!rows.has(id)) rows.set(id, { id, club: id === CFG.klub ? CFG.ime : name, u: 0, p: 0, n: 0, i: 0, gf: 0, ga: 0, b: 0 }); return rows.get(id); };
  for (const m of ms) {
    const a = row(m.k1, m.e1), b = row(m.k2, m.e2);
    if (!finished(m)) continue;
    a.u++; b.u++; a.gf += m.r1; a.ga += m.r2; b.gf += m.r2; b.ga += m.r1;
    if (m.r1 > m.r2) { a.p++; b.i++; a.b += 2; } else if (m.r1 < m.r2) { b.p++; a.i++; b.b += 2; } else { a.n++; b.n++; a.b++; b.b++; }
  }
  const done = ms.filter(finished);
  const h2h = (ids) => { const t = new Map([...ids].map((i) => [i, { p: 0, gd: 0 }]));
    for (const m of done) { if (!ids.has(m.k1) || !ids.has(m.k2)) continue; const a = t.get(m.k1), b = t.get(m.k2);
      a.gd += m.r1 - m.r2; b.gd += m.r2 - m.r1; if (m.r1 > m.r2) a.p += 2; else if (m.r1 < m.r2) b.p += 2; else { a.p++; b.p++; } }
    return t; };
  const groups = new Map(); for (const r of rows.values()) groups.set(r.b, [...(groups.get(r.b) || []), r]);
  const out = [];
  for (const pts of [...groups.keys()].sort((x, y) => y - x)) {
    const g = groups.get(pts), ids = new Set(g.map((r) => r.id)), t = h2h(ids);
    const legs = (a, b) => ms.filter((m) => (m.k1 === a && m.k2 === b) || (m.k1 === b && m.k2 === a));
    const complete = g.length > 1 && g.every((a) => g.every((b) => a === b || (legs(a.id, b.id).length > 0 && legs(a.id, b.id).every(finished))));
    g.sort((x, y) => (complete ? t.get(y.id).p - t.get(x.id).p || t.get(y.id).gd - t.get(x.id).gd : 0) || (y.gf - y.ga) - (x.gf - x.ga) || y.gf - x.gf || x.club.localeCompare(y.club, "hr"));
    out.push(...g);
  }
  return out.map((r, i) => ({ poz: i + 1, ...r }));
}
async function crest(id) {
  try {
    const r = await fetch(`${DATA}logo/${id}.png`, { headers: UA, signal: AbortSignal.timeout(15000) });
    if (!r.ok) return null;
    const buf = Buffer.from(await r.arrayBuffer());
    if (buf.length < 100 || buf.length > 300000 || buf[0] !== 0x89) return null; // samo PNG
    return `data:image/png;base64,${buf.toString("base64")}`;
  } catch { return null; }
}

/** Zapisnik jedne utakmice (utakmice/<broj>.js): sastavi (igrači) i dogadjaji (tijek). */
export function parseObject(text) {
  const s = text.indexOf("{"), e = text.lastIndexOf("}");
  if (s < 0 || e < s) throw new Error("HRS: neočekivan format zapisnika");
  const body = text.slice(s, e + 1);
  try { return JSON.parse(body); } catch { return JSON.parse(toStrictJson(body)); }
}
const num = (v) => (typeof v === "number" && isFinite(v) ? v : 0);
const nm = (a, b) => [a, b].filter(Boolean).join(" ").replace(/\s+/g, " ").trim();
/** Iz zapisnika izvlači ono što HRS objavljuje: strijelci, sedmerci, isključenja, kartoni, tijek. */
export function summarize(z, side) {
  const sas = Array.isArray(z.sastavi) ? z.sastavi : [], dog = Array.isArray(z.dogadjaji) ? z.dogadjaji : [];
  const mine = (e) => Number(e) === side;
  const pl = new Map();
  for (const x of sas) {
    const id = x.igrac ?? `${x.rbekipa}-${x.dres}`;
    pl.set(id, { id, mi: mine(x.rbekipa), dres: x.dres ?? x.broj ?? null, ime: nm(x.ime, x.prezime), gk: x.tipigraca === 1 || x.tipigraca === "G",
      g: 0, s: 0, g7: 0, s7: 0, two: 0, zk: 0, ck: 0, obr: num(x.obranep), sek: num(x.sekundi),
      _sg: num(x.sutizdalekad) + num(x.sutkontrad) + num(x.sutprolazd) + num(x.sutsedmeracd), _sp: num(x.sutizdalekap) + num(x.sutkontrap) + num(x.sutprolazp) + num(x.sutsedmeracp),
      _s7g: num(x.sutsedmeracd), _s7p: num(x.sutsedmeracp), _isk: num(x.iskljucenja), _crv: num(x.crvenih) });
  }
  const ev = [];
  for (const d of dog) {
    const team = mine(d.e), seven = d.ps === 3, goal = d.td === 0 && d.ish === 0;
    let p = pl.get(d.ig);
    if (!p && !d.ekp && (d.i || d.p)) { p = { id: d.ig, mi: team, dres: null, ime: nm(d.i, d.p), gk: false, g: 0, s: 0, g7: 0, s7: 0, two: 0, zk: 0, ck: 0, obr: 0, sek: 0 }; pl.set(d.ig, p); }
    if (p && !d.ekp) {
      if (d.td === 0) { p.s++; if (goal) p.g++; if (seven) { p.s7++; if (goal) p.g7++; } }
      if (d.td === 4) p.two++; if (d.td === 7) p.zk++; if (d.td === 8) p.ck++;
    }
    const tip = d.td === 0 ? (goal ? (seven ? "gol7" : "gol") : (seven ? "prom7" : "prom")) : ({ 4: "2min", 5: "7mzar", 6: "7mskr", 7: "zk", 8: "ck", 10: "to", 15: "4min" })[d.td] || `t${d.td}`;
    ev.push({ vr: d.vr ?? null, mi: team, tip, ime: d.ekp ? null : nm(d.i, d.p) || null, r: goal ? [d.r1, d.r2] : undefined });
  }
  // Ako tijek nema šuteve (neki zapisnici imaju samo zbroj), uzmi zbroj iz sastava.
  for (const p of pl.values()) {
    if (p._sg != null) { if (!p.s && p._sp) { p.g = p._sg; p.s = p._sp; p.g7 = p._s7g; p.s7 = p._s7p; } if (!p.two && p._isk) p.two = p._isk; if (!p.ck && p._crv) p.ck = p._crv; }
    for (const k of Object.keys(p)) if (k.startsWith("_")) delete p[k];
  }
  const igr = [...pl.values()].filter((p) => p.ime);
  return { igraci: igr.filter((p) => p.mi).map(({ mi, ...r }) => r), protivnik: igr.filter((p) => !p.mi).map(({ mi, ...r }) => r), tijek: ev,
    kljucevi: { sastav: sas[0] ? Object.keys(sas[0]) : [], dogadjaj: dog[0] ? Object.keys(dog[0]) : [] } };
}
async function zapisnik(broj, side) {
  try {
    const r = await fetch(`${DATA}utakmice/${broj}.js?${Date.now()}`, { headers: UA, cache: "no-store", signal: AbortSignal.timeout(20000) });
    if (!r.ok) return null;
    return summarize(parseObject(await r.text()), side);
  } catch (e) { console.warn(`HRS: zapisnik ${broj} nije dostupan (${e})`); return null; }
}

async function main() {
  const res = await fetch(`${DATA}natjecanje${CFG.natjecanje}.js?${Date.now()}`, { headers: UA, cache: "no-store", signal: AbortSignal.timeout(20000) });
  if (!res.ok) throw new Error(`HRS: HTTP ${res.status}`);
  const comp = parseCompetition(await res.text());
  const lg = comp.lige.find((l) => l.utakmice?.some((m) => m.k1 === CFG.klub || m.k2 === CFG.klub)) ?? comp.lige[0];
  if (!lg?.utakmice?.length) throw new Error("HRS: liga nema utakmica");
  const table = standings(lg.utakmice);
  if (table.length < 2) throw new Error("HRS: premalo klubova u ljestvici");
  const matches = lg.utakmice.filter((m) => m.k1 === CFG.klub || m.k2 === CFG.klub).map((m) => ({
    id: m.broj, kolo: m.kolo ?? null, datum: String(m.pc).slice(0, 10), vrijeme: /T00:00(:00)?$/.test(m.pc) ? "" : String(m.pc).slice(11, 16),
    domaci: m.k1 === CFG.klub ? CFG.ime : m.e1, gosti: m.k2 === CFG.klub ? CFG.ime : m.e2, domaciId: m.k1, gostiId: m.k2,
    mi: m.k1 === CFG.klub ? "doma" : "vani", r1: finished(m) ? m.r1 : null, r2: finished(m) ? m.r2 : null, dvorana: venue(m),
  })).sort((a, b) => (a.datum + a.vrijeme).localeCompare(b.datum + b.vrijeme));

  let old = null; try { old = JSON.parse(await readFile(OUT, "utf8")); } catch {}
  const grbovi = { ...(old?.grbovi || {}) };
  for (const r of table) if (r.id !== CFG.klub && !grbovi[r.id]) { const c = await crest(r.id); if (c) grbovi[r.id] = c; }
  // Zapisnici odigranih utakmica (strijelci, sedmerci, isključenja, kartoni, tijek). Završeni se ne mijenjaju, pa se preuzimaju jednom.
  const oldZap = new Map((old?.utakmice || []).filter((m) => m.zapisnik).map((m) => [m.id, m.zapisnik]));
  for (const m of matches) {
    if (m.r1 == null) continue;
    const prev = oldZap.get(m.id);
    if (prev && (prev.igraci?.length || 0) > 0) { m.zapisnik = prev; continue; }
    const z = await zapisnik(m.id, m.mi === "doma" ? 1 : 2);
    if (z) m.zapisnik = z;
  }
  const data = { izvor: "HRS – hrs.hr (Sportinfo centar)", natjecanje: { id: CFG.natjecanje, naziv: CFG.naziv }, klub: { id: CFG.klub, naziv: CFG.ime }, utakmice: matches, ljestvica: table, grbovi };
  const same = old && JSON.stringify({ ...old, azurirano: undefined }) === JSON.stringify({ ...data, azurirano: undefined });
  if (same) { console.log("HRS: nema promjena"); return; }
  await writeFile(OUT, JSON.stringify({ azurirano: new Date().toISOString(), ...data }, null, 1));
  console.log(`HRS: ažurirano (${matches.length} utakmica, ${table.length} klubova, ${Object.keys(grbovi).length} grbova)`);
}
if (import.meta.url === `file://${process.argv[1]}`) main().catch((e) => { console.error(String(e)); process.exit(1); });
