// Everything is stored in the browser (localStorage) on this device.
export const MAX_HISTORY = 10; // change to 5 if you only want the last 5 matches

const KEY = {
  match: 'cricket.match',     // current match + undo stack
  view: 'cricket.view',       // which screen you were on
  setup: 'cricket.setup',     // team names, players, overs
  history: 'cricket.history', // last finished matches
};

export const load = (k, fallback) => {
  try {
    const v = localStorage.getItem(KEY[k]);
    return v ? JSON.parse(v) : fallback;
  } catch { return fallback; }
};
export const save = (k, v) => { try { localStorage.setItem(KEY[k], JSON.stringify(v)); } catch { /* storage full or blocked */ } };
export const remove = (k) => { try { localStorage.removeItem(KEY[k]); } catch { /* ignore */ } };
