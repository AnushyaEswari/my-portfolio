import React, { useState } from 'react';
import { 
  Code2, 
  Globe, 
  Database, 
  Sparkles, 
  Cpu, 
  Wrench, 
  CheckCircle, 
  Terminal,
  Server,
  Layers,
  Search
} from 'lucide-react';
import { skillCategories } from '../data/portfolioData';

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const iconMap = {
    Code2: Code2,
    Globe: Globe,
    Database: Database,
    Sparkles: Sparkles,
    Cpu: Cpu,
    Wrench: Wrench,
  };

  const categories = ['All', ...skillCategories.map(c => c.name)];

  const filteredCategories = skillCategories.filter(cat => {
    if (selectedCategory !== 'All' && cat.name !== selectedCategory) {
      return false;
    }
    if (searchTerm) {
      const matchesCategory = cat.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesSkill = cat.skills.some(s => s.name.toLowerCase().includes(searchTerm.toLowerCase()));
      return matchesCategory || matchesSkill;
    }
    return true;
  });

  return (
    <section id="skills" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 light:text-emerald-700 text-xs font-mono font-semibold uppercase tracking-wider">
            <Code2 className="w-3.5 h-3.5" />
            <span>Technical Toolkit</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white light:text-slate-900 tracking-tight">
            Skills & <span className="gradient-text-emerald">Competencies</span>
          </h2>
          <p className="text-slate-400 light:text-slate-600 text-base sm:text-lg">
            Organized categorized overview of programming languages, web stacks, database management, and emerging AI technologies.
          </p>
        </div>

        {/* Filter Pills & Quick Search */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">
          
          {/* Category Pills */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                  selectedCategory === cat
                    ? 'bg-emerald-500 text-slate-950 font-bold shadow-md shadow-emerald-500/20 scale-105'
                    : 'bg-slate-800/80 light:bg-slate-200/80 text-slate-300 light:text-slate-700 hover:bg-slate-700 light:hover:bg-slate-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search skill (e.g., Python)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-slate-900/80 light:bg-white border border-slate-700 light:border-slate-300 text-xs text-slate-200 light:text-slate-900 placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
            />
          </div>

        </div>

        {/* Skill Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((category) => {
            const Icon = iconMap[category.icon] || Code2;
            
            return (
              <div
                key={category.name}
                className="glass-panel p-6 rounded-2xl border border-slate-800 light:border-slate-200 hover:border-emerald-500/40 light:hover:border-emerald-500/50 transition-all duration-300 group hover:-translate-y-1 shadow-lg"
              >
                {/* Card Header */}
                <div className="flex items-center gap-3.5 pb-4 border-b border-slate-800/80 light:border-slate-200">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500/20 to-cyan-500/20 text-emerald-400 light:text-emerald-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white light:text-slate-900 group-hover:text-emerald-400 transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-xs text-slate-400 light:text-slate-500 line-clamp-1">
                      {category.description}
                    </p>
                  </div>
                </div>

                {/* Skills Badges List */}
                <div className="pt-4 flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="px-3 py-2 rounded-xl bg-slate-800/60 light:bg-slate-100/90 border border-slate-700/60 light:border-slate-200 hover:border-emerald-500/50 flex items-center justify-between gap-2 flex-grow sm:flex-grow-0 transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        <span className="text-xs font-semibold text-slate-200 light:text-slate-900">
                          {skill.name}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-900/80 light:bg-slate-200 text-emerald-400 light:text-emerald-700">
                        {skill.badge}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Subtext description */}
                <div className="mt-4 pt-3 border-t border-slate-800/60 light:border-slate-200/60 flex items-center justify-between text-[11px] text-slate-400 light:text-slate-500 font-mono">
                  <span>{category.skills.length} core technologies</span>
                  <span className="text-emerald-400 light:text-emerald-600">Active Proficiency</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Learning Mindset Footer */}
        <div className="mt-12 p-4 rounded-xl bg-slate-900/60 light:bg-slate-100 border border-slate-800 light:border-slate-200 max-w-2xl mx-auto text-center">
          <p className="text-xs sm:text-sm text-slate-300 light:text-slate-700">
            💡 <strong className="text-white light:text-slate-900">Philosophy:</strong> Prioritizing deep understanding of core fundamentals and clean code over shallow memorization, while swiftly adapting to project tech stacks.
          </p>
        </div>

      </div>
    </section>
  );
}
