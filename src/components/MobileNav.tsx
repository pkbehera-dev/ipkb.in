import { useEffect, useRef, useState } from 'react';

type ThemeMode = 'light' | 'dark' | 'amoled';
type AccentId = 'blue' | 'emerald' | 'violet' | 'amber' | 'rose';

interface NavLink {
  label: string;
  href: string;
}

interface MobileNavProps {
  links: NavLink[];
  githubUrl: string;
  pathname: string;
}

const THEMES: { id: ThemeMode; label: string }[] = [
  { id: 'light', label: 'Light' },
  { id: 'dark', label: 'Dark' },
  { id: 'amoled', label: 'AMOLED' },
];

const ACCENTS: { id: AccentId; label: string; light: string; dark: string }[] = [
  { id: 'blue', label: 'Blue', light: '#0b57d0', dark: '#3b82f6' },
  { id: 'emerald', label: 'Emerald', light: '#047857', dark: '#10b981' },
  { id: 'violet', label: 'Violet', light: '#6d28d9', dark: '#8b5cf6' },
  { id: 'amber', label: 'Amber', light: '#b45309', dark: '#f59e0b' },
  { id: 'rose', label: 'Rose', light: '#be123c', dark: '#f43f5e' },
];

const MODE_LOGO_COLORS: Record<ThemeMode, { bg: string; page: string }> = {
  light: { bg: '#f8fafc', page: '#111111' },
  dark: { bg: '#0f1117', page: '#e6edf3' },
  amoled: { bg: '#000000', page: '#f5f5f5' },
};

function isValidMode(value: string | undefined): value is ThemeMode {
  return value === 'light' || value === 'dark' || value === 'amoled';
}

function isValidAccent(value: string | undefined): value is AccentId {
  return ACCENTS.some((a) => a.id === value);
}

function updateDynamicFavicon(mode: ThemeMode, accent: AccentId) {
  const modeSet = MODE_LOGO_COLORS[mode];
  const accentSet = ACCENTS.find((a) => a.id === accent) ?? ACCENTS[0];
  const accentHex = mode === 'light' ? accentSet.light : accentSet.dark;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none"><rect width="32" height="32" rx="7" fill="${modeSet.bg}"/><path d="M5 10L15 13V25L5 22V10Z" fill="${accentHex}"/><path d="M27 10L17 13V25L27 22V10Z" fill="${modeSet.page}"/><path d="M16 4.5L19.2 7.7L16 10.9L12.8 7.7L16 4.5Z" fill="${accentHex}"/></svg>`;
  const href = `data:image/svg+xml,${encodeURIComponent(svg)}`;

  let link = document.querySelector<HTMLLinkElement>('link[rel="icon"][type="image/svg+xml"]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'icon';
    link.type = 'image/svg+xml';
    document.head.appendChild(link);
  }
  link.href = href;
}

function applyAppearance(mode: ThemeMode, accent: AccentId) {
  const root = document.documentElement;
  root.dataset.theme = mode === 'light' ? 'light' : 'dark';
  root.dataset.mode = mode;
  root.dataset.accent = accent;
  root.style.colorScheme = mode === 'light' ? 'light' : 'dark';

  try {
    localStorage.setItem('ipkb-theme', mode);
    localStorage.setItem('ipkb-accent', accent);
    localStorage.setItem('starlight-theme', mode === 'light' ? 'light' : 'dark');
  } catch {
    // Ignore storage errors
  }

  updateDynamicFavicon(mode, accent);
}

export function MobileNav({ links, githubUrl, pathname }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<ThemeMode>('dark');
  const [accent, setAccent] = useState<AccentId>('blue');
  const rootRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  const isActive = (href: string) =>
    href === '/'
      ? pathname === '/'
      : pathname === href || pathname.startsWith(href);

  useEffect(() => {
    const initialMode = document.documentElement.dataset.mode;
    const initialAccent = document.documentElement.dataset.accent;
    setMode(isValidMode(initialMode) ? initialMode : 'dark');
    setAccent(isValidAccent(initialAccent) ? initialAccent : 'blue');
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        btnRef.current?.focus();
      }
    };

    const onClickOutside = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('click', onClickOutside);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('click', onClickOutside);
    };
  }, [open]);

  const handleModeChange = (nextMode: ThemeMode) => {
    setMode(nextMode);
    applyAppearance(nextMode, accent);
  };

  const handleAccentChange = (nextAccent: AccentId) => {
    setAccent(nextAccent);
    applyAppearance(mode, nextAccent);
  };

  return (
    <div className="ipkb-mobile-nav" ref={rootRef}>
      <button
        ref={btnRef}
        type="button"
        className="ipkb-mobile-nav-trigger"
        aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={open}
        aria-controls="ipkb-mobile-drawer"
        onClick={() => setOpen((prev) => !prev)}
      >
        {open ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="4" x2="20" y1="6" y2="6" />
            <line x1="4" x2="20" y1="12" y2="12" />
            <line x1="4" x2="20" y1="18" y2="18" />
          </svg>
        )}
      </button>

      {open && (
        <nav
          id="ipkb-mobile-drawer"
          className="ipkb-mobile-drawer"
          aria-label="Mobile navigation"
        >
          <ul className="ipkb-mobile-list">
            {links.map((link) => {
              const active = isActive(link.href);
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`ipkb-mobile-link${active ? ' is-active' : ''}`}
                    aria-current={active ? 'page' : undefined}
                    onClick={() => setOpen(false)}
                  >
                    <span>{link.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="ipkb-mobile-divider" role="separator" />

          <div className="ipkb-mobile-appearance">
            <div className="ipkb-menu-section">
              <span className="ipkb-menu-label">Theme</span>
              <div className="ipkb-theme-group" role="group" aria-label="Color theme">
                {THEMES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    className={`ipkb-theme-btn${mode === t.id ? ' is-active' : ''}`}
                    aria-pressed={mode === t.id}
                    onClick={() => handleModeChange(t.id)}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="ipkb-menu-section">
              <span className="ipkb-menu-label">Accent</span>
              <div className="ipkb-accent-group" role="group" aria-label="Accent color">
                {ACCENTS.map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    className={`ipkb-accent-btn${accent === a.id ? ' is-active' : ''}`}
                    aria-label={a.label}
                    aria-pressed={accent === a.id}
                    title={a.label}
                    style={
                      {
                        '--swatch-dark': a.dark,
                        '--swatch-light': a.light,
                      } as React.CSSProperties
                    }
                    onClick={() => handleAccentChange(a.id)}
                  >
                    <span className="ipkb-swatch" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="ipkb-mobile-divider" role="separator" />

          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ipkb-mobile-link ipkb-mobile-external"
            onClick={() => setOpen(false)}
          >
            <span>GitHub</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M7 17 17 7" />
              <path d="M7 7h10v10" />
            </svg>
          </a>
        </nav>
      )}
    </div>
  );
}
