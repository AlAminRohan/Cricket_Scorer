import Seg from '../ui/Seg';
import Coin from '../ui/Coin';

export default function Toss({ teams, toss, setToss, fresh }) {
  const { caller, call, result, spin, winner, choice } = toss;

  const flip = () => {
    setToss((t) => ({ ...t, spin: true }));
    setTimeout(() => setToss((t) => {
      const r = Math.random() < 0.5 ? 'Heads' : 'Tails';
      return { ...t, spin: false, result: r, winner: t.call === r ? t.caller : 1 - t.caller };
    }), 1200);
  };

  const wn = winner !== null ? teams[winner].name : '';
  const first = choice === 'bat' ? winner : 1 - winner;

  return (
    <section className="glass">
      <h2 className="label">Toss</h2>

      {spin && (
        <div className="flex items-center gap-3"><Coin spin /><div>Flipping the coin...</div></div>
      )}

      {!spin && !result && (
        <div className="grid gap-3">
          <div className="flex items-center gap-3">
            <Coin />
            <div className="grid flex-1 gap-2.5">
              <Seg value={caller} onChange={(k) => setToss({ ...toss, caller: k })} options={[[0, teams[0].name], [1, teams[1].name]]} />
              <Seg value={call} onChange={(k) => setToss({ ...toss, call: k })} options={[['Heads', 'Heads'], ['Tails', 'Tails']]} />
            </div>
          </div>
          <p className="text-[13px] text-muted">{teams[caller].name} calls {call}</p>
          <button className="btn btn-primary w-full" onClick={flip}>Flip coin</button>
        </div>
      )}

      {!spin && result && (
        <div className="grid gap-3">
          <div className="flex items-center gap-3">
            <Coin face={result[0]} />
            <div>
              <p className="mb-1.5 text-lg font-extrabold">{wn} won the toss</p>
              <p className="text-[13px] text-muted">It landed on {result}. {teams[caller].name} called {call}.</p>
            </div>
          </div>
          {!choice ? (
            <>
              <h3 className="label !mb-0 mt-1">{wn} choose to</h3>
              <Seg value={null} onChange={(k) => setToss({ ...toss, choice: k })} options={[['bat', 'Bat first'], ['bowl', 'Bowl first']]} />
            </>
          ) : (
            <>
              <div className="note">{wn} chose to {choice}. {teams[first].name} bats first.</div>
              <button className="btn w-full" onClick={() => setToss(fresh)}>Toss again</button>
            </>
          )}
        </div>
      )}
    </section>
  );
}
