"use client";

import type { PlayerRecord, Settings } from "@/lib/saves";
import { ZONES, type ZoneId } from "@/lib/zones";
import { PixelIcon } from "./PixelIcon";
import { Sheet } from "./Sheet";

interface Props {
  settings: Settings;
  record: PlayerRecord;
  onChange: (next: Partial<Settings>) => void;
  onClose: () => void;
}

export function SettingsSheet({ settings, record, onChange, onClose }: Props) {
  return (
    <Sheet title="Settings" onClose={onClose}>
      <fieldset className="zones">
        <legend>Drop zone</legend>
        {(Object.keys(ZONES) as ZoneId[]).map((id) => (
          <label key={id} className={settings.zone === id ? "on" : undefined}>
            <input type="radio" name="zone" checked={settings.zone === id} onChange={() => onChange({ zone: id })} />
            <PixelIcon name={id} size={40} />
            {ZONES[id].name}
          </label>
        ))}
      </fieldset>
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
          <small>Wind, tabla and the odd buzzer.</small>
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
      <dl className="stats">
        <div>
          <dt>Day streak</dt>
          <dd>{record.streak}</dd>
        </div>
        <div>
          <dt>Best streak</dt>
          <dd>{record.bestStreak}</dd>
        </div>
        <div>
          <dt>Best Daily</dt>
          <dd>{record.bestDaily}</dd>
        </div>
        <div>
          <dt>Best Endless</dt>
          <dd>{record.bestEndless}</dd>
        </div>
      </dl>
    </Sheet>
  );
}
