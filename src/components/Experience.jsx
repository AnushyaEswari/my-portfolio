import React from 'react';
import { Briefcase, Calendar, Building2, CheckCircle, Code, Award } from 'lucide-react';
import { experienceList } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 light:text-emerald-700 text-xs font-mono font-semibold uppercase tracking-wider">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Practical Exposure</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white light:text-slate-900 tracking-tight">
            Work & <span className="gradient-text-emerald">Internship Experience</span>
          </h2>
          <p className="text-slate-400 light:text-slate-600 text-base sm:text-lg">
            Hands-on industry learning and software engineering internship experience.
          </p>
        </div>

        {/* Experience Timeline Card */}
        <div className="max-w-4xl mx-auto">
          {experienceList.map((exp, index) => (
            <div
              key={index}
              className="glass-panel p-6 sm:p-8 rounded-2xl border border-slate-800 light:border-slate-200 relative overflow-hidden shadow-xl hover:border-emerald-500/40 transition-all group"
            >
              {/* Subtle top indicator bar */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500" />

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800 light:border-slate-200">
                <div className="space-y-1">
                  <div className="flex items-center gap-2.5">
                    <h3 className="text-xl sm:text-2xl font-bold text-white light:text-slate-900">
                      {exp.role}
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold bg-emerald-500/10 text-emerald-400 light:text-emerald-700 border border-emerald-500/30">
                      {exp.type}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-400 light:text-slate-600">
                    <span className="flex items-center gap-1.5 font-semibold text-white light:text-slate-800">
                      <Building2 className="w-4 h-4 text-emerald-400" />
                      {exp.company}
                    </span>
                    <span className="flex items-center gap-1.5 font-mono">
                      <Calendar className="w-4 h-4 text-cyan-400" />
                      {exp.period}
                    </span>
                  </div>
                </div>

                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800/80 light:bg-slate-100 text-slate-300 light:text-slate-700 text-xs font-mono border border-slate-700 light:border-slate-300 self-start md:self-auto">
                  <Award className="w-4 h-4 text-amber-400" />
                  <span>Practical Learning Experience</span>
                </div>
              </div>

              {/* Description Body */}
              <div className="pt-6 space-y-4">
                <p className="text-sm sm:text-base text-slate-300 light:text-slate-700 leading-relaxed">
                  {exp.description}
                </p>

                {/* Key Highlights */}
                <div className="space-y-2 pt-2">
                  <h4 className="text-xs uppercase tracking-wider font-mono font-semibold text-slate-400 light:text-slate-500">
                    Key Highlights & Practical Takeaways:
                  </h4>
                  <div className="space-y-2">
                    {exp.highlights.map((highlight, hIdx) => (
                      <div key={hIdx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-300 light:text-slate-700">
                        <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Badges */}
                <div className="pt-4 border-t border-slate-800/80 light:border-slate-200/80 flex flex-wrap gap-2 items-center">
                  <span className="text-xs font-mono text-slate-400 light:text-slate-500 mr-2">Focus Skills:</span>
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-800/60 light:bg-slate-100 text-emerald-400 light:text-emerald-700 border border-slate-700/60 light:border-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
