import { usePreferences } from "../context/PreferencesContext";

const baseToggleClass =
  "min-h-11 rounded-sm border px-3 font-display text-[0.7rem] uppercase tracking-widest transition-colors";

function toggleClass(active: boolean): string {
  return active
    ? `${baseToggleClass} border-candle-400 bg-candle-500 text-oak-900`
    : `${baseToggleClass} border-stone-400/40 text-parchment-200 hover:border-candle-400 hover:text-candle-300`;
}

export function PreferenceToggles() {
  const { motion, sound, setMotion, setSound } = usePreferences();
  const motionReduced = motion === "reduced";
  const soundOn = sound === "on";

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        aria-pressed={motionReduced}
        onClick={() => setMotion(motionReduced ? "full" : "reduced")}
        className={toggleClass(motionReduced)}
      >
        Motion: {motionReduced ? "Reduced" : "Full"}
      </button>
      <button
        type="button"
        aria-pressed={soundOn}
        onClick={() => setSound(soundOn ? "off" : "on")}
        className={toggleClass(soundOn)}
      >
        Sound: {soundOn ? "On" : "Off"}
      </button>
    </div>
  );
}
