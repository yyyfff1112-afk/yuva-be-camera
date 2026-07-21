import { Outlet } from 'react-router-dom';
import { AppHeader } from './AppHeader';
import { Sidebar } from './Sidebar';
import { BottomNav } from './BottomNav';
import { CommandPalette } from './CommandPalette';
import { CaptureFab } from './CaptureFab';
import { SkipLink } from '@/components/SkipLink';
import { OfflineBanner } from '@/components/OfflineBanner';
import { useCommandPaletteShortcut } from '@/hooks/useCommandPaletteShortcut';

/**
 * The full premium app shell promised by the foundation stage: sticky
 * glass header, a persistent sidebar on md+ viewports, a bottom tab bar
 * below that breakpoint, the Cmd/Ctrl+K command palette, and the capture
 * FAB — all built on the same routing structure the foundation stage
 * shipped. Route content renders in <main>, unaware of which nav chrome
 * is currently visible.
 */
export function RootLayout() {
  useCommandPaletteShortcut();

  return (
    <div className="flex min-h-dvh flex-col">
      <SkipLink />
      <OfflineBanner />
      <AppHeader />

      <div className="mx-4 mb-24 mt-4 flex flex-1 gap-4 md:mb-4">
        <Sidebar />
        <main id="main-content" tabIndex={-1} className="flex min-w-0 flex-1 flex-col">
          <Outlet />
        </main>
      </div>

      <BottomNav />
      <CaptureFab />
      <CommandPalette />
    </div>
  );
}
