import React, { useState } from 'react';
import { 
  Menu, 
  X, 
  Sun, 
  Moon, 
  Code2, 
  FileText, 
  Briefcase, 
  GraduationCap, 
  Sparkles, 
  FolderGit2, 
  Mail, 
  User, 
  Home 
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Navbar({ activePage, setActivePage, darkMode, toggleDarkMode, onOpenResume }) {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', id: 'home', icon: Home },
    { name: 'About', id: 'about', icon: User },
    { name: 'Skills', id: 'skills', icon: Code2 },
    { name: 'Projects', id: 'projects', icon: FolderGit2 },
    { name: 'Experience', id: 'experience', icon: Briefcase },
    { name: 'Education', id: 'education', icon: GraduationCap },
    { name: 'AI & GenAI', id: 'ai-section', icon: Sparkles },
    { name: 'Resume', id: 'resume', icon: FileText },
    { name: 'Contact', id: 'contact', icon: Mail },
  ];

  const handleNavClick = (id) => {
    setActivePage(id);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.location.hash = id;
  };

  return (
    <header className="sticky top-0 z-50 transition-all duration-300 bg-[#0B0F19]/90 dark:bg-[#0B0F19]/95 light:bg-white/95 backdrop-blur-md border-b border-slate-800/80 light:border-slate-200 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          
          {/* Logo / Brand Name */}
          <button 
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3.5 sm:gap-4 mr-4 sm:mr-6 group focus:outline-none text-left cursor-pointer"
            aria-label="Anushya Eswari Portfolio Home"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-cyan-500 flex items-center justify-center text-slate-950 font-mono font-bold shadow-md shadow-emerald-500/20 group-hover:scale-105 transition-transform duration-200 shrink-0">
              <span>AE</span>
            </div>
            <div className="flex flex-col">
              <span className="text-lg md:text-xl font-bold tracking-tight text-white light:text-slate-900 group-hover:text-emerald-400 transition-colors whitespace-nowrap">
                Anushya Eswari A
              </span>
              <span className="text-[11px] font-mono text-emerald-400 light:text-emerald-600 tracking-wider whitespace-nowrap">
                Software & AI Engineer
              </span>
            </div>
          </button>

          {/* Desktop Navigation (Multi-Page Tabs) */}
          <nav className="hidden xl:flex items-center gap-2" aria-label="Main Navigation">
            {navLinks.map((link) => {
              const isActive = activePage === link.id;
              const Icon = link.icon;
              return (
                <button
                  key={link.name}
                  onClick={() => handleNavClick(link.id)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2 cursor-pointer ${
                    isActive
                      ? 'bg-emerald-500 text-slate-950 font-bold shadow-md shadow-emerald-500/20 scale-105'
                      : 'text-slate-300 light:text-slate-600 hover:text-white light:hover:text-slate-900 hover:bg-slate-800/50 light:hover:bg-slate-100'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-slate-950' : 'text-slate-400'}`} />
                  <span>{link.name}</span>
                </button>
              );
            })}
          </nav>

          {/* Actions: Quick Resume + Dark Mode Toggle + Hamburger */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => handleNavClick('resume')}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 light:text-emerald-700 border border-emerald-500/30 transition-all hover:scale-105 active:scale-95 cursor-pointer"
              title="Go to Resume Page"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume</span>
            </button>

            {/* Dark/Light Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 light:bg-slate-100 light:hover:bg-slate-200 text-slate-300 light:text-slate-700 border border-slate-700 light:border-slate-300 transition-transform active:scale-90 cursor-pointer"
              aria-label="Toggle light and dark mode"
            >
              {darkMode ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-slate-700" />
              )}
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="xl:hidden p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 light:bg-slate-100 light:hover:bg-slate-200 text-slate-300 light:text-slate-700 border border-slate-700 light:border-slate-300 cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="xl:hidden bg-[#0B0F19]/98 light:bg-white/98 backdrop-blur-xl border-b border-slate-800 light:border-slate-200 px-4 pt-3 pb-6 space-y-1 shadow-2xl animate-in fade-in slide-in-from-top-4 duration-200">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = activePage === link.id;
            return (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.id)}
                className={`w-full text-left flex items-center gap-3 px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
                  isActive
                    ? 'bg-emerald-500 text-slate-950 font-bold shadow-md shadow-emerald-500/20'
                    : 'text-slate-300 light:text-slate-600 hover:text-white light:hover:text-slate-900 hover:bg-slate-800/60 light:hover:bg-slate-100'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-slate-950' : 'text-slate-400'}`} />
                <span>{link.name}</span>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}
