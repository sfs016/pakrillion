type Art = { rows: string[]; palette: Record<string, string> };

const ART: Record<string, Art> = {
  chai: {
    palette: { o: "#5a2f1c", c: "#fff3da", b: "#c4773b", s: "#fff3da", g: "#ffb224" },
    rows: ["...s..s.....", "..s..s......", "...s..s.....", "............", ".oooooooo...", ".obbbbbbooo.", ".occcccco.o.", ".occcccco.o.", ".occggccooo.", "..occcco....", "...oooo.....", ".gggggggg..."],
  },
  jugaad: {
    palette: { o: "#5b2342", m: "#ffd0de", h: "#e5386d", d: "#a81f4b", y: "#ffb224" },
    rows: ["..oo....oo..", ".omo....omo.", ".omo....omo.", ".ommo..ommo.", "..ommoommo..", "...ommmmo...", "....ohho....", "....ohdo....", "...yyyyyy...", "....ohdo....", "....ohdo....", ".....oo....."],
  },
  cricket: {
    palette: { o: "#4a2c17", w: "#f0c98d", d: "#c8935a", h: "#e5386d", r: "#d8322f", l: "#ffb3a6" },
    rows: ["..........hh", ".........hh.", "........oo..", "......owwo..", ".....owwdo..", "....owwdo...", "...owwdo....", "..owwdo.....", ".owwdo..rr..", ".owdo..rlrr.", "..oo...rrrr.", "........rr.."],
  },
  gem: {
    palette: { o: "#125a6b", a: "#d8fdff", b: "#6fe0e6", c: "#2fb0c4", d: "#1c7f96" },
    rows: ["............", "..oooooooo..", ".oaabbbbcco.", "oaabbbbbccdo", "oooooooooooo", "oabbabbccddo", ".oabbabcddo.", "..obbabcdo..", "...obbcdo...", "....obdo....", ".....oo.....", "............"],
  },
  summit: {
    palette: { o: "#2c3866", s: "#ffffff", b: "#a9c0f0", r: "#6a75ad", d: "#454f86", f: "#12b36b", p: "#ffe08a" },
    rows: ["......pff...", "......pff...", "......p.....", ".....oso....", "....ossbo...", "....osbbo...", "...osrbrdo..", "..osrrbrddo.", "..orrrrdddo.", ".orrsrrdbddo", "orrrrrrddddo", "oooooooooooo"],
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
  10: "chai",
  15: "jugaad",
  30: "cricket",
  60: "gem",
  85: "summit",
  100: "crown",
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
