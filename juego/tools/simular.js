// Simulador de balance de "Sueño No Encontrado".
// Lee las fórmulas reales del juego (bloque ==SIM:START== ... ==SIM:END== de index.html)
// y juega como una persona: teclea, duerme cuando se cansa, aplasta bugs y compra lo que se paga más rápido.
// Uso: node juego/tools/simular.js [horas] [partidas]
const fs = require('fs');
const path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const block = html.slice(html.indexOf('/* ==SIM:START=='), html.indexOf('/* ==SIM:END=='));
const api = new Function('let S;\n' + block + `
return { ZONES, GENS, UPS, TREE, PLAN, fresh, freshMeta, set: (s) => { S = s; },
  locPerKey, perSecond, maxEnergy, energyPerKey, charsPerKey, sleepSecs, coffeeMax, coffeeGain, coffeeCost, coffeeDebt,
  bugChance, agentBugRate, commitBonus, bugReward, gcost, canMove, coinGain, planDone, nodeReqOk, nodeCost,
  applyStartPerks, diceBonus, rateMult, up, tl, SLEEP_BOOST, TNODE, coinBonus, ucost, ucap, zoneCost, coinBase, rigCoins, reviewSecs, interestRate };`)();

const HOURS = Number(process.argv[2] || 3);
const RUNS = Number(process.argv[3] || 4);
const K = 5;             // teclas por segundo cuando teclea
const ENC_SECS = 9;      // segundos por bug aplastado a mano (secuencia de palabras con tiempo)
const FILE_CHARS = 380;  // largo promedio de un archivo
// Orden en que una persona razonable gasta CuackCoins en el árbol.
const TREE_PRIORITY = ['copiloto', 'cafetera', 'prompt', 'almohada', 'pico', 'ahorro', 'prompt', 'mayoreo', 'contexto', 'cafetera',
  'segunda', 'pico', 'contratos', 'almohada', 'prompt', 'lucido', 'condicion', 'rig', 'mayoreo', 'aval', 'mentor', 'ballena', 'contratos',
  'espacio', 'interes', 'aprenden', 'mercado', 'cafetera', 'herencia', 'condicion', 'segunda', 'ballena', 'lucido', 'insomnio', 'aprenden',
  'mayoreo', 'espacio', 'interes', 'pico', 'halving', 'herencia', 'clonacion', 'sindicato', 'aprenden', 'ahorro', 'segunda', 'condicion'];

function eff(S) {
  const typeT = api.maxEnergy() / api.energyPerKey() / K;
  const share = typeT / (typeT + api.sleepSecs());
  return api.perSecond() + K * api.locPerKey() * share;
}
function spendTree(meta) {
  const S = api.fresh(); S.meta = meta; api.set(S);
  for (const id of TREE_PRIORITY) {
    const t = api.TNODE[id];
    if (api.tl(id) >= t.max || !api.nodeReqOk(t)) continue;
    const c = api.nodeCost(t);
    if (meta.coins < c) continue;
    meta.coins -= c; meta.tree[id] = api.tl(id) + 1;
  }
}

