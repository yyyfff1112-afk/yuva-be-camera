import { create } from 'zustand';

/**
 * Shell-level UI state shared across the whole app (sidebar, command
 * palette, etc). Feature stores (camera, gallery, editor...) are
 * intentionally NOT defined yet — they belong to the prompts that
 * implement those features, so each store is introduced alongside the
 * feature it serves instead of speculatively up front.
 */
interface AppStore {
  isSidebarCollapsed: boolean;
  isCommandPaletteOpen: boolean;
  toggleSidebar: () => void;
  setCommandPaletteOpen: (open: boolean) => void;
}

export const useAppStore = create<AppStore>((set) => ({
  isSidebarCollapsed: false,
  isCommandPaletteOpen: false,
  toggleSidebar: () =>
    set((state) => ({ isSidebarCollapsed: !state.isSidebarCollapsed })),
  setCommandPaletteOpen: (open) => set({ isCommandPaletteOpen: open }),
}));
