type Art = { rows: string[]; palette: Record<string, string> };

const ART: Record<string, Art> = {
  dizzy: {
    palette: { o: "#5a2f1c", h: "#3a2114", f: "#b87546", d: "#8f5733", w: "#fff3da", k: "#24150a", r: "#e5386d" },
    rows: ["..h..h..h...", "..hhhhhhhh..", ".hhhhhhhhhh.", ".hffhffhffh.", ".offffffffo.", ".owwwffkfko.", ".owkwfffkfo.", ".owwwffkfko.", ".offffffffo.", ".ofkkkkkkfo.", "..offfrrfo..", "...ooorroo.."],
  },
  jugaad: {
    palette: { o: "#5b2342", m: "#ffd0de", h: "#e5386d", d: "#a81f4b", y: "#ffb224" },
    rows: ["..oo....oo..", ".omo....omo.", ".omo....omo.", ".ommo..ommo.", "..ommoommo..", "...ommmmo...", "....ohho....", "....ohdo....", "...yyyyyy...", "....ohdo....", "....ohdo....", ".....oo....."],
  },
  bat: {
    palette: { o: "#17375c", w: "#ffe3b0", d: "#d9a566", h: "#3aa7e0", b: "#7cc8ff", r: "#e5386d", l: "#ff9fb8" },
    rows: [".........oo.", "........ohho", ".......ohbo.", "......ohbo..", "....oowbo...", "...owwwoo...", "..owwwdo....", ".owwwdo.ooo.", "owwwdo.olrro", "owwdo..orrro", ".odo...orrro", "..o.....ooo."],
  },
  turban: {
    palette: { o: "#3b2466", v: "#c3a6ff", l: "#e6d9ff", d: "#8a63d6", g: "#ffc93d", f: "#b87546", k: "#2a1c3f" },
    rows: [".......gg...", "......gggo..", "...ooovvgo..", "..olvvdvvvo.", ".olvvdvvdvvo", ".ovvdvvdvvdo", ".odvggvvvdoo", "..oogoooodo.", "..offffffo..", "..ofkffkfo..", "..offkkffo..", "...offffo..."],
  },
  gem: {
    palette: { o: "#0a5a3c", a: "#e6fff3", b: "#6dffbd", c: "#22cf85", d: "#0f9a60" },
    rows: ["............", "..oooooooo..", ".oaabbbbcco.", "oaabbbbbccdo", "oooooooooooo", "oabbabbccddo", ".oabbabcddo.", "..obbabcdo..", "...obbcdo...", "....obdo....", ".....oo.....", "............"],
  },
  crown: {
    palette: { o: "#7a4a08", g: "#ffc93d", l: "#fff0a8", d: "#e0962a", r: "#e5386d", e: "#12b36b" },
    rows: ["............", ".....oo.....", "....ollo....", "o....gg....o", "go..oggo..og", "ggo.oggo.ogg", "gggoggggoggd", "ogglgggggddo", "oggggggggddo", "orrgeegrrgdo", "oggggggggddo", ".oooooooooo."],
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
  10: "dizzy",
  15: "jugaad",
  30: "bat",
  60: "turban",
  85: "crown",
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
