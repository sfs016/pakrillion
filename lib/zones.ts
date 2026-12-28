export type ZoneId = "k2" | "lahore";

export interface ZoneInfo {
  id: ZoneId;
  name: string;
  short: string;
}

export const ZONES: Record<ZoneId, ZoneInfo> = {
  k2: {
    id: "k2",
    name: "K2 Expedition",
    short: "K2",
  },
  lahore: {
    id: "lahore",
    name: "Lahore Sky Drop",
    short: "Lahore",
  },
};
