export const clone = (o) => JSON.parse(JSON.stringify(o));
export const ov = (balls) => Math.floor(balls / 6) + '.' + (balls % 6);

export const freshToss = { caller: 0, call: 'Heads', result: null, spin: false, winner: null, choice: null };

export const newInn = (bat) => ({
  bat, runs: 0, wkts: 0, balls: 0,
  st: null, ns: null,
  stats: {}, bowl: {},
  bowler: null, last: null,
  over: [], ended: false,
});

export const newMatch = ({ teams, overs, first }) => ({
  id: Date.now(), teams, overs, target: null, first: null, inn: newInn(first),
});

const swap = (i) => { const t = i.st; i.st = i.ns; i.ns = t; };
const bowlerOf = (i) => i.bowl[i.bowler] || (i.bowl[i.bowler] = { b: 0, r: 0, w: 0 });

/** Legal delivery: runs off the bat, or a wicket. Mutates the (cloned) match. */
export function applyBall(m, { runs = 0, kind = null, who = 'st' }) {
  const i = m.inn;
  const n = m.teams[i.bat].players.length;
  const bs = i.stats[i.st];
  const bw = bowlerOf(i);
  i.balls++; bs.b++; bw.b++;

  if (kind) {
    i.wkts++;
    if (kind !== 'Run out') bw.w++;
    const out = who === 'ns' ? i.ns : i.st;
    i.stats[out].out = kind;
    i.over.push('W');
    if (who === 'ns') i.ns = null; else i.st = null;
  } else {
    i.runs += runs; bs.r += runs; bw.r += runs;
    i.over.push(runs === 0 ? '•' : String(runs));
    if (runs % 2 === 1) swap(i);
  }

  if (i.wkts >= n - 1 || i.balls >= m.overs * 6 || (m.target !== null && i.runs >= m.target)) {
    i.ended = true;
    return 'end';
  }
  if (i.balls % 6 === 0) {
    swap(i); i.last = i.bowler; i.bowler = null; i.over = [];
    return 'over';
  }
  return null;
}

/** Wide ('Wd') or no ball ('Nb'): 1 penalty run + x extra runs, not a legal ball. */
export function applyExtra(m, type, x) {
  const i = m.inn;
  const bw = bowlerOf(i);
  i.runs += 1 + x; bw.r += 1 + x;
  if (type === 'Nb') { i.stats[i.st].r += x; i.stats[i.st].b++; }
  i.over.push(type + (x ? '+' + x : ''));
  if (x % 2 === 1) swap(i);
  if (m.target !== null && i.runs >= m.target) i.ended = true;
}

export function resultOf(M) {
  const i = M.inn;
  const bt = M.teams[i.bat];
  if (M.target === null) {
    return {
      final: false,
      title: `Innings over: ${i.runs}/${i.wkts} in ${ov(i.balls)} overs`,
      detail: `${M.teams[1 - i.bat].name} need ${i.runs + 1} to win`,
    };
  }
  const f = M.first;
  const ft = M.teams[f.team];
  const wl = bt.players.length - 1 - i.wkts;
  const d = M.target - 1 - i.runs;
  const title =
    i.runs >= M.target ? `${bt.name} won by ${wl} wicket${wl === 1 ? '' : 's'}`
    : i.runs === M.target - 1 ? 'Match tied'
    : `${ft.name} won by ${d} run${d === 1 ? '' : 's'}`;
  return { final: true, title, detail: `${ft.name} ${f.runs}/${f.wkts} · ${bt.name} ${i.runs}/${i.wkts}` };
}

/** Compact record saved to match history. */
export function toRecord(M) {
  const i = M.inn;
  const complete = M.target !== null && i.ended;
  const line = (team, x) => ({ team, runs: x.runs, wkts: x.wkts, balls: x.balls });
  const innings = [];
  if (M.first) innings.push(line(M.teams[M.first.team].name, M.first));
  innings.push(line(M.teams[i.bat].name, i));
  return {
    id: M.id,
    overs: M.overs,
    complete,
    title: complete ? resultOf(M).title : 'Match not finished',
    innings,
  };
}