function simulate(meta, maxT, opts) {
  opts = opts || {};
  const S = api.fresh(); S.meta = meta; api.set(S);
  api.applyStartPerks(); S.energy = api.maxEnergy();
  const add = (n) => { S.loc += n; S.total += n; };
  let t = 0, sleepLeft = 0, encLeft = 0, keyAcc = 0, chars = 0, bugAcc = 0, revAcc = 0, nextBuy = 0;
  const zoneT = { [S.zone]: 0 }, coinT = {};
  let planT = null, rebirthT = null;
  const dt = 0.5;
  while (t < maxT) {
    t += dt;
    add(api.perSecond() * dt * (sleepLeft > 0 ? api.SLEEP_BOOST : 1));
    bugAcc += api.agentBugRate() * dt;
    while (bugAcc >= 1) { bugAcc--; if (S.bugs.length < 15) S.bugs.push(1); }
    revAcc += S.gens.revisor / api.reviewSecs() * dt;
    if (api.tl('interes')) S.loc += S.loc * api.interestRate() * dt;
    while (revAcc >= 1 && S.bugs.length) { revAcc--; S.bugs.pop(); S.squashed++; }
    if (!S.bugs.length) revAcc = Math.min(revAcc, 1);
    if (sleepLeft > 0) {
      sleepLeft -= dt;
      if (sleepLeft <= 0) {
        S.debt = S.coffeesToday * api.coffeeDebt(); S.day++; S.coffeesToday = 0; S.spent = 0;
        let r = Math.min(6, 1 + Math.floor(Math.random() * 6) + api.diceBonus());
        if (api.tl('despertador') && r <= 2) r = Math.min(6, 1 + Math.floor(Math.random() * 6) + api.diceBonus());
        S.roll = r; S.energy = api.maxEnergy();
        if (r === 6) S.bugs.splice(0, 3);
      }
    } else if (encLeft > 0) {
      encLeft -= dt;
      if (encLeft <= 0) { S.bugs.pop(); S.squashed++; add(api.bugReward()); }
    } else if (S.bugs.length) {
      encLeft = ENC_SECS;
    } else {
      keyAcc += K * dt;
      while (keyAcc >= 1) {
        keyAcc--;
        const c = api.energyPerKey();
        if (S.energy < c) {
          const cc = api.coffeeCost();
          if (S.coffeesToday < api.coffeeMax() && S.loc >= cc && cc < S.loc * 0.3) {
            S.loc -= cc; S.energy = Math.min(api.maxEnergy(), S.energy + api.coffeeGain()); S.coffeesToday++; continue;
          }
          sleepLeft = api.sleepSecs(); keyAcc = 0; break;
        }
        S.energy -= c; S.keys++;
        add(api.locPerKey());
        chars += api.charsPerKey();
        if (chars >= FILE_CHARS) { chars = 0; add(api.commitBonus()); }
        if (S.keys === 60 || S.keys === 200 || Math.random() < api.bugChance()) { if (S.bugs.length < 15) S.bugs.push(1); }
      }
    }
    if (t >= nextBuy) {
      nextBuy = t + 1;
      for (let guard = 0; guard < 30; guard++) {
        const base = eff(S);
        let best = null;
        const consider = (cost, delta, doIt) => { if (delta <= 0) return; const pb = cost / delta; if (!best || pb < best.pb) best = { pb, cost, doIt }; };
        for (const g of api.GENS) {
          if (g.zone > S.zone || g.id === 'revisor') continue;
          const c = api.gcost(g, 1);
          S.gens[g.id]++; const d = eff(S) - base; S.gens[g.id]--;
          consider(c, d, () => { S.gens[g.id]++; });
          if (opts.plan) {
            const p = api.PLAN.find((x) => x.gen === g.id);
            if (p && S.gens[g.id] < p.n && S.loc >= c * 3) { S.loc -= c; S.gens[g.id]++; }
          }
        }
        for (const u of api.UPS) {
          if (api.up(u.id) >= api.ucap(u)) continue;
          const c = api.ucost(u, api.up(u.id));
          S.ups[u.id]++; const d = eff(S) - base; S.ups[u.id]--;
          consider(c, d, () => { S.ups[u.id]++; });
        }
        const nz = api.ZONES[S.zone + 1];
        if (nz && S.squashed >= nz.bugs) {
          S.zone++; const d = eff(S) - base; S.zone--;
          consider(api.zoneCost(S.zone + 1), d, () => { S.zone++; zoneT[S.zone] = t; });
        }
        const rv = api.GENS.find((g) => g.id === 'revisor');
        if (rv.zone <= S.zone && (S.bugs.length >= 3 || (opts.plan && S.gens.revisor < 10)) && S.loc >= api.gcost(rv, 1) * 1.5) { S.loc -= api.gcost(rv, 1); S.gens.revisor++; }
        if (!best || S.loc < best.cost) break;
        S.loc -= best.cost; best.doIt();
      }
    }
    const cg = api.coinGain();
    if (cg > 0 && coinT[cg] === undefined) coinT[cg] = t;
    if (!planT && api.planDone()) planT = t;
    if (!rebirthT && cg >= Math.max(4, meta.minted)) { rebirthT = t; if (opts.stopAtRebirth) break; }
  }
  const coins = Math.round(Math.floor(api.coinBase()) * (api.tl('mercado') ? 1.2 : 1)) + api.rigCoins();
  return { zoneT, coinT, coins, total: S.total, day: S.day, planT, rebirthT, zone: S.zone, S };
}
const mm = (s) => (s / 60).toFixed(1) + 'm';
function bestRebirthTime(res) {
  // Momento con más monedas por minuto (lo que haría alguien que optimiza).
  let best = null;
  for (const [c, t] of Object.entries(res.coinT)) { const rate = Number(c) / t; if (!best || rate > best.rate) best = { c: Number(c), t, rate }; }
  return best;
}

console.log('== Primera partida (sin CuackCoins), ' + RUNS + ' simulaciones de ' + HOURS + ' h ==');
const agg = {};
for (let r = 0; r < RUNS; r++) {
  const res = simulate(api.freshMeta(), HOURS * 3600);
  const zs = Object.entries(res.zoneT).map(([z, t]) => 'Z' + (Number(z) + 1) + '@' + mm(t)).join(' ');
  const c1 = res.coinT[1], c5 = res.coinT[5], c10 = res.coinT[10];
  console.log(zs, '| 1 moneda @' + (c1 ? mm(c1) : '-'), '5 @' + (c5 ? mm(c5) : '-'), '10 @' + (c10 ? mm(c10) : '-'), '| monedas al final', res.coins, '| días', res.day);
  for (const [z, t] of Object.entries(res.zoneT)) (agg[z] = agg[z] || []).push(t);
}

console.log('\n== Ciclos de rebirth (renuncia cuando puede duplicar sus monedas, gasta en el árbol) ==');
let meta = api.freshMeta();
let clock = 0;
for (let cycle = 1; cycle <= 8; cycle++) {
  spendTree(meta);
  const res = simulate(JSON.parse(JSON.stringify(meta)), HOURS * 3600, { plan: true });
  const b = res.rebirthT ? { t: res.rebirthT } : bestRebirthTime(res);
  const zs = Object.entries(res.zoneT).map(([z, t]) => 'Z' + (Number(z) + 1) + '@' + mm(t)).join(' ');
  if (res.planT) { console.log('Ciclo ' + cycle + ': ' + zs + ' | PLAN PASTO COMPLETO @' + mm(res.planT) + ' | tiempo total jugado ≈ ' + mm(clock + res.planT)); break; }
  if (!b) { console.log('Ciclo ' + cycle + ': sin monedas en ' + HOURS + 'h'); break; }
  // Repite hasta el momento de renuncia para tener el estado exacto de ese momento.
  const res2 = simulate(JSON.parse(JSON.stringify(meta)), b.t + 1, { plan: true });
  clock += b.t;
  meta.coins += res2.coins; meta.minted += res2.coins; meta.rebirths++;
  console.log('Ciclo ' + cycle + ': ' + zs + ' | renuncia @' + mm(b.t) + ' con ' + res2.coins + ' monedas (zona ' + (res2.zone + 1) + ') | acumulado ' + mm(clock) + ' | minadas ' + meta.minted + ' (bonus x' + (1 + 0.2 * Math.pow(meta.minted, 0.8)).toFixed(2) + ') | árbol ' + JSON.stringify(meta.tree));
}
