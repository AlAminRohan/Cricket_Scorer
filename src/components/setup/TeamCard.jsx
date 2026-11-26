export default function TeamCard({ index, team, draft, onName, onDraft, onAdd, onRemove }) {
  const n = team.players.length;
  return (
    <section className="glass">
      <h2 className="label">Team {index + 1}</h2>
      <input className="field" value={team.name} onChange={(e) => onName(e.target.value)} aria-label={`Team ${index + 1} name`} />
      <div className="mt-2.5 flex items-center gap-2.5">
        <input
          className="field"
          placeholder="Player name"
          aria-label="Player name"
          value={draft}
          onChange={(e) => onDraft(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && onAdd()}
        />
        <button className="btn" onClick={onAdd}>Add</button>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {team.players.map((p, k) => (
          <span className="chip" key={k}>
            {p}
            <button
              aria-label={`Remove ${p}`}
              onClick={() => onRemove(k)}
              className="h-6 w-6 rounded-full bg-black/10 text-[15px] leading-none"
            >×</button>
          </span>
        ))}
      </div>
      <div className="mt-2 text-xs text-muted">{n} player{n === 1 ? '' : 's'}</div>
    </section>
  );
}
