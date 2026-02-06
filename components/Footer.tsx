
import React from 'react';
import { Link } from 'react-router-dom';
import { NAV_ITEMS } from '../constants';

interface FooterProps {
  onLinkClick: (isComingSoon?: boolean) => void;
}

const Footer: React.FC<FooterProps> = ({ onLinkClick }) => {
  const socialLinks = [
    {
      name: 'LinkedIn',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
        </svg>
      )
    },
    {
      name: 'X',
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
        </svg>
      )
    },
    {
      name: 'FB',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      )
    }
  ];

  return (
    <footer className="bg-[var(--surface)] border-t border-[var(--border)] pt-24 pb-12 px-6 lg:px-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <Link to="/" className="text-2xl font-bold serif text-[var(--primary-text)] mb-6 block">
              <span className="bg-[var(--accent)] text-white px-2 py-0.5 rounded">ACFM</span> CPA
            </Link>
            <p className="text-[var(--secondary-text)] max-w-sm leading-relaxed mb-8">
              Excellence in accounting, tax, and consulting. A.C.F.M. & Associates: Navigating complexity with integrity.
            </p>
            <div className="flex gap-4">
              {socialLinks.map(social => (
                <button 
                  key={social.name} 
                  onClick={() => onLinkClick(true)} 
                  className="w-10 h-10 rounded-full border border-[var(--border)] flex items-center justify-center text-[var(--secondary-text)] hover:bg-[var(--accent)] hover:text-white transition-all transform hover:scale-110 shadow-sm"
                  aria-label={social.name}
                >
                  {social.icon}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-[var(--primary-text)] mb-6 uppercase tracking-wider text-sm">Firm</h4>
            <ul className="space-y-4">
              {NAV_ITEMS.slice(0, 3).map(item => (
                <li key={item.label}>
                  <Link to={item.path} className="text-[var(--secondary-text)] hover:text-[var(--accent)] transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-[var(--primary-text)] mb-6 uppercase tracking-wider text-sm">Services</h4>
            <ul className="space-y-4">
              <li><Link to="/services" className="text-[var(--secondary-text)] hover:text-[var(--accent)] transition-colors">Tax Compliance</Link></li>
              <li><Link to="/services" className="text-[var(--secondary-text)] hover:text-[var(--accent)] transition-colors">Audit & Assurance</Link></li>
              <li><Link to="/services" className="text-[var(--secondary-text)] hover:text-[var(--accent)] transition-colors">Business Strategy</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-[var(--primary-text)] mb-6 uppercase tracking-wider text-sm">Contact</h4>
            <ul className="space-y-4 text-[var(--secondary-text)]">
              <li>1820 Bering Drive, Suite 31</li>
              <li>San Jose, CA 95112</li>
              <li>acfm@acfm-cpa.com</li>
              <li>(408) 436-1200</li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-[var(--border)] flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[var(--muted-text)] text-sm">
            © {new Date().getFullYear()} A.C.F.M. & Associates, CPAs. All rights reserved.
          </p>
          <div className="flex gap-8 text-sm text-[var(--muted-text)]">
            <button onClick={() => onLinkClick(true)} className="hover:text-[var(--accent)] transition-colors">Privacy Policy</button>
            <button onClick={() => onLinkClick(true)} className="hover:text-[var(--accent)] transition-colors">Terms of Service</button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
