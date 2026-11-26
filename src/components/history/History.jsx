import { ov } from '../../lib/cricket';
import { MAX_HISTORY } from '../../lib/storage';

const fmt = (t) => new Date(t).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });

export default function History({ list, onBack, onRemove, onClear }) {
  return (
    <>
      <div className="flex items-center justify-between">
        <h1 className="mx-1.5 text-[28px] font-extrabold tracking-tight">Match history</h1>
        <button className="btn !py-2.5" onClick={onBack}>Back</button>
      </div>
      <p className="mx-1.5 text-[13px] text-muted">The last {MAX_HISTORY} matches are saved on this device.</p>

      {list.length === 0 && (
        <section className="glass text-center text-muted">No matches yet. Finished matches show up here.</section>
      )}

      {list.map((r) => (
        <section className="glass" key={r.id}>
          <div className="flex justify-between text-xs text-muted">
            <span>{fmt(r.id)} · {r.overs} overs</span>
            <span>{r.complete ? 'Completed' : 'Not finished'}</span>
          </div>
          <p className="my-2 text-lg font-extrabold">{r.title}</p>
          {r.innings.map((x, k) => (
            <div key={k} className="flex justify-between border-b border-ring py-2 text-[15px] last:border-0">
              <b>{x.team}</b>
              <span>{x.runs}/{x.wkts} <span className="text-muted">({ov(x.balls)} ov)</span></span>
            </div>
          ))}
          <button className="btn mt-3 !px-4 !py-2 !text-sm" onClick={() => onRemove(r.id)}>Delete</button>
        </section>
      ))}

      {list.length > 0 && (
        <button className="btn w-full" onClick={() => confirm('Delete all saved matches?') && onClear()}>Clear history</button>
      )}
    </>
  );
}
