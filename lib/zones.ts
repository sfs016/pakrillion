export type ZoneId = "k2" | "lahore";

export interface ZoneInfo {
  id: ZoneId;
  name: string;
  short: string;
  /** Landmarks passed on the way down, by metres descended. */
  landmarks: { at: number; name: string }[];
}

export const ZONES: Record<ZoneId, ZoneInfo> = {
  k2: {
    id: "k2",
    name: "K2 Expedition",
    short: "K2",
    landmarks: [
      { at: 0, name: "Above the summit" },
      { at: 1_000, name: "K2 Summit" },
      { at: 2_000, name: "The Bottleneck" },
      { at: 3_500, name: "Black Pyramid" },
      { at: 5_000, name: "House's Chimney" },
      { at: 6_000, name: "Baltoro Glacier" },
      { at: 7_000, name: "Base Camp" },
    ],
  },
  lahore: {
    id: "lahore",
    name: "Lahore Sky Drop",
    short: "Lahore",
    landmarks: [
      { at: 0, name: "Above the clouds" },
      { at: 1_000, name: "Kite country" },
      { at: 2_500, name: "Minar-e-Pakistan" },
      { at: 4_000, name: "Top balcony" },
      { at: 5_000, name: "Badshahi Mosque" },
      { at: 6_000, name: "The petals" },
      { at: 7_000, name: "Iqbal Park" },
    ],
  },
};

export function landmarkAt(zone: ZoneId, depth: number): string {
  const passed = ZONES[zone].landmarks.filter((landmark) => landmark.at <= depth);
  return passed[passed.length - 1].name;
}
