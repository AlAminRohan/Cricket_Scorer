import { useEffect, useState } from 'react';
import TeamCard from './TeamCard';
import Toss from './Toss';
import { freshToss, newMatch } from '../../lib/cricket';
import { load, save } from '../../lib/storage';

const DEFAULT = {
  teams: [{ name: 'Team A', players: [] }, { name: 'Team B', players: [] }],
  drafts: ['', ''],
  overs: 5,
  toss: freshToss,
};

export default function Setup({ onStart, toast, canResume, onResume, onHistory, historyCount }) {
  const [init] = useState(() => load('setup', DEFAULT));
  const [teams, setTeams] = useState(init.teams);
  const [drafts, setDrafts] = useState(init.drafts);
  const [overs, setOvers] = useState(init.overs);
  const [toss, setToss] = useState({ ...init.toss, spin: false });

  // keep the setup screen safe through a page refresh
  useEffect(() => { save('setup', { teams, drafts, overs, toss }); }, [teams, drafts, overs, toss]);

  const patchTeam = (i, fn) => setTeams((t) => t.map((x, k) => (k === i ? fn(x) : x)));
  const addPlayer = (i) => {
    const v = drafts[i].trim();
    if (!v) return;
    patchTeam(i, (x) => ({ ...x, players: [...x.players, v] }));
    setDrafts((d) => d.map((x, k) => (k === i ? '' : x)));
  };

  const start = () => {
    if (teams.some((t) => t.players.length < 2)) return toast('Each team needs at least 2 players');
    if (!toss.choice) return toast('Do the toss first');
    const first = toss.choice === 'bat' ? toss.winner : 1 - toss.winner;
    save('setup', { teams, drafts, overs, toss: freshToss }); // next match: same teams, fresh toss
    onStart(newMatch({ teams, overs: Math.max(1, +overs || 1), first }));
  };

  return (
    <>
      <div>
        <h1 className="mx-1.5 mt-1.5 text-[28px] font-extrabold tracking-tight">Cricket Scorer</h1>
        <p className="mx-1.5 mt-1 text-[13px] leading-relaxed text-muted">
          Add both teams and as many players as you need. You pick who bats during the match.
        </p>
      </div>

      <div className="flex gap-2.5">
        {canResume && <button className="btn btn-primary flex-1" onClick={onResume}>Resume match</button>}
        <button className="btn flex-1" onClick={onHistory}>History ({historyCount})</button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {teams.map((team, i) => (
          <TeamCard
            key={i}
            index={i}
            team={team}
            draft={drafts[i]}
            onName={(v) => patchTeam(i, (x) => ({ ...x, name: v }))}
            onDraft={(v) => setDrafts((d) => d.map((x, k) => (k === i ? v : x)))}
            onAdd={() => addPlayer(i)}
            onRemove={(p) => patchTeam(i, (x) => ({ ...x, players: x.players.filter((_, j) => j !== p) }))}
          />
        ))}
      </div>

      <section className="glass">
        <h2 className="label">Overs</h2>
        <input className="field" type="number" min="1" max="100" value={overs} onChange={(e) => setOvers(e.target.value)} />
      </section>

      <Toss teams={teams} toss={toss} setToss={setToss} fresh={freshToss} />

      <button className="btn btn-primary w-full !py-[18px] text-lg" onClick={start}>Start match</button>
    </>
  );
}
