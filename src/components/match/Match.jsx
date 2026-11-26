import { useState } from 'react';
import useMatch from '../../hooks/useMatch';
import Seg from '../ui/Seg';
import Scoreboard from './Scoreboard';
import Crease from './Crease';
import BatterPicker from './BatterPicker';
import BowlerPanel from './BowlerPanel';
import ScoreButtons from './ScoreButtons';
import Summary from './Summary';
import InningsResult from './InningsResult';

export default function Match({ initial, initialStack, onPersist, onNew, toast }) {
  const m = useMatch(initial, initialStack, toast, onPersist);
  const [tab, setTab] = useState('score');
  const { M, inn } = m;
  const bt = M.teams[inn.bat];
  const bwT = M.teams[1 - inn.bat];

  return (
    <>
      <Seg value={tab} onChange={setTab} options={[['score', 'Scoring'], ['sum', 'Summary']]} />
      <Scoreboard M={M} />

      {tab === 'sum' ? (
        <Summary M={M} />
      ) : inn.ended ? (
        <InningsResult M={M} onNext={m.nextInnings} />
      ) : (
        <>
          <Crease inn={inn} bt={bt} />
          {m.pend && <BatterPicker inn={inn} bt={bt} onPick={m.pickBatter} />}
          <BowlerPanel inn={inn} bwT={bwT} shake={m.shake} onPick={m.pickBowler} />
          {!m.pend && <ScoreButtons inn={inn} bt={bt} guard={m.guard} play={m.play} playExtra={m.playExtra} />}
        </>
      )}

      <div className="grid grid-cols-2 gap-2.5">
        <button className="btn" disabled={!m.canUndo} onClick={m.undo}>Undo last ball</button>
        <button className="btn" onClick={onNew}>New match</button>
      </div>
    </>
  );
}
