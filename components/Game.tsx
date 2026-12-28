"use client";

import { CircleHelp, Heart, HeartCrack, Settings2, Volume2, VolumeX, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { api, ApiError } from "@/lib/api";
import { Sound } from "@/lib/audio";
import { ENDLESS_LIVES, ENDLESS_METER, METRES_PER_POINT, ROUNDS_PER_DAY } from "@/lib/config";
import { dayLabel, dayNumber } from "@/lib/day";
import { DEFAULT_SETTINGS, EMPTY_RECORD, saves, withDaily, type Flight, type PlayerRecord, type Settings } from "@/lib/saves";
import { fallSeconds, Scene } from "@/lib/scene/scene";
import { MAX_SCORE } from "@/lib/share";
import type { GradeResponse, Mode } from "@/lib/types";
import { ZONES, type ZoneId } from "@/lib/zones";
import { Countdown, FlightLog } from "./FlightLog";
import { HelpSheet } from "./HelpSheet";
import { Ladder } from "./Ladder";
import { LeaveSheet } from "./LeaveSheet";
import { PastDays } from "./PastDays";
import { Pips } from "./Pips";
import { PixelIcon } from "./PixelIcon";
import { ResultCard } from "./ResultCard";
import { RoundCard } from "./RoundCard";
import { SettingsSheet } from "./SettingsSheet";

/** How long the pilot stands on the rung before the card explains it. */
const LANDING_MS = 700;

/** Where the pilot falls, across the screen. Phones leave room for the names. */
const dropAt = () => (window.innerWidth >= 900 ? 0.7 : 0.36);

type View = "home" | "round" | "fall" | "result" | "log" | "past";

export function Game() {
  const [mounted, setMounted] = useState(false);
  const [view, setView] = useState<View>("home");
  const [sheet, setSheet] = useState<"help" | "settings" | null>(null);
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [record, setRecord] = useState<PlayerRecord>(EMPTY_RECORD);
  const [flight, setFlight] = useState<Flight | null>(null);
  const [today, setToday] = useState<Flight | null>(null);
  const [day, setDay] = useState(1);
  const [deadline, setDeadline] = useState(0);
  const [readUntil, setReadUntil] = useState(0);
  /** The flight as it was before the answer now falling, so nothing gives the score away. */
  const [before, setBefore] = useState<Flight | null>(null);
  const [leaving, setLeaving] = useState(false);
  const [busy, setBusy] = useState(false);
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const [notice, setNotice] = useState<{ id: number; text: string } | null>(null);
  const [lifeRestored, setLifeRestored] = useState(false);
  const [error, setError] = useState<{ text: string; retry?: () => void; restart?: boolean } | null>(null);

  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<Scene | null>(null);
  const sound = useRef<Sound | null>(null);
  const stage = useRef<HTMLDivElement>(null);
  const keyboardKeeper = useRef<HTMLInputElement>(null);
  const typed = useRef("");
  /** Answers rejected so far this round, so the player can still ask for them to count. */
  const tried = useRef<string[]>([]);

  // First paint: load saves, build the scene.
  useEffect(() => {
    const loaded = saves.settings();
    const now = dayNumber();
    setSettings(loaded);
    setRecord(saves.record());
    setDay(now);
    setToday(saves.daily(now));
    sound.current = new Sound(loaded.muted, loaded.zone);
    const built = new Scene(canvas.current!);
    built.setZone(loaded.zone);
    built.setCalm(loaded.calm);
    scene.current = built;
    setMounted(true);
    return () => built.destroy();
  }, []);

  // Browsers hold sound back until the first tap or key, wherever it lands.
  useEffect(() => {
    const unlock = () => sound.current?.unlock();
    window.addEventListener("click", unlock);
    window.addEventListener("keydown", unlock);
    return () => {
      window.removeEventListener("click", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, []);

  useEffect(() => sound.current?.setThinking(view === "round"), [view]);

  // A tab left open past midnight gets the new Descent.
  useEffect(() => {
    const check = () => {
      const now = dayNumber();
      if (now !== day) {
        setDay(now);
        setToday(saves.daily(now));
      }
    };
    const timer = setInterval(check, 15_000);
    return () => clearInterval(timer);
  }, [day]);

  const earned = flight?.results[flight.results.length - 1]?.points ?? 0;

  // Keep the pilot in the open space that the cards and the keyboard leave.
  const layout = useCallback(() => {
    const viewport = window.visualViewport;
    const visible = viewport?.height ?? window.innerHeight;
    document.documentElement.style.setProperty("--visible", `${visible}px`);
    if (viewport && viewport.offsetTop > 0) window.scrollTo(0, 0);
    const full = window.innerHeight;
    const wide = window.innerWidth >= 900;
    scene.current?.resize();
    // The mountain's sign is level with the pitch beside it, or on phones just above it.
    const beside = stage.current?.querySelector(wide ? ".pitch" : ".launch")?.getBoundingClientRect();
    scene.current?.setTitled(view === "home", beside && (wide ? beside.top + beside.height / 2 : beside.top - 28));
    if (view === "fall" || (wide && (view === "round" || view === "result"))) {
      scene.current?.perch(dropAt(), view === "round" ? 0 : earned);
      return;
    }
    if (view === "home" && !wide) {
      // Between the title and the buttons, however tall the phone is.
      const title = stage.current?.querySelector(".title")?.getBoundingClientRect();
      const launch = stage.current?.querySelector(".launch")?.getBoundingClientRect();
      if (title && launch) scene.current?.setAnchor(0.5, ((title.bottom + launch.top) / 2 + 40) / full);
      return;
    }
    if (view === "home" || view === "past" || view === "log") {
      scene.current?.setAnchor(wide ? 0.72 : 0.5, wide ? 0.38 : 0.5);
      return;
    }
    const card = stage.current?.querySelector(".card")?.getBoundingClientRect();
    const top = card ? card.bottom : visible * 0.4;
    const middle = Math.min((top + visible) / 2 + 24, visible - 40);
    scene.current?.setAnchor(0.5, Math.max(0.3, middle / full));
  }, [view, earned]);

  useEffect(() => {
    if (!mounted) return;
    layout();
    const observer = new ResizeObserver(layout);
    const card = stage.current?.querySelector(".card, .launch");
    if (card) observer.observe(card);
    // Late fonts can move the text that the sign lines up with.
    void document.fonts.ready.then(layout);
    window.addEventListener("resize", layout);
    window.visualViewport?.addEventListener("resize", layout);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", layout);
      window.visualViewport?.removeEventListener("resize", layout);
    };
  }, [mounted, layout, view]);

  function changeSettings(next: Partial<Settings>) {
    const merged = { ...settings, ...next };
    setSettings(merged);
    saves.saveSettings(merged);
    sound.current?.unlock();
    sound.current?.setMuted(merged.muted);
    sound.current?.setZone(merged.zone);
    sound.current?.click();
    scene.current?.setZone(merged.zone);
    scene.current?.setCalm(merged.calm);
  }

  function keep(next: Flight) {
    setFlight(next);
    if (next.state.mode === "daily") {
      saves.saveDaily(next);
      if (next.state.day === dayNumber()) setToday(next);
    }
  }

  function fail(cause: unknown, retry: () => void, mode: Mode) {
    setBusy(false);
    const lost = cause instanceof ApiError && (cause.status === 409 || cause.status === 400);
    setError({
      text: cause instanceof Error ? cause.message : "Something went wrong.",
      retry: lost ? undefined : retry,
      restart: lost && mode === "daily",
    });
  }

  async function openRound(current: Flight) {
    setError(null);
    setBusy(true);
    try {
      const next = await api.next(current.token);
      typed.current = "";
      tried.current = [];
      setSuggestion(null);
      setNotice(null);
      setLifeRestored(false);
      setDeadline(performance.now() + next.round.remainingMs);
      setReadUntil(performance.now() + next.round.readMs);
      keep({ ...current, token: next.token, state: next.state, round: next.round });
      setBusy(false);
      setView("round");
    } catch (cause) {
      fail(cause, () => void openRound(current), current.state.mode);
    }
  }

  /** Starts a flight, or picks up the saved one for that Descent. */
  async function takeOff(mode: Mode, descent = day) {
    if (busy) return;
    sound.current?.unlock();
    setError(null);
    const saved = mode !== "daily" ? null : descent === day && today ? today : saves.daily(descent);
    if (saved) {
      setFlight(saved);
      scene.current?.place(saved.state.score * METRES_PER_POINT);
      if (saved.state.over) {
        setView("log");
        return;
      }
      keyboardKeeper.current?.focus({ preventScroll: true });
      await openRound(saved);
      return;
    }
    keyboardKeeper.current?.focus({ preventScroll: true });
    setBusy(true);
    try {
      const started = await api.start(mode, descent);
      const late = mode === "daily" && descent < dayNumber();
      const fresh: Flight = { ...started, round: null, results: [], standing: null, late };
      scene.current?.place(0);
      sound.current?.jump();
      await openRound(fresh);
    } catch (cause) {
      fail(cause, () => void takeOff(mode, descent), mode);
    }
  }

  function land(done: Extract<GradeResponse, { status: "done" }>, before: Flight) {
    const result = { ...done.result, tried: tried.current };
    tried.current = [];
    const next: Flight = {
      late: before.late,
      token: done.token,
      state: done.state,
      round: null,
      // Endless flights can be long; the log only shows the latest rounds.
      results: [...before.results, result].slice(before.state.mode === "daily" ? 0 : -12),
      standing: done.standing,
    };
    setLifeRestored(done.lifeRestored);
    keep(next);
    if (done.state.over && !before.late) {
      const updated =
        done.state.mode === "daily"
          ? withDaily(record, done.state.day, done.state.score)
          : { ...record, bestEndless: Math.max(record.bestEndless, done.state.score) };
      setRecord(updated);
      saves.saveRecord(updated);
    }
    const { points } = done.result;
    setLeaving(false);
    setBefore(before);
    setView("fall");
    if (points > 0) sound.current?.fall(fallSeconds(points));
    scene.current?.descend(before.state.score * METRES_PER_POINT, done.state.score * METRES_PER_POINT, points, dropAt(), () => {
      sound.current?.score(points);
      if (done.lifeRestored) sound.current?.life();
      if (points === 0) navigator.vibrate?.(60);
      if (points === 100) navigator.vibrate?.([30, 40, 30, 40, 90]);
      if (points > 0 && !scene.current?.still) setTimeout(() => setView("result"), LANDING_MS);
      else setView("result");
    });
  }

  async function answer(text: string | null, confirm?: boolean) {
    if (!flight || busy) return;
    typed.current = text ?? "";
    setBusy(true);
    setError(null);
    try {
      const reply = await api.grade({ token: flight.token, answer: text, confirm, allowRetry: settings.retry });
      if (reply.status === "retry") {
        sound.current?.retry();
        if (text && !tried.current.includes(text)) tried.current.push(text);
        setNotice((old) => ({ id: (old?.id ?? 0) + 1, text: reply.message }));
        setSuggestion(null);
      } else if (reply.status === "suggest") {
        sound.current?.suggest();
        setDeadline(performance.now() + reply.remainingMs);
        setSuggestion(reply.suggestion);
        keep({ ...flight, token: reply.token });
      } else {
        land(reply, flight);
      }
      setBusy(false);
    } catch (cause) {
      fail(cause, () => void answer(text, confirm), flight.state.mode);
    }
  }

  /** Leaving an Endless flight early still counts what you flew. */
  function endEndless() {
    setLeaving(false);
    if (!flight || flight.results.length === 0) {
      goHome();
      return;
    }
    const updated = { ...record, bestEndless: Math.max(record.bestEndless, flight.state.score) };
    setRecord(updated);
    saves.saveRecord(updated);
    openLog();
  }

  function goHome() {
    setLeaving(false);
    setView("home");
    setFlight(null);
    setError(null);
    scene.current?.place(0);
  }

  function openLog() {
    sound.current?.landing();
    setView("log");
  }

  function openPast() {
    setFlight(null);
    setError(null);
    setView("past");
  }

  function restartDaily() {
    const lost = flight?.state.day ?? day;
    saves.clearDaily(lost);
    if (lost === day) setToday(null);
    setError(null);
    goHome();
  }

  const state = flight?.state;
  const lastResult = flight?.results[flight.results.length - 1];
  const inFlight = (view === "round" || view === "fall" || view === "result") && state;
  const shown = view === "fall" && before ? before : flight;

  return (
    <>
      <canvas ref={canvas} className="sky" aria-hidden="true" />
      <input ref={keyboardKeeper} className="keeper" tabIndex={-1} aria-hidden="true" readOnly={false} />

      {view === "past" ? (
        <PastDays today={day} record={record} busy={busy} onHome={goHome} onOpen={(descent) => void takeOff("daily", descent)} />
      ) : view === "log" && flight ? (
        <FlightLog flight={flight} today={day} onPast={openPast} link={settings.link} record={record} onHome={goHome} onEndless={() => void takeOff("endless")} />
      ) : (
        <div ref={stage} className={`stage at-${view}`}>
          <header className="top">
            {inFlight ? (
              <Progress flight={shown!} onQuit={view === "fall" ? undefined : view === "round" ? () => setLeaving(true) : state!.mode === "endless" ? endEndless : goHome} />
            ) : (
              <ZoneToggle zone={settings.zone} onChange={(zone) => changeSettings({ zone })} />
            )}
            <div className="tools">
              <button type="button" className="icon-button" onClick={() => changeSettings({ muted: !settings.muted })} aria-label={settings.muted ? "Turn sound on" : "Mute"}>
                {settings.muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
              </button>
              {!inFlight && (
                <button type="button" className="icon-button" onClick={() => setSheet("help")} aria-label="How to play">
                  <CircleHelp size={20} />
                </button>
              )}
              {!inFlight && (
                <button type="button" className="icon-button" onClick={() => setSheet("settings")} aria-label="Settings">
                  <Settings2 size={20} />
                </button>
              )}
            </div>
          </header>

          {view === "home" && (
            <main className="home">
              <div className="title">
                <h1>Pakrillion</h1>
                <p>{mounted ? `Daily Descent #${day}` : "The Daily Descent"}</p>
              </div>
              <div className="launch">
                <p className="pitch">Seven questions. The rarer your answer, the higher you score.</p>
                <button type="button" data-ledge="" className="button gold jump" disabled={!mounted || busy} onClick={() => void takeOff("daily")}>
                  {busy ? "Opening the hatch" : today?.state.over ? "See today’s flight log" : today ? "Resume today’s descent" : "Jump"}
                </button>
                <p className="when">
                  {mounted &&
                    (today?.state.over ? (
                      <>
                        You scored {today.state.score}. Next Descent in <Countdown />
                      </>
                    ) : today ? (
                      `Question ${today.state.played + 1} of ${ROUNDS_PER_DAY} is next. ${today.state.score} points so far`
                    ) : (
                      `${dayLabel(day)}${record.streak > 0 && record.lastDay >= day - 1 ? `. ${record.streak} day streak` : ""}`
                    ))}
                </p>
                <div className="more">
                  <button type="button" className="button plain" disabled={!mounted || busy} onClick={() => void takeOff("endless")}>
                    Endless Flight
                  </button>
                  <button type="button" className="button plain" disabled={!mounted} onClick={openPast}>
                    Past days
                  </button>
                </div>
              </div>
            </main>
          )}

          {inFlight && (
            <main className="flight">
              {view === "round" && flight?.round && (
                <RoundCard
                  key={`${flight.round.index}-${flight.round.promptId}`}
                  round={flight.round}
                  deadline={deadline}
                  readUntil={readUntil}
                  busy={busy || Boolean(error)}
                  suggestion={suggestion}
                  notice={notice}
                  onSubmit={(text) => void answer(text)}
                  onConfirm={(yes) => void answer(typed.current, yes)}
                  onTimeUp={(text) => void (suggestion ? answer(typed.current, true) : answer(text || null))}
                  onSecond={(left) => sound.current?.tick(left <= 3)}
                />
              )}
              {view === "fall" && lastResult && lastResult.points > 0 && (
                <Ladder
                  scene={scene.current!}
                  falling={lastResult.countedAs ?? lastResult.typed ?? ""}
                  points={lastResult.points}
                  onPass={(tier) => sound.current?.pass(tier)}
                  onSkip={() => scene.current?.skip()}
                />
              )}
              {view === "result" && lastResult && (
                <ResultCard
                  key={lastResult.index}
                  result={lastResult}
                  lifeRestored={lifeRestored}
                  last={state!.over}
                  token={flight!.token}
                  onNext={() => {
                    if (busy) return;
                    if (state!.over) {
                      openLog();
                      return;
                    }
                    keyboardKeeper.current?.focus({ preventScroll: true });
                    void openRound(flight!);
                  }}
                />
              )}
              {view !== "fall" && <Ladder scene={scene.current!} points={view === "result" ? earned : null} />}
            </main>
          )}
        </div>
      )}

      {error && (
        <div className="error" role="alert">
          <p>{error.text}</p>
          {error.retry && (
            <button type="button" className="button gold" onClick={error.retry}>
              Try again
            </button>
          )}
          {error.restart && (
            <button type="button" className="button gold" onClick={restartDaily}>
              Restart this Descent
            </button>
          )}
          <button type="button" className="button plain" onClick={goHome}>
            Home
          </button>
        </div>
      )}
      {leaving && view === "round" && state && (
        <LeaveSheet
          daily={state.mode === "daily"}
          score={state.score}
          onLeave={state.mode === "daily" ? goHome : endEndless}
          onClose={() => setLeaving(false)}
        />
      )}
      {sheet === "help" && <HelpSheet onClose={() => setSheet(null)} />}
      {sheet === "settings" && <SettingsSheet settings={settings} onChange={changeSettings} onClose={() => setSheet(null)} />}
    </>
  );
}

function ZoneToggle({ zone, onChange }: { zone: ZoneId; onChange: (zone: ZoneId) => void }) {
  return (
    <div className="zone-toggle" role="group" aria-label="Drop zone">
      {(Object.keys(ZONES) as ZoneId[]).map((id) => (
        <button key={id} type="button" aria-pressed={zone === id} onClick={() => onChange(id)} title={ZONES[id].name}>
          <PixelIcon name={id} size={24} />
          {ZONES[id].short}
        </button>
      ))}
    </div>
  );
}

/** The whole game so far. Each box is one answer, filled by what it scored. */
function Progress({ flight, onQuit }: { flight: Flight; onQuit?: () => void }) {
  const { state, results } = flight;
  const round = Math.min(ROUNDS_PER_DAY, flight.round ? state.played + 1 : state.played);
  return (
    <div className="progress">
      {onQuit && (
        <button type="button" className="icon-button" onClick={onQuit} aria-label={state.mode === "endless" ? "End this flight" : "Leave to the menu"}>
          <X size={20} />
        </button>
      )}
      {state.mode === "daily" ? (
        <div className="tally">
          <p>
            <span>
              Round {round} of {ROUNDS_PER_DAY}
            </span>
            <b>
              {state.score}
              <small>/{MAX_SCORE}</small>
            </b>
          </p>
          <Pips results={results} now={flight.round ? round - 1 : -1} />
        </div>
      ) : (
        <div className="lives" role="group" aria-label={`${state.score} points, ${state.lives} of ${ENDLESS_LIVES} lives, ${state.meter} of ${ENDLESS_METER} points towards the next`}>
          {Array.from({ length: ENDLESS_LIVES }, (_, index) =>
            index < state.lives ? <Heart key={index} size={20} fill="currentColor" /> : <HeartCrack key={index} size={20} className="gone" />,
          )}
          <span className="meter">
            <i style={{ width: `${(state.meter / ENDLESS_METER) * 100}%` }} />
          </span>
          <b>{state.score}</b>
        </div>
      )}
    </div>
  );
}
