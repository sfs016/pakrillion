"use client";

import type { Settings } from "@/lib/saves";
import { Sheet } from "./Sheet";

interface Props {
  settings: Settings;
  onChange: (next: Partial<Settings>) => void;
  onClose: () => void;
}

export function SettingsSheet({ settings, onChange, onClose }: Props) {
  return (
    <Sheet title="Settings" onClose={onClose}>
      <label className="switch">
        <span>
          <strong>Second chances</strong>
          <small>If we don’t know your answer, try another while the clock runs.</small>
        </span>
        <input type="checkbox" role="switch" checked={settings.retry} onChange={(event) => onChange({ retry: event.target.checked })} />
      </label>
      <label className="switch">
        <span>
          <strong>Sound</strong>
          <small>Tabla and traffic over Lahore, a slow tune on K2.</small>
        </span>
        <input type="checkbox" role="switch" checked={!settings.muted} onChange={(event) => onChange({ muted: !event.target.checked })} />
      </label>
      <label className="switch">
        <span>
          <strong>Calm mode</strong>
          <small>Holds the background still. No snow, petals or swaying.</small>
        </span>
        <input type="checkbox" role="switch" checked={settings.calm} onChange={(event) => onChange({ calm: event.target.checked })} />
      </label>
      <label className="switch">
        <span>
          <strong>Link in shared results</strong>
          <small>Adds the game’s address under your score.</small>
        </span>
        <input type="checkbox" role="switch" checked={settings.link} onChange={(event) => onChange({ link: event.target.checked })} />
      </label>
    </Sheet>
  );
}
