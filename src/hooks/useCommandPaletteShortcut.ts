import { useEffect } from 'react';
import { useAppStore } from '@/store';

/**
 * Registers the Cmd/Ctrl+K shortcut for the command palette at the app
 * shell level (mounted once in RootLayout) so it works from any route,
 * not just when a particular component happens to be focused.
 */
export function useCommandPaletteShortcut(): void {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const isShortcut = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k';
      if (!isShortcut) return;

      event.preventDefault();
      const { isCommandPaletteOpen, setCommandPaletteOpen } = useAppStore.getState();
      setCommandPaletteOpen(!isCommandPaletteOpen);
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);
}
