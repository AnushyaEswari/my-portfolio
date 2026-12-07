import React from 'react';
import { FileText, Download, Eye, CheckCircle2, Sparkles, ShieldCheck } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function ResumeSection({ onOpenResume, onDownloadResume }) {
  return (
    <section id="resume" className="py-20 bg-slate-900/40 light:bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Resume Card Container */}
        <div className="max-w-4xl mx-auto glass-panel p-8 sm:p-12 rounded-3xl border border-slate-800 light:border-slate-200 text-center relative overflow-hidden shadow-2xl">
          
          {/* Ambient Glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-40 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 light:text-emerald-700 text-xs font-mono font-semibold uppercase tracking-wider mb-4">
            <FileText className="w-3.5 h-3.5" />
            <span>Curriculum Vitae</span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white light:text-slate-900 tracking-tight mb-3">
            My <span className="gradient-text-emerald">Resume</span>
          </h2>

          {/* Subtext */}
          <p className="text-slate-300 light:text-slate-600 text-base sm:text-lg max-w-xl mx-auto mb-8 leading-relaxed">
            Interested in my skills, education, projects, and experience? You can view my complete resume directly in your browser or download a copy.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
            <button
              onClick={onDownloadResume}
              className="px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm sm:text-base flex items-center gap-2 shadow-lg shadow-emerald-500/20 hover:scale-105 active:scale-95 transition-all"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume ({personalInfo.resumeFileName})</span>
            </button>

            <button
              onClick={onOpenResume}
              className="px-6 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 light:bg-slate-200 light:hover:bg-slate-300 text-white light:text-slate-900 font-semibold text-sm sm:text-base flex items-center gap-2 border border-slate-700 light:border-slate-300 hover:scale-105 active:scale-95 transition-all"
            >
              <Eye className="w-4 h-4 text-emerald-400 light:text-emerald-700" />
              <span>View Resume in Browser</span>
            </button>
          </div>

          {/* Snapshot pills */}
          <div className="pt-6 border-t border-slate-800/80 light:border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono text-slate-400 light:text-slate-600">
            <div className="flex items-center justify-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>M.Sc. Computer Science</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Python, Django & GenAI Focus</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Recruiter & ATS Ready</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
