import { useState } from 'react';

const RUNS = [['•', 0], ['1', 1], ['2', 2], ['3', 3], ['4', 4], ['6', 6]];

export default function ScoreButtons({ inn, bt, guard, play, playExtra }) {
  const [mode, setMode] = useState(null); // null | 'ro' | 'Wd' | 'Nb'
  const done = (fn) => { fn(); setMode(null); };

  return (
    <section className="glass">
      <div className="grid grid-cols-3 gap-3">
        {RUNS.map(([label, r]) => (
          <button
            key={r}
            aria-label={`${r} runs`}
            className={`btn h-[72px] !p-0 text-[26px] ${r >= 4 ? 'btn-primary' : ''}`}
            onClick={() => done(() => play(r))}
          >{label}</button>
        ))}
      </div>

      {mode === 'Wd' || mode === 'Nb' ? (
        <>
          <h3 className="label mb-2.5 mt-4">
            {mode === 'Wd' ? 'Wide' : 'No ball'}: 1 penalty run added. Any extra runs {mode === 'Wd' ? 'run' : 'off the bat'}?
          </h3>
          <div className="grid grid-cols-3 gap-3">
            {(mode === 'Wd' ? [0, 1, 2, 3, 4] : [0, 1, 2, 3, 4, 6]).map((x) => (
              <button key={x} className="btn h-14 !p-0 text-xl" onClick={() => done(() => playExtra(mode, x))}>+{x}</button>
            ))}
          </div>
          <button className="btn mt-2.5 w-full" onClick={() => setMode(null)}>Cancel</button>
        </>
      ) : mode === 'ro' ? (
        <>
          <h3 className="label mb-2.5 mt-4">Who is run out?</h3>
          <div className="grid grid-cols-2 gap-2.5">
            <button className="btn" onClick={() => done(() => play(0, 'Run out', 'st'))}>{bt.players[inn.st]}</button>
            <button className="btn" onClick={() => done(() => play(0, 'Run out', 'ns'))}>{bt.players[inn.ns]}</button>
          </div>
        </>
      ) : (
        <>
          <div className="mt-3 grid grid-cols-3 gap-2.5">
            <button className="btn btn-rose !px-1.5 !text-[15px]" onClick={() => guard() && setMode('ro')}>Run out</button>
            <button className="btn btn-rose !px-1.5 !text-[15px]" onClick={() => done(() => play(0, 'Catch out', 'st'))}>Catch out</button>
            <button className="btn btn-rose !px-1.5 !text-[15px]" onClick={() => done(() => play(0, 'Bowled', 'st'))}>Bowled</button>
          </div>
          <div className="mt-2.5 grid grid-cols-2 gap-2.5">
            <button className="btn btn-amber !text-[15px]" onClick={() => guard() && setMode('Wd')}>Wide</button>
            <button className="btn btn-amber !text-[15px]" onClick={() => guard() && setMode('Nb')}>No ball</button>
          </div>
        </>
      )}
    </section>
  );
}
