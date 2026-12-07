import React from 'react';
import { GraduationCap, Calendar, Award, BookOpen, CheckCircle2 } from 'lucide-react';
import { educationList } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="py-20 bg-slate-900/40 light:bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 light:text-emerald-700 text-xs font-mono font-semibold uppercase tracking-wider">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white light:text-slate-900 tracking-tight">
            Education <span className="gradient-text-emerald">Timeline</span>
          </h2>
          <p className="text-slate-400 light:text-slate-600 text-base sm:text-lg">
            Academic milestones and computer science coursework across postgraduate and undergraduate studies.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="max-w-3xl mx-auto space-y-8 relative before:absolute before:inset-0 before:left-6 sm:before:left-8 before:w-0.5 before:bg-slate-800 light:before:bg-slate-300">
          
          {educationList.map((edu, idx) => {
            const isCurrent = idx === 0;

            return (
              <div key={idx} className="relative pl-14 sm:pl-20 group">
                
                {/* Timeline Icon Node */}
                <div className={`absolute left-0 sm:left-2 top-1.5 w-12 h-12 rounded-2xl flex items-center justify-center border transition-transform duration-200 group-hover:scale-110 shadow-lg ${
                  isCurrent 
                    ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-bold' 
                    : 'bg-slate-800 light:bg-white text-emerald-400 light:text-emerald-600 border-slate-700 light:border-slate-300'
                }`}>
                  <GraduationCap className="w-6 h-6" />
                </div>

                {/* Education Card */}
                <div className="glass-panel p-6 sm:p-7 rounded-2xl border border-slate-800 light:border-slate-200 hover:border-emerald-500/40 transition-all shadow-md">
                  
                  {/* Top Bar */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-800 light:border-slate-200">
                    <div>
                      <span className="text-xs font-mono font-semibold text-emerald-400 light:text-emerald-600">
                        {edu.period} • {edu.status}
                      </span>
                      <h3 className="text-xl font-bold text-white light:text-slate-900">
                        {edu.degree}
                      </h3>
                      <p className="text-sm font-medium text-slate-300 light:text-slate-700">
                        {edu.institution}
                      </p>
                    </div>

                    {/* CGPA Badge */}
                    <div className="self-start sm:self-center px-3.5 py-1.5 rounded-xl bg-emerald-500/10 light:bg-emerald-50 border border-emerald-500/30 flex items-center gap-2">
                      <Award className="w-4 h-4 text-emerald-400 light:text-emerald-700" />
                      <span className="text-xs font-mono font-bold text-emerald-400 light:text-emerald-800">
                        CGPA: {edu.cgpa}
                      </span>
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="pt-4 space-y-2">
                    {edu.highlights.map((h, hIdx) => (
                      <div key={hIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 light:text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>

                </div>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}
