
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_ITEMS } from '../constants';
import { useTheme } from '../App';

interface NavbarProps {
  onLinkClick: (isComingSoon?: boolean) => void;
}

const Navbar: React.FC<NavbarProps> = ({ onLinkClick }) => {
  const { theme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('no-scroll');
    } else {
      document.body.classList.remove('no-scroll');
    }
    return () => document.body.classList.remove('no-scroll');
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[var(--bg)] border-b border-[var(--border)] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link 
          to="/" 
          className="text-2xl font-bold serif text-[var(--primary-text)] tracking-tight flex items-center gap-2"
          onClick={closeMenu}
        >
          <span className="bg-[var(--accent)] text-white px-2 py-0.5 rounded">ACFM</span>
          <span className="hidden sm:inline">CPA</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center space-x-8">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.label}
              onClick={() => {
                if (item.isComingSoon) {
                  onLinkClick(true);
                }
              }}
              className="group relative"
            >
              {!item.isComingSoon ? (
                <Link
                  to={item.path}
                  className={`text-sm font-medium transition-colors ${
                    pathname === item.path ? 'text-[var(--accent)]' : 'text-[var(--secondary-text)] hover:text-[var(--primary-text)]'
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <span className="text-sm font-medium text-[var(--muted-text)] cursor-pointer hover:text-[var(--primary-text)] transition-colors">
                  {item.label}
                </span>
              )}
              {pathname === item.path && !item.isComingSoon && (
                <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-[var(--accent)] rounded-full"></span>
              )}
            </button>
          ))}
        </div>

        {/* Utilities */}
        <div className="flex items-center space-x-4">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-[var(--surface)] transition-colors"
            aria-label="Toggle Theme"
          >
            {theme === 'light' ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 9H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
            )}
          </button>
          
          <button 
            className="hidden lg:block px-5 py-2.5 bg-[var(--accent)] text-white text-sm font-semibold rounded-full hover:bg-[var(--accent-hover)] transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-blue-500/20"
            onClick={() => onLinkClick(true)}
          >
            Get Started
          </button>

          {/* Hamburger Icon */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-[var(--primary-text)] focus:outline-none"
            aria-label="Menu"
          >
            <div className="w-6 h-5 relative flex flex-col justify-between">
              <span className={`w-full h-0.5 bg-current transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
              <span className={`w-full h-0.5 bg-current transition-opacity duration-300 ${isOpen ? 'opacity-0' : 'opacity-100'}`}></span>
              <span className={`w-full h-0.5 bg-current transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-2.5' : ''}`}></span>
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div 
        className={`lg:hidden fixed inset-0 top-20 bg-[var(--bg)] transition-transform duration-500 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col p-8 space-y-6">
          {NAV_ITEMS.map((item) => (
            <div key={item.label} className="border-b border-[var(--border)] pb-4">
              {!item.isComingSoon ? (
                <Link
                  to={item.path}
                  onClick={closeMenu}
                  className={`text-2xl font-semibold ${pathname === item.path ? 'text-[var(--accent)]' : 'text-[var(--primary-text)]'}`}
                >
                  {item.label}
                </Link>
              ) : (
                <button
                  onClick={() => {
                    closeMenu();
                    onLinkClick(true);
                  }}
                  className="text-2xl font-semibold text-[var(--muted-text)] text-left w-full"
                >
                  {item.label}
                </button>
              )}
            </div>
          ))}
          <button 
            className="w-full py-4 bg-[var(--accent)] text-white text-lg font-bold rounded-xl shadow-xl shadow-blue-500/20"
            onClick={() => {
              closeMenu();
              onLinkClick(true);
            }}
          >
            Client Portal
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
