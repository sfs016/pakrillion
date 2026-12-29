# Writing new questions

How a weekly batch is written, checked and put on the calendar. Whoever or whatever writes the batch follows the same steps.

## The steps

1. `npm run questions -- status` shows how many unplayed questions are left.
2. Write 14 drafts as one JSON list, outside this repository. The repository is public, so drafts here would give away answers early.
3. `npm run questions -- check drafts.json` until nothing says "fix".
4. `npm run questions -- review drafts.json review.html` makes the page the owner reads.
5. **Wait for the owner's yes.** Nothing is approved without it.
6. `npm run questions -- approve drafts.json id-one id-two` (or `--all`) adds the approved ones to `data/approved.json` and re-plans `data/calendar.json`.
7. `npm test`, push, and merge before the date the command prints. If that date has passed, run `git fetch` and `npm run questions -- plan`, then push again.

Each day gets two new questions and five that have rested longest. A question normally waits 14 days before it repeats, or less while the bank is small. Players can open any earlier day, so a day that has begun must keep its questions for good. Planning therefore starts from the live calendar and leaves today and the next three days alone. A question with `"on": "2027-08-14"` plays on that date only, for Eid, Independence Day and so on.

## Choosing questions

Every batch should feel written this week. Of 14 questions, over at least five categories:

- **On right now** (about 6): what Pakistan is watching, playing, streaming, ordering and joking about this month. Take these from the trend sources below, never from memory.
- **Painfully relatable** (about 4): ride-hailing, rishtas, group chats, weddings, university, office. Things people screenshot and send to a cousin.
- **Pakistanis abroad** (about 2): Bradford, Brampton, Dubai, Houston.
- **Classics everyone can play** (about 2): cricket, food, cities, old television, with many right answers.

Skip anything that reads like a school quiz: rivers, capitals, flags, elements.

**Jokes:** one short line, dry and specific, in the voice of the funniest cousin in the group chat. "341 views. 300 of them were you, checking." beats any pun. Laugh with people, never at a private person. Every trap scores 15 because it is wrong but witty, so the comeback has to earn it.

**Going stale:** slang and memes last months, not years. Give a question about a passing trend a `note` with the month to look at it again. When a question has gone flat, add its id to `data/retired.json`: it gets no new dates, but days already played keep it.

Good questions have many right answers and an obvious one everybody says first. Skip politics that would start a real fight, jokes about sect, caste, ethnicity or skin colour, and anything that needs a ruling on religion.

## Where to look for ideas and answers

- **What is trending:** Brandsynario's meme and drama round-ups, Dawn Images, Express Tribune's life and style pages, Google's Year in Search for Pakistan, Spotify Wrapped and the weekly charts, and trend pieces in Daily Times and Pakistan Today. Use pages from the last two months, and note the date.
- **Full lists:** Wikipedia's "List of ..." pages for actors, dramas, films, musicians, cricket grounds, cities, landmarks and internet memes. Compare the draft with the list and add what is missing.
- **What people grew up with:** MangoBaaz, Brandsynario, Dawn Images, The Express Tribune, The News and Geo. Their listicles show which snacks, shows, superstitions and memes people still talk about.
- **Facts for gems:** Wikipedia, Dawn, the Nobel Prize and Guinness sites, or the organisation itself.

Take topics and facts, never sentences or jokes. MangoBaaz pages often will not load for a script, so use its headlines for topics and check the facts somewhere else. Lists on news sites contain mistakes too: one put an Indian town in Pakistan.

Leave out private people's embarrassing clips, slurs and party insults.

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

Urdu, Hindi, Punjabi and Bangla script is matched by sound against the Roman spellings, so include the Urdu word in Roman letters (`Mango|aam`) and آم will score. Typos, stretched letters, emoji and "umm I think it's" are handled too.

## Facts that have gone wrong before

- **Things that changed:** squash is an Olympic sport only from 2028. Look up anything with a date, record, captain or "latest".
- **Near misses:** Greenland is not a country. Check that every answer fits the question's exact words.
- **Missing answers:** for a list with a definite end, compare with a full list and add what is missing.
- **Good stories:** a fact that sounds too neat needs a source that says it. If none does, choose another fact.
- **Merged answers:** two different things must never share one entry.

Read the source page itself. If something could not be checked, say so in `note`.
