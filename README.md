# NewsFunki

A React app built with [Vite](https://vite.dev).

Put your [newsapi.org](https://newsapi.org) key in `.env.local`:

```
REACT_APP_API=your-key
```

The key ends up in the browser bundle, so anyone who opens the site can read it.
Only use a key you can afford to have copied, or call the API from a server instead.

| Command | What it does |
| --- | --- |
| `npm start` | Dev server on http://localhost:3000 |
| `npm test` | Run the tests |
| `npm run build` | Production build in `build/` |
