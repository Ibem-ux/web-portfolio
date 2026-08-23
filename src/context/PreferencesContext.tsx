import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type MotionPreference = "full" | "reduced";
export type SoundPreference = "off" | "on";

const MOTION_STORAGE_KEY = "web-portfolio:motion";
const SOUND_STORAGE_KEY = "web-portfolio:sound";

interface Preferences {
  motion: MotionPreference;
  sound: SoundPreference;
  setMotion: (motion: MotionPreference) => void;
  setSound: (sound: SoundPreference) => void;
}

const PreferencesContext = createContext<Preferences | null>(null);

function readStoredMotion(): MotionPreference | null {
  try {
    const value = localStorage.getItem(MOTION_STORAGE_KEY);
    return value === "full" || value === "reduced" ? value : null;
  } catch {
    return null;
  }
}

function readStoredSound(): SoundPreference | null {
  try {
    const value = localStorage.getItem(SOUND_STORAGE_KEY);
    return value === "off" || value === "on" ? value : null;
  } catch {
    return null;
  }
}

function writeStoredValue(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    return;
  }
}

function getInitialMotion(): MotionPreference {
  const stored = readStoredMotion();
  if (stored) {
    return stored;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "reduced"
    : "full";
}

function getInitialSound(): SoundPreference {
  return readStoredSound() ?? "off";
}

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [motion, setMotion] = useState<MotionPreference>(getInitialMotion);
  const [sound, setSound] = useState<SoundPreference>(getInitialSound);

  useEffect(() => {
    writeStoredValue(MOTION_STORAGE_KEY, motion);
  }, [motion]);

  useEffect(() => {
    writeStoredValue(SOUND_STORAGE_KEY, sound);
  }, [sound]);

  const value = useMemo<Preferences>(
    () => ({ motion, sound, setMotion, setSound }),
    [motion, sound],
  );

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences(): Preferences {
  const context = useContext(PreferencesContext);
  if (!context) {
    throw new Error("usePreferences must be used within PreferencesProvider");
  }
  return context;
}
