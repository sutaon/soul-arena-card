// 联机战斗共用一个规则进程。输入输出仅限父进程的 JSON 行。
'use strict';
const fs = require('node:fs');
const readline = require('node:readline');
console.log = console.error;
global.window = global;
global.localStorage = { getItem() { return null; }, setItem() {}, removeItem() {} };
for (const [, file] of fs.readFileSync('index.html', 'utf8').matchAll(/<script src="(js\/[\w.-]+\.js)"/g)) {
  if (file === 'js/ui.js') break;
  require('./' + file);
}
const D = global.ArenaDuel;
const C = global.ArenaCombat;
const games = new Map();

function close(g) {
  clearTimeout(g.timer);
  games.delete(g.link);
}
function frame(g) {
  const b = g.b;
  D.captureFx(b);
  b.floats.length = 0;
  if (b.result) { b.phase = 'done'; b.busy = true; b.choiceUntil = 0; clearTimeout(g.timer); }
  const payload = {
    stageSeq: g.stage, revision: ++g.rev, battle: D.pack(b, true),
    remaining: Math.max(0, b.choiceUntil - Date.now()),
  };
  process.stdout.write(JSON.stringify({ link: g.link, host: g.host, guest: g.guest, payload }) + '\n');
}
function later(g, ms, fn) {
  clearTimeout(g.timer);
  g.timer = setTimeout(() => {
    if (games.get(g.link) !== g || g.b.result) return;
    try { fn(g); } catch (e) { console.error(e); close(g); }
  }, ms);
}
function advance(g, manual = false) {
  if (!g.b.result) C.advanceTurn(g.b, { manual });
  g.actions = 0;
  g.b.choiceUntil = 0;
  settle(g);
}
function manualHero(g, hero) {
  return g.humans.includes(hero) && !hero.autoControlled;
}
function markTimedOut(hero) {
  if (!hero) return;
  hero.timeoutStreak = Math.max(0, Number(hero.timeoutStreak) || 0) + 1;
  if (hero.timeoutStreak >= 3) {
    hero.autoControlled = true;
    hero.autoReason = 'timeout';
  }
}
function settle(g) {
  const b = g.b;
  const h = C.activeHeroOf(b);
  clearTimeout(g.timer);
  if (b.result) return frame(g);
  if (!h) throw Error('missing active hero');
  const canAct = C.hasAvailableAction(b, h);
  const human = manualHero(g, h);
  b.phase = human ? 'player' : h.side;
  b.busy = !human || !canAct;
  if (!b.busy) {
    b.choiceUntil ||= Date.now() + D.CHOICE_MS;
    later(g, Math.max(0, b.choiceUntil - Date.now()), () => {
      markTimedOut(h);
      D.randomTurn(b, h);
      advance(g);
    });
  } else {
    b.choiceUntil = 0;
    later(g, canAct ? 140 : 220, canAct ? aiStep : advance);
  }
  frame(g);
}
function aiStep(g) {
  const b = g.b;
  const h = C.activeHeroOf(b);
  if (manualHero(g, h)) return settle(g);
  if (!h?.alive || ++g.actions > 8) return advance(g);
  let a = global.ArenaAI.chooseAction(b, h);
  if (!a && C.canBasicAttack(h).ok && !h.flags.skipTurn) {
    const target = C.pickTargets(b, h, 'enemy', null)[0];
    if (target) a = { kind: 'basic', targetUid: target.uid };
  }
  if (!a) return advance(g);
  const move = a.kind === 'card' ? { ...a, kind: 'playCard', primaryUid: a.targetUid } : a;
  const res = D.applyBattleMove(b, h, move);
  if (!res?.ok) {
    if (move.kind === 'flower') { h.flags.flowerSkip = true; return aiStep(g); }
    return advance(g);
  }
  frame(g);
  if (!b.result) later(g, 330, move.kind === 'basic' ? advance : aiStep);
}
function open(req) {
  const { link, from: host, to: guest, payload: { battle: b, stageSeq: stage } } = req;
  const old = games.get(link);
  if (old && old.stage >= stage) return;
  if (!Number.isSafeInteger(stage) || !b?.id || b.allies.length !== 3 || b.enemies.length !== 3 ||
      b.companions.length + b.clones.length > 32 || games.size >= 64 && !old) return;
  D.restore(b);
  const humans = [b.allies[0], b.allies.find(h => h.onlineHuman && h.clientId === guest)];
  if (!humans[1] || humans[0] === humans[1]) return;
  if (old) close(old);
  const g = { link, host, guest, b, stage, humans, rev: 0, actions: 0, seen: new Set(), last: Date.now() };
  games.set(link, g);
  humans[0].clientId = host;
  for (const h of humans) { h.autoControlled = false; h.autoSeq = 0; h.timeoutStreak = 0; h.autoReason = ''; h.ack = null; }
  b.actionVersion = 0;
  b.choiceUntil = 0;
  b.busy = true;
  b.serverStage = stage;
  frame(g);
  later(g, 1300, settle);
}
function handle(req) {
  if (req.type === 'duel_open') return open(req);
  const g = games.get(req.link);
  if (!g) return;
  if (req.type === 'duel_drop') return close(g);
  const b = g.b;
  const a = req.payload;
  const h = req.from === g.host ? g.humans[0] : req.from === g.guest ? g.humans[1] : null;
  if (!h || a.battleId !== b.id || a.stage !== g.stage) return;
  if (req.type === 'duel_close' && req.from === g.host) return close(g);
  g.last = Date.now();
  if (req.type === 'duel_sync' || b.result) return frame(g);
  if (req.type === 'duel_auto') {
    if (Number.isSafeInteger(a.seq) && a.seq > h.autoSeq) {
      h.autoControlled = !!a.on;
      h.autoSeq = a.seq;
      if (b.activeUid === h.uid && (!b.busy || !h.autoControlled)) return settle(g);
    }
    return frame(g);
  }
  if (req.type !== 'duel_action' || !a.actionId || g.seen.has(a.actionId)) return frame(g);
  g.seen.add(a.actionId);
  if (g.seen.size > 256) g.seen.delete(g.seen.values().next().value);
  const ack = h.ack = { id: a.actionId };
  const potion = a.kind === 'potion';
  if (!potion && (a.turn !== D.turnKey(b) || b.activeUid !== h.uid || b.busy || h.autoControlled || b.choiceUntil <= Date.now())) {
    ack.reason = '回合已更新，请重新选择';
    return frame(g);
  }
  const result = D.applyBattleMove(b, h, a);
  if (!result?.ok) { ack.reason = result?.reason || '当前无法执行该操作'; return frame(g); }
  h.timeoutStreak = 0;
  h.autoReason = '';
  if (potion || b.result) return frame(g);
  b.actionVersion++;
  if (a.kind !== 'keep') b.choiceUntil = 0;
  if (a.kind === 'endTurn' || !C.hasAvailableAction(b, h)) return advance(g, a.kind === 'endTurn' && !!a.manual);
  settle(g);
}

setInterval(() => {
  for (const g of games.values()) if (Date.now() - g.last > (g.b.result ? 60000 : 180000)) close(g);
}, 15000).unref();
const input = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
input.on('line', line => {
  try { handle(JSON.parse(line)); } catch (e) { console.error(e); }
});
input.on('close', () => process.exit(0));
