# Pakrillion

A daily rare-answer trivia game for Pakistanis everywhere. You get a question, three seconds to read it and 25 to answer. Any right answer scores, but the fewer people who would think of it, the further you fly.

- **The Daily Descent:** seven questions, the same for everyone. A new set starts at midnight in Pakistan.
- **Endless Flight:** three lives. Every 250 points earns one back.
- **Two drop zones:** K2 at dawn, and Lahore at night by the Minar-e-Pakistan.

## Run it

Needs Node 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # question bank, matching and game rules
npm run typecheck
npm run build
```

It works with no settings at all.

## Put it online

Import the repository in Vercel; the defaults are right. Then set the variables in `.env.example`:

| Variable | Needed? | What it does |
| --- | --- | --- |
| `SESSION_SECRET` | Yes, before launch | Seals the round so players can't read or change it. Without it, the server falls back to a value that could be guessed. |
| `KV_REST_API_URL`, `KV_REST_API_TOKEN` | Recommended | A Redis store. Turns on real score curves, answer stats, player flags and the review page, and enforces one answer per round across all servers. Until then the curve is an estimate and says so. Preview deployments keep their data apart from the live game's. |
| `REVIEW_KEY` | With the store | The password for `/review`. 12 characters or more. |
| `GEMINI_API_KEY` or `OPENAI_API_KEY` | Optional | An AI judge for answers the bank doesn't know. It costs money per call. |

`SITE_URL` in `lib/config.ts` is the address used in link previews. Set `NEXT_PUBLIC_SITE_URL` to change it. Shared results use the address the player is on.

## Scoring

| Tier | Points |
| --- | --- |
| NPC (says what everyone says) | 10 |
| Oversmart (wrong, but witty) | 15 |
| Mohalla Famous (known on your street) | 30 |
| Main Character (the star) | 60 |
| Baap Level (the boss) | 85 |
| One in a Pakrillion | 100 |
| Miss | 0 |

Seven rounds of up to 100 points make 700. Each point is 10 metres of fall in the scene.

Spelling variants of Roman Urdu are accepted automatically ("biryani", "biriyani"). A likely typo is never assumed: the player is asked "Did you mean…?" and gets eight extra seconds once.

## Add questions

Questions live in `data/prompts/`, one file per theme. Copy an existing entry and give it:

- a unique `id` and `question`
- two `gems` (100 points), each with a one-line fact
- `traps` (15 points): wrong but funny answers, each with a quip
- answers in four bands: `chai` (10 points), `galli` (30), `hidden` (60) and `summit` (85), with 25 or more in total

Separate answers with `;` and alternative spellings with `|`. Set `pool: "endless"` to keep a question out of the daily rounds. `npm test` catches missing parts, answers that clash and thin lists. Editing or adding daily questions changes which ones appear on upcoming days.

The bank is server-only. Importing it into a browser component fails the build.

## Review player suggestions

Players can flag a rejected answer with one tap, or suggest a missing one from the flight log. Open `/review` and enter `REVIEW_KEY` to see them, most flagged first, followed by answers that were typed and rejected at least twice.

For each one, add it as a new answer in a tier, add it as another spelling of an existing answer, or dismiss it. Additions live in the Redis store and count within a minute, with no deploy. They can be removed on the same page. Scores already flown don't change.

## Where things are

| Path | What |
| --- | --- |
| `app/api/` | Start a flight, get the next question, grade, report |
| `app/review/` | The private page for player suggestions |
| `lib/server/` | Matching, daily schedule, sealed rounds, AI judge, storage, suggestions, stats |
| `lib/scene/` | The pixel-art skies, drawn in code |
| `lib/audio.ts` | All sound, synthesised in the browser |
| `components/` | Screens |

## Credits

Inspired by the rare-answer game [Krillion](https://krillion.io), and not affiliated with it. Code, art, sound and questions here are original. Fonts are Pixelify Sans, Outfit and Silkscreen, all under the SIL Open Font License.
