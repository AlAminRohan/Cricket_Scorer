import { ov } from '../../lib/cricket';

export default function Scoreboard({ M }) {
  const inn = M.inn;
  const bt = M.teams[inn.bat];
  const crr = inn.balls ? ((inn.runs / inn.balls) * 6).toFixed(2) : '0.00';
  const left = M.overs * 6 - inn.balls;

  return (
    <section className="glass">
      <h2 className="label">{bt.name} batting · innings {M.target !== null ? 2 : 1}</h2>
      <div className="flex items-end justify-between gap-2.5">
        <div className="text-6xl font-extrabold leading-none tracking-tighter">
          {inn.runs}<small className="text-3xl font-semibold text-muted">/{inn.wkts}</small>
        </div>
        <div className="text-right text-[13px] leading-7 text-muted">
          Overs <b className="text-lg text-ink">{ov(inn.balls)}</b> / {M.overs}
          <br />Run rate {crr}
        </div>
      </div>
      <div className="note mt-3.5">
        {M.target !== null && !inn.ended
          ? <>{bt.name} need <b>{M.target - inn.runs}</b> more from <b>{left}</b> balls</>
          : M.target === null && `${M.overs} over match · 6 balls per over`}
        {M.target !== null && inn.ended && 'Innings finished'}
      </div>
    </section>
  );
}
