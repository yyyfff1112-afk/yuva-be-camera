import { forwardRef, type ReactNode, type SVGProps } from 'react';

export type IconProps = SVGProps<SVGSVGElement>;

/**
 * Minimal, dependency-free icon set for navigation and system UI.
 *
 * These are deliberately plain 24x24 stroke glyphs (1.75 stroke width,
 * rounded caps/joins) rather than a third-party icon library — the
 * project has no icon dependency installed, and the official custom
 * icon set arrives in the dedicated branding pass (see
 * src/icons/README.md). Every glyph here is functional navigation
 * chrome, not decorative brand iconography, so it's safe to ship ahead
 * of that pass.
 */
function createIcon(displayName: string, children: ReactNode) {
  const Icon = forwardRef<SVGSVGElement, IconProps>(({ className, ...props }, ref) => (
    <svg
      ref={ref}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  ));
  Icon.displayName = displayName;
  return Icon;
}

export const HomeIcon = createIcon(
  'HomeIcon',
  <>
    <path d="M3 11.5 12 4l9 7.5" />
    <path d="M5.5 10v9a1 1 0 0 0 1 1H9v-5.5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1V20h2.5a1 1 0 0 0 1-1v-9" />
  </>,
);

export const CameraIcon = createIcon(
  'CameraIcon',
  <>
    <path d="M4 8.5a1.5 1.5 0 0 1 1.5-1.5h1.6l1-1.6A1.5 1.5 0 0 1 9.37 4.6h5.26a1.5 1.5 0 0 1 1.27.7l1 1.7h1.6A1.5 1.5 0 0 1 20 8.5v9A1.5 1.5 0 0 1 18.5 19h-13A1.5 1.5 0 0 1 4 17.5v-9Z" />
    <circle cx="12" cy="13" r="3.4" />
  </>,
);

export const GalleryIcon = createIcon(
  'GalleryIcon',
  <>
    <rect x="4" y="5" width="14" height="14" rx="1.5" />
    <circle cx="9" cy="10" r="1.5" />
    <path d="m5.5 18 4.5-5 3 3 2-2.5L20 18" />
  </>,
);

export const EditorIcon = createIcon(
  'EditorIcon',
  <>
    <path d="M6 5v5M6 18v-3M12 5v9M12 18v-1M18 5v3M18 18v-6" />
    <circle cx="6" cy="12" r="1.6" />
    <circle cx="12" cy="16" r="1.6" />
    <circle cx="18" cy="10" r="1.6" />
  </>,
);

export const FiltersIcon = createIcon(
  'FiltersIcon',
  <path d="M4 5h16l-6.2 7.4V19l-3.6 1.8v-8.4L4 5Z" />,
);

export const ProjectsIcon = createIcon(
  'ProjectsIcon',
  <path d="M4 7.5a1.5 1.5 0 0 1 1.5-1.5h4l1.6 2H18.5A1.5 1.5 0 0 1 20 9.5v8A1.5 1.5 0 0 1 18.5 19h-13A1.5 1.5 0 0 1 4 17.5v-10Z" />,
);

export const SettingsIcon = createIcon(
  'SettingsIcon',
  <>
    <circle cx="12" cy="12" r="3" />
    <path d="M12 3.5v2M12 18.5v2M20.5 12h-2M5.5 12h-2M18 6l-1.4 1.4M7.4 16.6 6 18M18 18l-1.4-1.4M7.4 7.4 6 6" />
  </>,
);

export const HelpIcon = createIcon(
  'HelpIcon',
  <>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M9.6 9.3a2.4 2.4 0 1 1 3.5 2.1c-.8.5-1.1 1-1.1 1.9" />
    <circle cx="12" cy="16.6" r="0.15" fill="currentColor" stroke="none" />
  </>,
);

export const AboutIcon = createIcon(
  'AboutIcon',
  <>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 11v5.2" />
    <circle cx="12" cy="7.9" r="0.15" fill="currentColor" stroke="none" />
  </>,
);

export const MenuIcon = createIcon('MenuIcon', <path d="M4 7h16M4 12h16M4 17h16" />);

export const CloseIcon = createIcon('CloseIcon', <path d="M6 6l12 12M18 6 6 18" />);

export const SearchIcon = createIcon(
  'SearchIcon',
  <>
    <circle cx="10.5" cy="10.5" r="6.5" />
    <path d="m20 20-4.3-4.3" />
  </>,
);

export const SunIcon = createIcon(
  'SunIcon',
  <>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2.5v2M12 19.5v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2.5 12h2M19.5 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </>,
);

export const MoonIcon = createIcon(
  'MoonIcon',
  <path d="M20 14.2A8.5 8.5 0 1 1 9.8 4a6.7 6.7 0 0 0 10.2 10.2Z" />,
);

export const WifiOffIcon = createIcon(
  'WifiOffIcon',
  <>
    <path d="M2 2l20 20" />
    <path d="M8.5 16.5a5 5 0 0 1 7 0" />
    <path d="M5.3 13.3a9.5 9.5 0 0 1 3.4-2.3M18.7 13.3a9.5 9.5 0 0 0-4.2-2.7" />
    <path d="M2.5 9a13.5 13.5 0 0 1 3.9-2.7M21.5 9a13.5 13.5 0 0 0-9-3.5c-1.1 0-2.2.15-3.2.44" />
    <circle cx="12" cy="19.5" r="0.15" fill="currentColor" stroke="none" />
  </>,
);

export const ChevronRightIcon = createIcon('ChevronRightIcon', <path d="m9 5 7 7-7 7" />);
