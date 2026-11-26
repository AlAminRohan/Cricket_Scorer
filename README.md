# Cricket Scorer

React + Vite + Tailwind CSS cricket scoring app with a frosted-glass UI.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Structure

```
src/
  App.jsx                    screen switch (setup / match)
  main.jsx, index.css        entry + Tailwind layers and glass tokens
  lib/cricket.js             pure scoring rules (balls, extras, wickets, result)
  hooks/useMatch.js          match state, undo stack, actions
  hooks/useToast.js
  components/
    ui/        Seg, Coin, Toast
    setup/     Setup, TeamCard, Toss
    match/     Match, Scoreboard, Crease, BatterPicker, BowlerPanel,
               ScoreButtons, Summary, InningsResult
```

Colours, shadows and glass tokens live in `src/index.css` (CSS variables, with a dark mode) and `tailwind.config.js`.
