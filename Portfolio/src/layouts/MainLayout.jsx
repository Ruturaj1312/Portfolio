import { ConfigProvider, theme as antdTheme } from 'antd';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { MotionConfigWrapper } from '../components/animations/MotionConfigWrapper';
import { Footer } from '../components/layout/Footer';
import { Navbar } from '../components/layout/Navbar';
import { ThemeContext } from '../utils/themeContext';

const THEME_STORAGE_KEY = 'rb-portfolio-theme';

export function MainLayout({ children }) {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      return saved === 'light' || saved === 'dark' ? saved : 'dark';
    } catch {
      return 'dark';
    }
  });

  const isDark = theme === 'dark';

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.style.colorScheme = theme;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const themeContextValue = useMemo(
    () => ({
      theme,
      isDark,
      toggleTheme,
      setTheme,
    }),
    [theme, isDark, toggleTheme]
  );

  const antdConfig = useMemo(
    () => ({
      algorithm: isDark ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
      token: {
        colorPrimary: isDark ? '#3B82F6' : '#2563EB',
        colorInfo: isDark ? '#06B6D4' : '#0284C7',
        colorBgBase: isDark ? '#060A13' : '#F8FAFC',
        colorBgContainer: isDark ? '#0F172A' : '#FFFFFF',
        colorBgElevated: isDark ? '#0F172A' : '#FFFFFF',
        colorBorder: isDark ? 'rgba(148, 163, 184, 0.16)' : 'rgba(15, 23, 42, 0.1)',
        colorText: isDark ? '#F1F5F9' : '#0F172A',
        colorTextSecondary: isDark ? '#94A3B8' : '#475569',
        borderRadius: 12,
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      },
      components: {
        Button: {
          controlHeight: 40,
          controlHeightLG: 46,
          fontWeight: 600,
        },
        Tag: {
          borderRadiusSM: 8,
        },
        Modal: {
          borderRadiusLG: 20,
        },
        Drawer: {
          colorBgElevated: isDark ? '#0B1120' : '#FFFFFF',
        },
      },
    }),
    [isDark]
  );

  return (
    <ThemeContext.Provider value={themeContextValue}>
      <ConfigProvider theme={antdConfig}>
        <MotionConfigWrapper>
          <div className="relative min-h-screen overflow-x-hidden bg-[var(--bg-primary)] text-[var(--text-primary)]">
            {/* Subtle ambient background layer */}
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
            >
              <div className="bg-engineering-grid absolute inset-0 opacity-75" />
              <div className="absolute -top-40 left-1/2 h-[480px] w-[760px] -translate-x-1/2 rounded-full bg-[var(--accent-glow)] blur-[120px]" />
              <div className="absolute top-[42%] -right-40 h-[360px] w-[360px] rounded-full bg-cyan-500/10 blur-[120px]" />
            </div>

            <Navbar />
            <main id="main-content" className="relative z-10">
              {children}
            </main>
            <Footer />
          </div>
        </MotionConfigWrapper>
      </ConfigProvider>
    </ThemeContext.Provider>
  );
}
