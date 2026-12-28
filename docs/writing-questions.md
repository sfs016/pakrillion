# Writing new questions

How a weekly batch is written, checked and put on the calendar. Whoever or whatever writes the batch follows the same steps.

## The steps

1. `npm run questions -- status` shows how many unplayed questions are left.
2. Write 14 drafts as one JSON list, outside this repository. The repository is public, so drafts here would give away answers early.
3. `npm run questions -- check drafts.json` until nothing says "fix".
4. `npm run questions -- review drafts.json review.html` makes the page the owner reads.
5. **Wait for the owner's yes.** Nothing is approved without it.
6. `npm run questions -- approve drafts.json id-one id-two` (or `--all`) adds the approved ones to `data/approved.json` and re-plans `data/calendar.json`.
7. `npm test`, then push.

Each day gets two new questions and five that have rested longest. A question normally waits 14 days before it repeats, or less while the bank is small. Today and the next three days never change. A question with `"on": "2027-08-14"` plays on that date only, for Eid, Independence Day and so on.

## Choosing questions

Each batch of 14 should cover at least five categories and mix:

- **Niche desi** (about 5): things you only know from growing up in it.
- **South Asian** (about 4): anyone from Delhi, Dhaka or Colombo can play too.
- **Pakistanis abroad** (about 2): Bradford, Brampton, Dubai, Houston.
- **Open to everyone** (about 3): general knowledge with many right answers.

Good questions have many right answers and an obvious one everybody says first. Skip politics that would start a real fight, jokes about sect, caste, ethnicity or skin colour, and anything that needs a ruling on religion.

## Fields

| Field | What goes in it |
| --- | --- |
| `id` | Lower-case words with hyphens. Never reuse or rename one: player stats are stored under it. |
| `category` | `food`, `place`, `sport`, `culture`, `fun` or `world` |
| `question` | Starts with "Name", under 90 letters |
| `gems` | Two 100-point answers: `["Name\|spelling", "one-line fact", "https://source"]`. Satisfying and reachable, not merely the rarest. |
| `traps` | Three 15-point answers: `["Name\|spelling", "comeback"]`. Wrong but witty. Must be truly wrong. |
| `chai` | 10 points. The first thing anyone would say. |
| `galli` | 30 points. Good, but plenty of people know it. |
| `hidden` | 60 points. You have to really know the subject. |
| `summit` | 85 points. Almost nobody gets here. |
| `open` | `true` when there is no fixed list, such as excuses. An answer then counts if it contains a listed phrase. |
| `finite` | `true` when the list holds every right answer, so it may be shorter than 60. |
| `sources` | Pages the list was checked against |
| `note` | What the reviewer should look at twice, in plain words |

Separate answers with `;` and spellings with `|`. Sound-alike spellings match by themselves, so list different words (`dahi`, `yoghurt`), not every vowel. Aim for 60 to 120 answers.

## Facts that have gone wrong before

- **Things that changed:** squash is an Olympic sport only from 2028. Look up anything with a date, record, captain or "latest".
- **Near misses:** Greenland is not a country. Check that every answer fits the question's exact words.
- **Missing answers:** for a list with a definite end, compare with a full list and add what is missing.
- **Good stories:** a fact that sounds too neat needs a source that says it. If none does, choose another fact.
- **Merged answers:** two different things must never share one entry.

Read the source page itself. If something could not be checked, say so in `note`.
