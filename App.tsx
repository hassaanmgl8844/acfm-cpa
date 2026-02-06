
import React, { useState, useEffect, createContext, useContext } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Theme } from './types';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import ComingSoonModal from './components/ComingSoonModal';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within ThemeProvider");
  return context;
};

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('ccz-theme');
    return (saved as Theme) || 'light';
  });
  const [comingSoonOpen, setComingSoonOpen] = useState(false);

  useEffect(() => {
    document.documentElement.className = theme;
    localStorage.setItem('ccz-theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  const handleLinkClick = (isComingSoon?: boolean) => {
    if (isComingSoon) {
      setComingSoonOpen(true);
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <HashRouter>
        <ScrollToTop />
        <div className="flex flex-col min-h-screen">
          <Navbar onLinkClick={handleLinkClick} />
          <main className="flex-grow pt-20">
            <Routes>
              <Route path="/" element={<Home onLinkClick={handleLinkClick} />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
            </Routes>
          </main>
          <Footer onLinkClick={handleLinkClick} />
        </div>
        {comingSoonOpen && <ComingSoonModal onClose={() => setComingSoonOpen(false)} />}
      </HashRouter>
    </ThemeContext.Provider>
  );
};

export default App;
