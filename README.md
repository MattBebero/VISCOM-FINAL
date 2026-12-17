# SDG 6: Clean Water and Sanitation

A static website about UN Sustainable Development Goal 6, Clean Water and Sanitation. Built as a VISCOM final project.

## Stack

| Layer      | Choice                                         |
| ---------- | ---------------------------------------------- |
| Markup     | HTML5                                          |
| Styles     | Plain CSS with custom properties (design tokens) |
| Scripts    | Vanilla JavaScript ES modules                  |
| Hosting    | Vercel static hosting (+ optional serverless functions in `api/`) |
| Build step | None                                           |

## Folder structure

```
.
├── index.html          # Page markup
├── css/
│   ├── tokens.css      # Design tokens (colours, fonts, spacing...), filled in when the design arrives
│   └── style.css       # Minimal reset + site styles
├── js/
│   └── main.js         # Entry ES module
├── api/                # Vercel serverless functions (server-side only; can read secrets)
├── Assets/             # Canva SVG exports (the SDG 6 reference PDF stays local, see .gitignore)
├── .env                # Local secrets, gitignored, never committed
├── .env.example        # Committed template: variable names only
├── vercel.json         # Vercel config (clean URLs, no trailing slash)
├── .prettierrc         # Formatter settings
└── .claude/launch.json # Local preview server config
```

## Design tokens

All colours, fonts, font sizes, spacing, radii and the max content width live in `css/tokens.css`. They are blank placeholders for now and will be filled in once the visual design is supplied. Use them in `style.css` via `var(--token-name)`.

## Local preview

Requires Node.js (for `npx`):

```sh
npx serve . -l 3000
```

Then open http://localhost:3000.

## Formatting

```sh
npx prettier --write .
```

## Deploying

The site deploys to Vercel from this GitHub repo:

- Push to `main`: production deployment.
- Push to any other branch (or open a pull request): preview deployment with its own URL.

Vercel project settings:

- Framework preset: **Other**
- Build command: none (leave empty / override to empty)
- Install command: none
- Output directory: `.`

## Secrets & API keys

**Never put API keys or secrets in HTML, CSS or JS files.** In a static site every file is downloaded by the browser, so anything in them is public. This repo is also public on GitHub.

Instead:

1. Keep secrets in the local `.env` file (gitignored). List only the variable *names* in `.env.example`.
2. Add the same variables in **Vercel → Project Settings → Environment Variables**.
3. Call third-party APIs from a serverless function in `api/`, which runs on Vercel's servers and reads the key from `process.env.NAME`. The browser calls your function (`fetch("/api/example")`), never the third-party API directly.

Example `api/example.js` (illustration only, not a real file in this repo):

```js
export async function GET() {
  const key = process.env.EXAMPLE_API_KEY;
  if (!key) {
    return Response.json({ error: "EXAMPLE_API_KEY is not set" }, { status: 500 });
  }

  const res = await fetch("https://api.example.com/data", {
    headers: { Authorization: `Bearer ${key}` },
  });

  return Response.json(await res.json(), { status: res.status });
}
```

Front end:

```js
const data = await fetch("/api/example").then((r) => r.json());
```

Note: `npx serve` only serves static files, so `api/` functions do not run in local preview. Use `npx vercel dev` (after linking the project) to test them locally.
