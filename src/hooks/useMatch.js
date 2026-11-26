import { useEffect, useState } from 'react';
import { clone, applyBall, applyExtra, newInn } from '../lib/cricket';

export default function useMatch(initial, initialStack, toast, onPersist) {
  const [M, setM] = useState(initial);
  const [stack, setStack] = useState(initialStack);
  useEffect(() => { onPersist({ M, stack }); }, [M, stack]); // eslint-disable-line react-hooks/exhaustive-deps
  const [shake, setShake] = useState(false);
  const inn = M.inn;
  const pend = !inn.ended && (inn.st === null || inn.ns === null);

  const guard = () => {
    if (inn.ended) return false;
    if (pend) { toast('Choose the batter first'); return false; }
    if (inn.bowler === null) {
      setShake(true); setTimeout(() => setShake(false), 1000);
      toast('Pick a bowler for this over');
      return false;
    }
    return true;
  };

  const commit = (fn) => {
    const m = clone(M);
    const r = fn(m);
    setStack((s) => [...s, JSON.stringify(M)]);
    setM(m);
    if (r === 'over') toast('Over complete. Pick the next bowler');
  };

  const play = (runs, kind, who) => { if (guard()) commit((m) => applyBall(m, { runs, kind, who })); };
  const playExtra = (type, x) => { if (guard()) commit((m) => applyExtra(m, type, x)); };

  const undo = () => {
    if (!stack.length) return;
    setM(JSON.parse(stack[stack.length - 1]));
    setStack((s) => s.slice(0, -1));
  };

  const nextInnings = () => {
    const m = clone(M);
    m.first = { team: inn.bat, runs: inn.runs, wkts: inn.wkts, balls: inn.balls };
    m.target = inn.runs + 1;
    m.inn = newInn(1 - inn.bat);
    setM(m); setStack([]);
  };

  const pickBatter = (i) => {
    const m = clone(M);
    const slot = inn.st === null ? 'st' : 'ns';
    m.inn.stats[i] = { r: 0, b: 0 };
    m.inn[slot] = i;
    setM(m);
  };

  const pickBowler = (v) => {
    const m = clone(M);
    m.inn.bowler = v === '' ? null : +v;
    setM(m);
  };

  return { M, inn, pend, shake, canUndo: stack.length > 0, guard, play, playExtra, undo, nextInnings, pickBatter, pickBowler };
}
