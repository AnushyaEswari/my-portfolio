import React from 'react';
import { 
  X, 
  ExternalLink, 
  CheckCircle2, 
  Code2, 
  Layers, 
  Sparkles, 
  ShieldCheck,
  Server
} from 'lucide-react';
import { GithubIcon } from './Icons';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0e1626] light:bg-white border border-slate-700 light:border-slate-300 shadow-2xl text-slate-100 light:text-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="sticky top-0 z-10 px-6 py-4 bg-[#0a0f1d]/95 light:bg-slate-100/95 backdrop-blur-md border-b border-slate-800 light:border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-400 light:text-emerald-700 border border-emerald-500/30 text-xs font-mono font-semibold">
              {project.category}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 light:bg-slate-200 light:hover:bg-slate-300 text-slate-400 light:text-slate-700 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6">
          
          {/* Title & Tagline */}
          <div className="space-y-1">
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white light:text-slate-900">
              {project.title}
            </h3>
            <p className="text-emerald-400 light:text-emerald-600 font-mono text-sm">
              {project.tagline}
            </p>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 light:text-slate-500 font-mono">
              Overview
            </h4>
            <p className="text-sm sm:text-base text-slate-300 light:text-slate-700 leading-relaxed">
              {project.summary}
            </p>
          </div>

          {/* Architecture / Design pattern */}
          {project.architecture && (
            <div className="p-4 rounded-xl bg-slate-800/40 light:bg-slate-50 border border-slate-700/60 light:border-slate-200 space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-cyan-400 light:text-cyan-700">
                <Server className="w-3.5 h-3.5" />
                <span>Architecture & Data Flow</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 light:text-slate-600">
                {project.architecture}
              </p>
            </div>
          )}

          {/* Technologies */}
          <div className="space-y-2.5">
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 light:text-slate-500 font-mono">
              Technologies & Tools
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-lg text-xs font-mono bg-slate-800 light:bg-slate-100 text-slate-200 light:text-slate-800 border border-slate-700 light:border-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Key Features List */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 light:text-slate-500 font-mono">
              Key Features & Implementation
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.features.map((feat, idx) => (
                <div 
                  key={idx} 
                  className="p-3 rounded-lg bg-slate-800/30 light:bg-slate-50 border border-slate-800 light:border-slate-200 flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 light:text-slate-700"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Action Links */}
          <div className="pt-4 border-t border-slate-800 light:border-slate-200 flex flex-wrap gap-3">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 light:bg-slate-200 light:hover:bg-slate-300 text-white light:text-slate-900 text-sm font-semibold flex items-center gap-2 transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
              <span>View on GitHub</span>
            </a>
            <button
              onClick={() => {
                alert(`Repository link: ${project.github}`);
              }}
              className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 text-sm font-bold flex items-center gap-2 transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Live Details</span>
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
