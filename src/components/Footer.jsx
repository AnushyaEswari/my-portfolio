import React from 'react';
import { ArrowUp, Heart, Sparkles, Code2, Mail, Home, User, FolderGit2, Briefcase, GraduationCap, FileText } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { personalInfo } from '../data/portfolioData';

export default function Footer({ onNavigate }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Skills', id: 'skills' },
    { name: 'Projects', id: 'projects' },
    { name: 'Experience', id: 'experience' },
    { name: 'Education', id: 'education' },
    { name: 'AI & GenAI', id: 'ai-section' },
    { name: 'Resume', id: 'resume' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <footer className="bg-[#070a12] light:bg-slate-100 border-t border-slate-800/80 light:border-slate-200 py-12 relative mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-800/60 light:border-slate-200/80">
          
          {/* Brand & Tagline */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-1">
            <button 
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2 cursor-pointer text-left"
            >
              <span className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-slate-950 font-bold font-mono text-xs">
                AE
              </span>
              <span className="text-base font-bold text-white light:text-slate-900 tracking-tight whitespace-nowrap">
                Anushya Eswari A.
              </span>
            </button>
            <p className="text-xs font-mono text-emerald-400 light:text-emerald-700">
              Web Developer | AI Enthusiast
            </p>
          </div>

          {/* Page Links */}
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs font-medium text-slate-400 light:text-slate-600">
            {footerLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => onNavigate(link.id)}
                className="hover:text-emerald-400 light:hover:text-emerald-600 transition-colors cursor-pointer"
              >
                {link.name}
              </button>
            ))}
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-3">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-xl bg-slate-800/80 hover:bg-slate-700 light:bg-slate-200 light:hover:bg-slate-300 text-slate-300 light:text-slate-700 hover:text-white flex items-center justify-center transition-all hover:-translate-y-0.5"
              aria-label="GitHub Profile"
            >
              <GithubIcon className="w-4 h-4" />
            </a>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-xl bg-slate-800/80 hover:bg-slate-700 light:bg-slate-200 light:hover:bg-slate-300 text-slate-300 light:text-slate-700 hover:text-white flex items-center justify-center transition-all hover:-translate-y-0.5"
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>

            <a
              href={`mailto:${personalInfo.email}`}
              className="w-9 h-9 rounded-xl bg-slate-800/80 hover:bg-slate-700 light:bg-slate-200 light:hover:bg-slate-300 text-slate-300 light:text-slate-700 hover:text-white flex items-center justify-center transition-all hover:-translate-y-0.5"
              aria-label="Email Anushya"
            >
              <Mail className="w-4 h-4" />
            </a>

            <button
              onClick={scrollToTop}
              className="w-9 h-9 rounded-xl bg-emerald-500/10 hover:bg-emerald-500 text-emerald-400 hover:text-slate-950 border border-emerald-500/30 flex items-center justify-center transition-all hover:-translate-y-0.5 ml-1 cursor-pointer"
              title="Back to Top"
              aria-label="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Bottom Copyright & Tech Stack */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-slate-500 light:text-slate-500">
          <p>
            © 2026 Anushya Eswari. All rights reserved.
          </p>

          <p className="flex items-center gap-1.5">
            <span>Crafted with React & Tailwind CSS</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
