import { ov } from '../../lib/cricket';

const tone = (x) =>
  x === 'W' ? 'bg-soft-rose'
  : x === '4' || x === '6' ? 'bg-gradient-to-b from-blue1 to-blue2 text-[#06141B]'
  : /^(Wd|Nb)/.test(x) ? 'bg-soft-amber'
  : 'bg-glass2';

export default function BowlerPanel({ inn, bwT, shake, onPick }) {
  return (
    <section className="glass">
      <h2 className="label">Bowler ({bwT.name})</h2>
      <select
        className={`field appearance-none ${shake ? 'animate-pulseRing' : ''}`}
        value={inn.bowler === null ? '' : inn.bowler}
        onChange={(e) => onPick(e.target.value)}
        aria-label="Bowler"
      >
        <option value="">Choose bowler</option>
        {bwT.players.map((p, i) => {
          const b = inn.bowl[i] || { b: 0, r: 0, w: 0 };
          return (
            <option key={i} value={i} disabled={inn.last === i}>
              {p} — {ov(b.b)} ov, {b.r} runs, {b.w} wkt
            </option>
          );
        })}
      </select>
      <div className="mt-3.5 flex min-h-10 flex-wrap gap-2" aria-label="This over">
        {inn.over.map((x, k) => (
          <span key={k} className={`grid h-10 min-w-10 place-items-center rounded-full border border-ring px-2.5 text-sm font-bold shadow-pill ${tone(x)}`}>
            {x}
          </span>
        ))}
      </div>
    </section>
  );
}
