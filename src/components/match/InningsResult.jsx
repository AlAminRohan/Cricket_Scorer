import { resultOf } from '../../lib/cricket';

export default function InningsResult({ M, onNext }) {
  const r = resultOf(M);
  return (
    <section className="glass grid gap-3 text-center">
      <p className="text-[22px] font-extrabold">{r.title}</p>
      <p className="text-[13px] text-muted">{r.detail}</p>
      {!r.final && <button className="btn btn-primary w-full" onClick={onNext}>Start second innings</button>}
    </section>
  );
}
