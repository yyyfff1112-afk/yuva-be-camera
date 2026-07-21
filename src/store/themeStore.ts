import { create } from 'zustand';
import type { ResolvedTheme, ThemeMode } from '@/types';
import {
  applyThemeToDocument,
  getStoredThemeMode,
  resolveTheme,
  storeThemeMode,
} from '@/lib/theme';

interface ThemeStore {
  mode: ThemeMode;
  resolved: ResolvedTheme;
  setMode: (mode: ThemeMode) => void;
}

const initialMode = getStoredThemeMode() ?? 'system';
const initialResolved = resolveTheme(initialMode);

/**
 * Source of truth for theme preference. Kept deliberately small — this
 * store only owns "what the user asked for" and "what's currently
 * rendered". Side effects (writing to <html data-theme>, listening for
 * OS-level scheme changes) live in ThemeProvider so this file stays a
 * pure state container.
 */
export const useThemeStore = create<ThemeStore>((set) => ({
  mode: initialMode,
  resolved: initialResolved,
  setMode: (mode) => {
    const resolved = resolveTheme(mode);
    storeThemeMode(mode);
    applyThemeToDocument(resolved);
    set({ mode, resolved });
  },
}));
