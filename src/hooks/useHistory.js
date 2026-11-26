import { useState } from 'react';
import { load, save, MAX_HISTORY } from '../lib/storage';

export default function useHistory() {
  const [list, setList] = useState(() => load('history', []));
  const write = (l) => { save('history', l); setList(l); };

  // add or update by match id, newest first, keep only the last MAX_HISTORY
  const add = (rec) => {
    const rest = load('history', []).filter((x) => x.id !== rec.id);
    write([rec, ...rest].sort((a, b) => b.id - a.id).slice(0, MAX_HISTORY));
  };
  const remove = (id) => write(load('history', []).filter((x) => x.id !== id));
  const clear = () => write([]);

  return { list, add, remove, clear };
}
