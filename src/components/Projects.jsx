import React, { useState } from 'react';
import { 
  FolderGit2, 
  ExternalLink, 
  ArrowUpRight, 
  CheckCircle2, 
  Layers, 
  Sparkles, 
  Code2, 
  Database,
  Eye,
  Laptop
} from 'lucide-react';
import { GithubIcon } from './Icons';
import { projectsList } from '../data/portfolioData';
import ProjectModal from './ProjectModal';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeFilter, setActiveFilter] = useState('All');

  const filterTabs = ['All', 'Django / Full Stack'];

  const filteredProjects = projectsList.filter((proj) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Django / Full Stack') return proj.category.includes('Django');
    return true;
  });

  return (
    <section id="projects" className="py-20 bg-slate-900/30 light:bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 light:text-emerald-700 text-xs font-mono font-semibold uppercase tracking-wider">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Featured Work</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white light:text-slate-900 tracking-tight">
            Featured <span className="gradient-text-emerald">Projects</span>
          </h2>
          <p className="text-slate-400 light:text-slate-600 text-base sm:text-lg">
            Practical software applications and full-stack solutions built with Django, Python, and relational databases.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center mb-10">
          <div className="p-1 bg-slate-800/80 light:bg-slate-200/80 rounded-xl border border-slate-700 light:border-slate-300 inline-flex gap-1">
            {filterTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveFilter(tab)}
                className={`px-4 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                  activeFilter === tab
                    ? 'bg-emerald-500 text-slate-950 font-bold shadow-sm'
                    : 'text-slate-300 light:text-slate-700 hover:text-white light:hover:text-slate-900'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {filteredProjects.map((project, index) => {
            return (
              <div
                key={project.id}
                className="glass-panel rounded-2xl border border-slate-800 light:border-slate-200 overflow-hidden flex flex-col group hover:border-emerald-500/40 light:hover:border-emerald-500/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                {/* Project Visual Mockup Header */}
                <div className={`h-48 relative p-6 bg-gradient-to-br ${project.color} flex flex-col justify-between overflow-hidden`}>
                  {/* Subtle Grid / Pattern Overlay */}
                  <div className="absolute inset-0 bg-black/25 backdrop-blur-[2px]" />
                  <div className="absolute inset-0 bg-grid-pattern opacity-20" />

                  {/* Top Bar of Mockup */}
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded-md bg-black/50 backdrop-blur-md text-white border border-white/10 text-[11px] font-mono font-medium">
                      {project.category}
                    </span>
                    <span className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white text-xs font-mono font-bold">
                      0{index + 1}
                    </span>
                  </div>

                  {/* Center Mockup Indicator */}
                  <div className="relative z-10 space-y-1">
                    <div className="inline-flex items-center gap-1.5 text-white/90 text-xs font-mono">
                      <Laptop className="w-3.5 h-3.5" /> Full Stack App
                    </div>
                    <h3 className="text-xl font-bold text-white tracking-tight leading-snug drop-shadow-md">
                      {project.title.split(':')[0]}
                    </h3>
                  </div>
                </div>

                {/* Card Content Body */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="space-y-1">
                      <h4 className="text-lg font-bold text-white light:text-slate-900 group-hover:text-emerald-400 transition-colors">
                        {project.title}
                      </h4>
                      <p className="text-xs font-mono text-emerald-400 light:text-emerald-600">
                        {project.tagline}
                      </p>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-300 light:text-slate-600 line-clamp-3 leading-relaxed">
                      {project.summary}
                    </p>

                    {/* Key Features Quick Peek */}
                    <div className="pt-2 space-y-1.5">
                      <span className="text-[11px] font-mono text-slate-400 light:text-slate-500 uppercase tracking-wider block font-semibold">
                        Core Capabilities:
                      </span>
                      <div className="space-y-1">
                        {project.features.slice(0, 3).map((feat, i) => (
                          <div key={i} className="flex items-center gap-2 text-xs text-slate-300 light:text-slate-700">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                            <span className="truncate">{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Technology Badges */}
                  <div className="space-y-4 pt-2">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-800/80 light:bg-slate-100 text-slate-300 light:text-slate-700 border border-slate-700/60 light:border-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="pt-3 border-t border-slate-800 light:border-slate-200 flex items-center gap-2.5">
                      <button
                        onClick={() => setSelectedProject(project)}
                        className="flex-1 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors shadow-sm"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>View Project</span>
                      </button>

                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 light:bg-slate-100 light:hover:bg-slate-200 text-slate-200 light:text-slate-800 border border-slate-700 light:border-slate-300 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                        title="GitHub Repository"
                      >
                        <GithubIcon className="w-3.5 h-3.5" />
                        <span>GitHub</span>
                      </a>
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Project Details Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
