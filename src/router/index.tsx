import { lazy, Suspense } from 'react';
import { createBrowserRouter, Outlet, RouterProvider } from 'react-router-dom';
import { RootLayout } from '@/layouts/RootLayout';
import { RouteLoadingFallback } from './RouteLoadingFallback';
import { ScrollRestoration } from './ScrollRestoration';
import { RouteErrorBoundary } from './RouteErrorBoundary';

// Every route-level page is lazy-loaded so the initial bundle only pays
// for the shell (layout + design system), not for feature code that
// hasn't been built yet.
const Home = lazy(() => import('@/pages/Home').then((m) => ({ default: m.Home })));
const CameraPage = lazy(() =>
  import('@/pages/Camera').then((m) => ({ default: m.CameraPage })),
);
const GalleryPage = lazy(() =>
  import('@/pages/Gallery').then((m) => ({ default: m.GalleryPage })),
);
const EditorPage = lazy(() =>
  import('@/pages/Editor').then((m) => ({ default: m.EditorPage })),
);
const FiltersPage = lazy(() =>
  import('@/pages/Filters').then((m) => ({ default: m.FiltersPage })),
);
const ProjectsPage = lazy(() =>
  import('@/pages/Projects').then((m) => ({ default: m.ProjectsPage })),
);
const SettingsPage = lazy(() =>
  import('@/pages/Settings').then((m) => ({ default: m.SettingsPage })),
);
const HelpPage = lazy(() => import('@/pages/Help').then((m) => ({ default: m.HelpPage })));
const AboutPage = lazy(() =>
  import('@/pages/About').then((m) => ({ default: m.AboutPage })),
);
const LegalPage = lazy(() =>
  import('@/pages/Legal').then((m) => ({ default: m.LegalPage })),
);
const OfflinePage = lazy(() =>
  import('@/pages/Offline').then((m) => ({ default: m.OfflinePage })),
);
const NotFound = lazy(() =>
  import('@/pages/NotFound').then((m) => ({ default: m.NotFound })),
);

function SuspendedOutlet() {
  return (
    <Suspense fallback={<RouteLoadingFallback />}>
      <ScrollRestoration />
      <Outlet />
    </Suspense>
  );
}

/**
 * Master Prompt 01 – Part B: the application layout is built and every
 * primary/secondary nav destination now has a real route behind it.
 * Camera / Gallery / Editor / Filters / Projects render an honest
 * StagePlaceholder until their respective Master Prompt builds the real
 * engine (see each page file) — Settings, Help, About, and Legal are
 * fully real pages already, since they only depend on state and content
 * that already exists in the foundation.
 */
const router = createBrowserRouter([
  {
    element: <RootLayout />,
    errorElement: <RouteErrorBoundary />,
    children: [
      {
        element: <SuspendedOutlet />,
        children: [
          { index: true, element: <Home /> },
          { path: 'camera', element: <CameraPage /> },
          { path: 'gallery', element: <GalleryPage /> },
          { path: 'editor', element: <EditorPage /> },
          { path: 'filters', element: <FiltersPage /> },
          { path: 'projects', element: <ProjectsPage /> },
          { path: 'settings', element: <SettingsPage /> },
          { path: 'help', element: <HelpPage /> },
          { path: 'about', element: <AboutPage /> },
          { path: 'legal', element: <LegalPage /> },
          { path: 'offline', element: <OfflinePage /> },
          { path: '*', element: <NotFound /> },
        ],
      },
    ],
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
