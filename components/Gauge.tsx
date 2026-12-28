import { MAX_DEPTH } from "@/lib/config";
import { landmarkAt, ZONES, type ZoneId } from "@/lib/zones";

/** The altitude gauge down the side of the screen. */
export function Gauge({ zone, depth, endless }: { zone: ZoneId; depth: number; endless: boolean }) {
  const within = depth > MAX_DEPTH ? depth % MAX_DEPTH : depth;
  const share = (within / MAX_DEPTH) * 100;
  return (
    <div
      className="gauge"
      role="img"
      aria-label={`${depth.toLocaleString("en-GB")} metres down${endless ? "" : " of 7,000"}, near ${landmarkAt(zone, within)}`}
    >
      <div className="gauge-track">
        <div className="gauge-fill" style={{ height: `${share}%` }} />
        {ZONES[zone].landmarks.slice(1).map((landmark) => (
          <span
            key={landmark.at}
            className={`gauge-mark${landmark.at <= within ? " passed" : ""}`}
            style={{ top: `${(landmark.at / MAX_DEPTH) * 100}%` }}
          >
            <i>{landmark.name}</i>
          </span>
        ))}
        <div className="gauge-pilot" style={{ top: `${share}%` }}>
          <b>{depth.toLocaleString("en-GB")} m</b>
        </div>
      </div>
    </div>
  );
}
