function Row({ name, stat, on }) {
  return (
    <div className="flex justify-between border-b border-ring px-1 py-[11px] text-[15px] last:border-0">
      <b>{name ?? '—'}{on && <span className="text-blue2"> *</span>}</b>
      <span>{stat ? `${stat.r} (${stat.b})` : 'waiting'}</span>
    </div>
  );
}

export default function Crease({ inn, bt }) {
  const row = (i, on) => <Row name={i === null ? null : bt.players[i]} stat={i === null ? null : inn.stats[i]} on={on} />;
  return (
    <section className="glass">
      <h2 className="label">At the crease</h2>
      {row(inn.st, true)}
      {row(inn.ns, false)}
    </section>
  );
}
