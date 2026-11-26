import { useEffect, useState } from 'react';
import Setup from './components/setup/Setup';
import Match from './components/match/Match';
import History from './components/history/History';
import Toast from './components/ui/Toast';
import useToast from './hooks/useToast';
import useHistory from './hooks/useHistory';
import { toRecord } from './lib/cricket';
import { load, save } from './lib/storage';

export default function App() {
  // current match survives a refresh until the next match is started
  const [saved, setSaved] = useState(() => load('match', null)); // { M, stack } | null
  const [view, setView] = useState(() => {
    const v = load('view', 'setup');
    return v === 'match' && !load('match', null) ? 'setup' : v;
  });
  const [toastState, toast] = useToast();
  const history = useHistory();

  useEffect(() => { save('view', view); }, [view]);

  useEffect(() => {
    if (!saved) return;
    save('match', saved);
    const { M } = saved;
    if (M.target !== null && M.inn.ended) history.add(toRecord(M)); // finished match -> history
  }, [saved]); // eslint-disable-line react-hooks/exhaustive-deps

  const startMatch = (M) => {
    // an unfinished old match with some play goes to history before it is replaced
    if (saved && (saved.M.first || saved.M.inn.balls > 0)) history.add(toRecord(saved.M));
    setSaved({ M, stack: [] });
    setView('match');
  };

  return (
    <div className="mx-auto grid max-w-[560px] gap-4 px-3.5 pb-12 pt-5">
      {view === 'match' && saved && (
        <Match
          key={saved.M.id}
          initial={saved.M}
          initialStack={saved.stack}
          onPersist={setSaved}
          onNew={() => setView('setup')}
          toast={toast}
        />
      )}
      {view === 'history' && (
        <History list={history.list} onBack={() => setView('setup')} onRemove={history.remove} onClear={history.clear} />
      )}
      {(view === 'setup' || (view === 'match' && !saved)) && (
        <Setup
          onStart={startMatch}
          toast={toast}
          canResume={!!saved}
          onResume={() => setView('match')}
          onHistory={() => setView('history')}
          historyCount={history.list.length}
        />
      )}
      <Toast msg={toastState.msg} show={toastState.show} />
    </div>
  );
}
