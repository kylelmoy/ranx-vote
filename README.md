# ranx-vote

A simple web app for creating ranked-choice voting ballots, collecting responses, and determining a winner using the instant-runoff algorithm.

**Live:** [ranx-vote.kylelmoy.com](https://ranx-vote.kylelmoy.com)

## Features

- **Create ballots** — give your ballot a name, description, and any number of options. Options can optionally include images and external links.
- **Share ballots** — each ballot gets a unique shareable link for collecting votes.
- **Rank and vote** — voters drag and drop options into their preferred order.
- **View results** — see the winner (or tie) and a round-by-round elimination breakdown, with per-round voter attribution.

## How ranked-choice voting works

Votes are tallied using the **instant-runoff** method:

1. Each voter ranks all candidates from most to least preferred.
2. First-choice votes are counted. If any candidate has a majority (> 50%), they win.
3. If no majority, the candidate(s) with the fewest votes are eliminated.
4. Ballots for eliminated candidates transfer to each voter's next remaining choice.
5. Steps 2–4 repeat until a winner emerges or a tie is detected.

If all remaining candidates are tied, the tie-break uses the sum of each candidate's ranked positions across all ballots — the candidate with the lower sum (ranked higher overall) wins. If sums are also equal, the result is reported as a tie.

## Tech stack

| Layer | Library |
|---|---|
| Framework | [Next.js](https://nextjs.org/) (App Router) |
| UI | [Once UI](https://once-ui.com/) |
| Drag-and-drop | [@hello-pangea/dnd](https://github.com/hello-pangea/dnd) |
| Database | MongoDB |
| Language | TypeScript |
| Formatter | Biome |

## Getting started

### Prerequisites

- Node.js 20+
- A MongoDB connection string

### Environment variables

Create a `.env.local` file at the project root:

```
MONGODB_URI=<your MongoDB connection string>
```

### Install and run

```bash
npm install
npm run dev
```

The app will be available at `http://localhost:3000`.

### Build for production

```bash
npm run build
npm start
```