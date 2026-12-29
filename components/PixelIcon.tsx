type Art = { rows: string[]; palette: Record<string, string> };

const ART: Record<string, Art> = {
  npc: {
    palette: { o: "#2b3542", h: "#5f6f82", f: "#c9d4e0", d: "#9fadbd", k: "#2b3542", s: "#7d8da0" },
    rows: ["............", "..oooooooo..", ".ohhhhhhhho.", ".ohhhhhhhho.", ".offffffffo.", ".ofkkffkkfo.", ".ofkkffkkfo.", ".offffffffo.", ".offkkkkfdo.", ".offfffdddo.", "..oooooooo..", ".osssssssso."],
  },
  glasses: {
    palette: { o: "#5b2342", h: "#7a2f55", f: "#ffd0de", k: "#3a1530", w: "#ffffff", e: "#e5386d" },
    rows: ["...oooooo...", "..ohhhhhho..", ".ohhhhhhhho.", ".ohffffffho.", ".kkkkffkkkk.", ".kwekkkkwek.", ".kwwkffkwwk.", ".kkkkffkkkk.", ".offffffffo.", ".offffkkffo.", "..offfkffo..", "...oooooo..."],
  },
  house: {
    palette: { o: "#17375c", r: "#e5386d", d: "#a81f4b", w: "#fff3da", s: "#d8c4a4", k: "#7a4a2b", b: "#7cc8ff", g: "#ffc93d" },
    rows: [".....oo.....", "....orro....", "...orrrdo...", "..orrrrrdo..", ".orrrrrrrdo.", "orrrrrrrrrdo", "oowwwwwwwsoo", ".owbbwkkwso.", ".owbbwkkwso.", ".owwwwkgwso.", ".owwwwkkwso.", ".oooooooooo."],
  },
  star: {
    palette: { o: "#3b2466", v: "#c3a6ff", l: "#eee3ff", d: "#8a63d6", k: "#1d1033", w: "#ffffff" },
    rows: [".....oo.....", "....ollo....", "....olvo....", "ooooolvooooo", "olllllvvvvdo", ".okkkkkkkko.", "..kwkkkkwk..", "..okkvvkko..", "..olvvvvdo..", ".olvvddvvdo.", ".olddoodddo.", ".oooo..oooo."],
  },
  gem: {
    palette: { o: "#0a5a3c", a: "#e6fff3", b: "#6dffbd", c: "#22cf85", d: "#0f9a60" },
    rows: ["............", "..oooooooo..", ".oaabbbbcco.", "oaabbbbbccdo", "oooooooooooo", "oabbabbccddo", ".oabbabcddo.", "..obbabcdo..", "...obbcdo...", "....obdo....", ".....oo.....", "............"],
  },
  baap: {
    palette: { o: "#7a4a08", g: "#ffc93d", l: "#fff0a8", r: "#e5386d", f: "#d9a06f", d: "#b97f50", k: "#24150a", w: "#8fd0ff" },
    rows: [".o...oo...o.", ".go.oggo.og.", ".ggoglggogg.", ".grggrrggrg.", ".oooooooooo.", ".offffffffo.", ".kkkkkkkkkk.", ".okwkffkwko.", ".offfddfffo.", "kokkkddkkkok", ".kkkkkkkkkk.", "..offffffo.."],
  },
  miss: {
    palette: { o: "#5c1f22", r: "#ff8d7a", d: "#d8503f" },
    rows: ["............", ".oo......oo.", "orro....orro", "orrro..orrdo", ".orrroorrdo.", "..orrrrrdo..", "...orrrdo...", "..orrrrrdo..", ".orrdoorrdo.", "orrdo..orrdo", "ordo....ordo", ".oo......oo."],
  },
  k2: {
    palette: { s: "#ffffff", b: "#a9c0f0", r: "#6a75ad", d: "#454f86" },
    rows: ["............", "......s.....", ".....ssb....", "....sssb....", "....srbbd...", "...srrbrd...", "..srrsrbdd..", "..rrrrrddd..", ".rrsrrrdbdd.", "rrrrrrrddddd", "............", "............"],
  },
  lahore: {
    palette: { w: "#fff4dc", m: "#d8b08c", g: "#ffc93d", e: "#3fd98a" },
    rows: [".....g......", "....ggg.....", "....eee.....", "....wwm.....", "...wwwmm....", "....wwm.....", "....wwm.....", "...eeeee....", "....wwm.....", "...wwwmm....", "..wwwwmmm...", ".wwwwwmmmm.."],
  },
};

export type IconName = keyof typeof ART;

const BY_POINTS: Record<number, IconName> = {
  0: "miss",
  10: "npc",
  15: "glasses",
  30: "house",
  60: "star",
  85: "baap",
  100: "gem",
};

export function PixelIcon({ name, size = 36 }: { name: IconName; size?: number }) {
  const { rows, palette } = ART[name];
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" shapeRendering="crispEdges" aria-hidden="true" className="pixel-icon">
      {rows.flatMap((row, y) =>
        Array.from(row, (letter, x) =>
          palette[letter] ? <rect key={`${x}-${y}`} x={x} y={y} width="1.02" height="1.02" fill={palette[letter]} /> : null,
        ),
      )}
    </svg>
  );
}

export function TierIcon({ points, size }: { points: number; size?: number }) {
  return <PixelIcon name={BY_POINTS[points] ?? "miss"} size={size} />;
}
