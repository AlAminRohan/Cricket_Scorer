import { ov } from '../../lib/cricket';

function Table({ title, head, rows }) {
  return (
    <section className="glass">
      <h2 className="label">{title}</h2>
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr>{head.map((h, i) => <th key={h} className={`border-b border-ring py-2 font-semibold text-muted ${i ? 'text-right' : 'text-left'}`}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, k) => (
            <tr key={k}>
              {r.map((c, i) => <td key={i} className={`border-b border-ring py-2 last:border-0 ${i ? 'text-right' : 'text-left'}`}>{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default function Summary({ M }) {
  const inn = M.inn;
  const bt = M.teams[inn.bat];
  const bwT = M.teams[1 - inn.bat];
  return (
    <>
      <Table
        title={`Batting · ${bt.name}`}
        head={['Batter', 'Runs', 'Balls']}
        rows={Object.keys(inn.stats).map((k) => [
          <>{bt.players[k]}<div className="text-xs text-muted">{inn.stats[k].out || 'not out'}</div></>,
          inn.stats[k].r, inn.stats[k].b,
        ])}
      />
      <Table
        title={`Bowling · ${bwT.name}`}
        head={['Bowler', 'Ov', 'Runs', 'Wkt']}
        rows={Object.keys(inn.bowl).map((k) => [bwT.players[k], ov(inn.bowl[k].b), inn.bowl[k].r, inn.bowl[k].w])}
      />
    </>
  );
}
