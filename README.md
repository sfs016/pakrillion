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
| `KV_REST_API_URL`, `KV_REST_API_TOKEN` | Recommended | A Redis store. Turns on real score curves, real "x% said this" numbers and player reports, and enforces one answer per round across all servers. Until then the curve is an estimate and says so. |
| `GEMINI_API_KEY` or `OPENAI_API_KEY` | Optional | An AI judge for answers the bank doesn't know. It costs money per call. |

`SITE_URL` in `lib/config.ts` is `https://pakrillion.com`. Change it if the address changes.

## Scoring

| Tier | Points |
| --- | --- |
| Chai Tapri | 10 |
| Jugaad (wrong, but witty) | 15 |
| Galli Cricket | 30 |
| Hidden Gem | 60 |
| K2 Summit | 85 |
| One in a Pakrillion | 100 |
| Miss | 0 |

Each point is 10 metres, so a perfect day is 7,000 m.

Spelling variants of Roman Urdu are accepted automatically ("biryani", "biriyani"). A likely typo is never assumed: the player is asked "Did you mean…?" and gets eight extra seconds once.

## Add questions

New questions are drafted in batches, checked by a script, approved by a person and scheduled by date:

```bash
npm run questions -- status                       # how many unplayed ones are left
npm run questions -- check drafts.json            # spelling clashes, thin lists, missing sources
npm run questions -- review drafts.json page.html # a page to read and approve
npm run questions -- approve drafts.json --all    # or list the ids to approve
```

Approved questions go in `data/approved.json`, and `data/calendar.json` says which seven play on each date. Days it doesn't cover are dealt from the hand-written questions. [Writing new questions](docs/writing-questions.md) has the format and the rules.

The first 70 questions are in `data/prompts/`, one file per theme. You can edit their answers freely. Set `pool: "endless"` to keep one out of the daily rounds.

The bank is server-only. Importing it into a browser component fails the build.

## Where things are

| Path | What |
| --- | --- |
| `app/api/` | Start a flight, get the next question, grade, report |
| `lib/server/` | Matching, daily schedule, sealed rounds, AI judge, storage |
| `lib/scene/` | The pixel-art skies, drawn in code |
| `lib/audio.ts` | All sound, synthesised in the browser |
| `components/` | Screens |

## Credits

Inspired by the rare-answer game [Krillion](https://krillion.io), and not affiliated with it. Code, art, sound and questions here are original. Fonts are Pixelify Sans, Outfit, Silkscreen and Noto Nastaliq Urdu, all under the SIL Open Font License.
