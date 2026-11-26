export default function BatterPicker({ inn, bt, onPick }) {
  const avail = bt.players.map((_, i) => i).filter((i) => !inn.stats[i]);
  const title =
    inn.st === null && inn.ns === null ? 'Choose striker (faces the first ball)'
    : inn.wkts === 0 ? 'Choose non-striker'
    : 'Who bats next?';
  return (
    <section className="glass">
      <h2 className="label">{title}</h2>
      <div className="flex flex-wrap gap-2.5">
        {avail.map((i) => (
          <button key={i} className="btn" onClick={() => onPick(i)}>{bt.players[i]}</button>
        ))}
      </div>
    </section>
  );
}
