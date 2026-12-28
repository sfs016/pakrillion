import type { Draft } from "@/data/prompts/draft";
import { fromDraft } from "@/data/prompts/draft";
import { tierFor } from "@/lib/tiers";

interface Reviewed {
  draft: Draft;
  warnings: string[];
}

function escape(text: string): string {
  return text.replace(/[&<>"']/g, (letter) => `&#${letter.charCodeAt(0)};`);
}

const first = (names: string) => escape(names.split("|")[0]);
const host = (link: string) => new URL(link).hostname.replace(/^www\./, "");
const link = (url: string) => `<a href="${escape(url)}" target="_blank" rel="noopener">${escape(host(url))}</a>`;

function card({ draft, warnings }: Reviewed): string {
  const { answers } = fromDraft(draft);
  const bands = ([10, 30, 60, 85] as const)
    .map((points) => {
      const names = answers.filter((answer) => answer.points === points).map((answer) => escape(answer.name));
      return `<h4>${escape(tierFor(points).name)} · ${points} points · ${names.length}</h4><p>${names.join(", ")}</p>`;
    })
    .join("");
  const facts = draft.gems.map(([name, fact, source]) => `<li><b>${first(name)}</b> ${escape(fact)} ${source ? link(source) : ""}</li>`);
  const jokes = draft.traps.map(([name, quip]) => `<li><b>${first(name)}</b> ${escape(quip)}</li>`);
  return `<article id="${escape(draft.id)}">
<header><h2>${escape(draft.question)}</h2>
<label><input type="checkbox" id="use-${escape(draft.id)}" value="${escape(draft.id)}" checked><span>Use it</span></label></header>
${draft.on ? `<p class="look">Plays on ${escape(draft.on)} only.</p>` : ""}
${warnings.map((line) => `<p class="look">${escape(line)}</p>`).join("")}
<h3>${escape(tierFor(100).name)} answers</h3><ul>${facts.join("")}</ul>
<h3>Wrong but witty</h3><ul>${jokes.join("")}</ul>
<details><summary>All ${answers.length} accepted answers</summary>${bands}
${draft.sources?.length ? `<p>Checked against ${draft.sources.map(link).join(", ")}</p>` : ""}</details>
</article>`;
}

/** A page for reading a batch and copying back which questions to use. */
export function reviewPage(items: Reviewed[]): string {
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>Pakrillion question review</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;600&family=Pixelify+Sans:wght@600&display=swap">
<style>
:root{color-scheme:dark;--bg:#042418;--panel:#07432e;--ink:#fbf6e6;--soft:#c4dccb;--gold:#ffc93d}
*{box-sizing:border-box;min-width:0}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 Outfit,system-ui,sans-serif;overflow-wrap:anywhere}
main{max-width:1240px;margin:auto;padding:32px 16px 120px;columns:2 420px;column-gap:20px}
.top{column-span:all;margin-bottom:24px}
h1{font:600 clamp(32px,6vw,48px)/1.05 "Pixelify Sans",monospace;color:var(--gold);margin:0 0 8px}
h2{font-size:21px;line-height:1.25;margin:0}h3{font-size:15px;color:var(--gold);margin:16px 0 4px}h4{margin:12px 0 0;font-size:14px;color:var(--soft)}
p{margin:4px 0}ul{margin:0;padding-left:18px}a{color:var(--gold)}
article{background:var(--panel);border-radius:14px;padding:18px;margin:0 0 20px;break-inside:avoid}
article.out{background:none;outline:1px dashed #2c7a5a}article.out>:not(header){opacity:.55}
header{display:flex;gap:14px;justify-content:space-between;align-items:start}
label{flex:none;display:flex;gap:8px;align-items:center;min-height:44px;cursor:pointer}
input{width:22px;height:22px;accent-color:var(--gold)}
.look{color:var(--soft);margin-top:8px}summary{cursor:pointer;min-height:44px;display:flex;align-items:center;margin-top:8px;text-decoration:underline}
footer{position:fixed;inset:auto 0 0;background:#021a11;padding:12px 16px;display:flex;gap:16px;justify-content:center;align-items:center;flex-wrap:wrap}
button{font:600 16px Outfit,system-ui,sans-serif;background:var(--gold);color:#042418;border:0;border-radius:10px;min-height:44px;padding:0 20px;cursor:pointer}
:focus-visible{outline:3px solid var(--ink);outline-offset:2px}
</style></head><body>
<main><div class="top"><h1>${items.length} new questions</h1><p>Untick any you don't want. Then copy your answer and paste it into the project thread.</p></div>
${items.map(card).join("\n")}</main>
<footer><span id="count" role="status"></span><button id="copy">Copy my answer</button></footer>
<script>{
const boxes=[...document.querySelectorAll("article input")];
const key="pakrillion-review:"+boxes.map(b=>b.value).join();
try{const left=JSON.parse(localStorage.getItem(key)||"[]");for(const b of boxes)b.checked=!left.includes(b.value)}catch{}
const out=()=>boxes.filter(b=>!b.checked).map(b=>b.value);
const count=document.getElementById("count");
const text=()=>{const left=out(),used=boxes.length-left.length;
return used===0?"Don't use any of these questions.":left.length?"Approve all except: "+left.join(", "):"Approve all "+boxes.length+" questions."};
const draw=()=>{for(const b of boxes)b.closest("article").classList.toggle("out",!b.checked);
count.textContent=boxes.length-out().length+" of "+boxes.length+" chosen";try{localStorage.setItem(key,JSON.stringify(out()))}catch{}};
for(const b of boxes)b.addEventListener("change",draw);
document.getElementById("copy").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(text());count.textContent="Copied. Paste it into the thread."}catch{count.textContent=text()}});
draw();
}</script></body></html>
`;
}
