export type ThemeMode = 'light' | 'dark' | 'system';
export type ResolvedTheme = 'light' | 'dark';

export interface ThemeState {
  /** The user's stored preference — may be 'system'. */
  mode: ThemeMode;
  /** The actual theme currently applied to the document. */
  resolved: ResolvedTheme;
}
