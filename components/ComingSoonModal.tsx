
import React, { useEffect } from 'react';

interface ComingSoonModalProps {
  onClose: () => void;
}

const ComingSoonModal: React.FC<ComingSoonModalProps> = ({ onClose }) => {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    document.body.classList.add('no-scroll');
    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.classList.remove('no-scroll');
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
      />
      <div className="relative bg-[var(--bg)] border border-[var(--border)] p-10 rounded-3xl shadow-2xl max-w-sm w-full text-center animate-in zoom-in slide-in-from-bottom-8 duration-500 ease-out">
        <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8 text-[var(--accent)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold serif mb-2 text-[var(--primary-text)]">New Feature</h3>
        <p className="text-[var(--secondary-text)] mb-8">
          This portal section is currently being redesigned for a better client experience. Stay tuned!
        </p>
        <button
          onClick={onClose}
          className="w-full py-3 bg-[var(--accent)] text-white font-semibold rounded-xl hover:bg-[var(--accent-hover)] transition-colors"
        >
          Got it
        </button>
      </div>
    </div>
  );
};

export default ComingSoonModal;
