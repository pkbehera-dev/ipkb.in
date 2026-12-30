import { useEffect, useRef, useState } from 'react';

type ThemeMode = 'light' | 'dark' | 'amoled';
type AccentId = 'blue' | 'emerald' | 'violet' | 'amber' | 'rose';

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
    // Ignore storage errors (e.g. private browsing)
  }

  updateDynamicFavicon(mode, accent);
}

export function AppearanceToggle() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<ThemeMode>('dark');
  const [accent, setAccent] = useState<AccentId>('blue');
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const initialMode = document.documentElement.dataset.mode;
    const initialAccent = document.documentElement.dataset.accent;
    const nextMode: ThemeMode = isValidMode(initialMode) ? initialMode : 'dark';
    const nextAccent: AccentId = isValidAccent(initialAccent) ? initialAccent : 'blue';
    setMode(nextMode);
    setAccent(nextAccent);
    updateDynamicFavicon(nextMode, nextAccent);
  }, []);

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('click', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('click', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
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
    <div className="ipkb-appearance" ref={containerRef}>
      <button
        ref={triggerRef}
        type="button"
        className="ipkb-appearance-trigger"
        aria-haspopup="true"
        aria-expanded={open}
        aria-label="Theme and accent color"
        title="Theme & accent color"
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className="ipkb-trigger-dot" aria-hidden="true" />
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
          <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
          <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
          <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
          <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
        </svg>
      </button>

      {open && (
        <div className="ipkb-appearance-menu">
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

          <div className="ipkb-menu-divider" role="separator" />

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
      )}
    </div>
  );
}
