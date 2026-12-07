import React from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, Home } from 'lucide-react';

export default function PageHeader({ activePage, setActivePage }) {
  const pageOrder = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'education', label: 'Education' },
    { id: 'ai-section', label: 'AI & GenAI' },
    { id: 'resume', label: 'Resume' },
    { id: 'contact', label: 'Contact' }
  ];

  if (activePage === 'home') return null;

  const currentIndex = pageOrder.findIndex(p => p.id === activePage);
  const prevPage = currentIndex > 0 ? pageOrder[currentIndex - 1] : null;
  const nextPage = currentIndex < pageOrder.length - 1 ? pageOrder[currentIndex + 1] : null;

  const handleNavigate = (id) => {
    setActivePage(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.location.hash = id;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2">
      <div className="glass-panel px-4 py-3 rounded-2xl border border-slate-800/80 light:border-slate-200 flex items-center justify-between shadow-sm">
        
        {/* Back to Home Button */}
        <button
          onClick={() => handleNavigate('home')}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-300 light:text-slate-700 hover:text-emerald-400 light:hover:text-emerald-600 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-emerald-400" />
          <span>Back to Home</span>
        </button>

        {/* Current Active Indicator */}
        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="hidden sm:inline text-slate-500">Page {currentIndex} of 8:</span>
          <span className="px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-400 light:text-emerald-700 border border-emerald-500/20 font-bold">
            {pageOrder[currentIndex]?.label}
          </span>
        </div>

        {/* Prev / Next Quick Controls */}
        <div className="flex items-center gap-1.5">
          {prevPage && (
            <button
              onClick={() => handleNavigate(prevPage.id)}
              className="px-2.5 py-1 rounded-lg bg-slate-800/60 hover:bg-slate-700 light:bg-slate-100 light:hover:bg-slate-200 text-slate-300 light:text-slate-700 text-xs flex items-center gap-1 transition-colors cursor-pointer"
              title={`Go to ${prevPage.label}`}
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span className="hidden md:inline">{prevPage.label}</span>
            </button>
          )}

          {nextPage && (
            <button
              onClick={() => handleNavigate(nextPage.id)}
              className="px-2.5 py-1 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 light:text-emerald-700 border border-emerald-500/30 text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
              title={`Go to ${nextPage.label}`}
            >
              <span className="hidden md:inline">{nextPage.label}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

      </div>
    </div>
  );
}
