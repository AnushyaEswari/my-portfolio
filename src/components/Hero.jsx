import React, { useState } from 'react';
import { 
  ArrowRight, 
  Download, 
  Mail, 
  Terminal, 
  Code2, 
  Sparkles, 
  Check, 
  Copy, 
  Layers, 
  Cpu, 
  Database,
  ExternalLink,
  User,
  Briefcase,
  GraduationCap,
  FolderGit2,
  FileText
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Hero({ onNavigate, onDownloadResume }) {
  const [activeCodeTab, setActiveCodeTab] = useState('agent');
  const [copied, setCopied] = useState(false);

  const codeSnippets = {
    agent: `# AI Agent & RAG Pipeline Flow
from langchain.agents import create_react_agent
from langchain_community.llms import LLM

class IntelligentPortfolioAssistant:
    def __init__(self, candidate="Anushya Eswari A."):
        self.candidate = candidate
        self.focus_areas = [
            "Python Backend", "Django", 
            "Generative AI", "LLM Pipelines"
        ]
        
    def evaluate_match(self, role="Software Engineer / AI"):
        return {
            "status": "Ready to Build & Contribute",
            "curiosity": "Continuous Learning",
            "mindset": "Engineering Practical Solutions"
        }

assistant = IntelligentPortfolioAssistant()
print(assistant.evaluate_match())`,
    
    django: `# Django Full-Stack Model Architecture
from django.db import models
from django.contrib.auth.models import User

class JobPosting(models.Model):
    title = models.CharField(max_length=200)
    company = models.ForeignKey(User, on_delete=models.CASCADE)
    requirements = models.TextField()
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.title} @ {self.company.username}"`,

    python: `# Clean Algorithmic Problem Solving
def find_optimal_solution(requirements: list[str]) -> dict:
    skills = {"Python", "Full-Stack", "GenAI", "PostgreSQL", "React"}
    matched = [req for req in requirements if req in skills]
    return {
        "candidate": "Anushya Eswari A.",
        "matches": matched,
        "passion": "100% Dedicated to Craft"
    }`
  };

  const quickNavItems = [
    {
      id: 'about',
      title: 'About Me',
      subtitle: 'Background & Profile Card',
      icon: User,
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/10 hover:border-emerald-500/50'
    },
    {
      id: 'skills',
      title: 'Technical Skills',
      subtitle: 'Languages, Web, Databases & Tools',
      icon: Code2,
      color: 'text-cyan-400',
      bg: 'bg-cyan-500/10 hover:border-cyan-500/50'
    },
    {
      id: 'projects',
      title: 'Projects Showcase',
      subtitle: 'CareerConnect & Hostel Management System',
      icon: FolderGit2,
      color: 'text-purple-400',
      bg: 'bg-purple-500/10 hover:border-purple-500/50'
    },
    {
      id: 'experience',
      title: 'Internship Experience',
      subtitle: 'Full Stack Python at BICS Global',
      icon: Briefcase,
      color: 'text-amber-400',
      bg: 'bg-amber-500/10 hover:border-amber-500/50'
    },
    {
      id: 'education',
      title: 'Education Timeline',
      subtitle: 'M.Sc. (CGPA 8.5) & B.Sc. (CGPA 8.0)',
      icon: GraduationCap,
      color: 'text-blue-400',
      bg: 'bg-blue-500/10 hover:border-blue-500/50'
    },
    {
      id: 'ai-section',
      title: 'Exploring AI & GenAI',
      subtitle: 'LLMs, RAG, Agents & Simulator',
      icon: Sparkles,
      color: 'text-pink-400',
      bg: 'bg-pink-500/10 hover:border-pink-500/50'
    }
  ];

  const handleCopyCode = () => {
    navigator.clipboard.writeText(codeSnippets[activeCodeTab]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative pt-8 pb-16 md:pt-14 md:pb-24 overflow-hidden animate-in fade-in duration-300">
      {/* Ambient background glow and grid */}
      <div className="absolute inset-0 bg-radial-gradient pointer-events-none" />
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* Main Hero Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 light:text-emerald-700 text-xs sm:text-sm font-medium animate-pulse-slow shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>Available for Software Engineer & AI Opportunities</span>
            </div>

            {/* Intro Greeting & Main Heading */}
            <div className="space-y-2">
              <p className="text-slate-400 light:text-slate-600 font-mono text-base md:text-xl">
                Hi, I'm <span className="font-bold text-emerald-400 light:text-emerald-600 whitespace-nowrap">Anushya Eswari A.</span>
              </p>
              
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15]">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 light:from-emerald-600 light:via-teal-700 light:to-cyan-700">
                  Aspiring Software Engineer & AI Engineer
                </span>
              </h1>
            </div>

            {/* Supporting description */}
            <p className="text-base sm:text-lg text-slate-300 light:text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              MSc Computer Science student building practical solutions with <span className="text-slate-100 light:text-slate-900 font-semibold">Python</span>, <span className="text-slate-100 light:text-slate-900 font-semibold">Full-Stack Development</span>, <span className="text-slate-100 light:text-slate-900 font-semibold">Generative AI</span>, <span className="text-slate-100 light:text-slate-900 font-semibold">LLMs</span>, and AI-powered technologies.
            </p>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
              <button
                onClick={() => onNavigate('projects')}
                className="px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm sm:text-base flex items-center gap-2 shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 hover:-translate-y-0.5 transition-all active:translate-y-0 cursor-pointer"
              >
                <span>View My Projects</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onDownloadResume}
                className="px-6 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 light:bg-slate-100 light:hover:bg-slate-200 text-white light:text-slate-900 border border-slate-700 light:border-slate-300 font-semibold text-sm sm:text-base flex items-center gap-2 hover:-translate-y-0.5 transition-all active:translate-y-0 shadow-sm cursor-pointer"
              >
                <Download className="w-4 h-4 text-emerald-400" />
                <span>Download Resume</span>
              </button>

              <button
                onClick={() => onNavigate('contact')}
                className="px-5 py-3.5 rounded-xl text-slate-300 light:text-slate-700 hover:text-white light:hover:text-slate-950 hover:bg-slate-800/60 light:hover:bg-slate-100 font-semibold text-sm sm:text-base flex items-center gap-2 transition-all cursor-pointer"
              >
                <Mail className="w-4 h-4 text-cyan-400" />
                <span>Contact Me</span>
              </button>
            </div>

            {/* Key Stack Quick Badges */}
            <div className="pt-6 border-t border-slate-800/80 light:border-slate-200/80 flex flex-wrap items-center justify-center lg:justify-start gap-2 text-xs font-mono text-slate-400 light:text-slate-600">
              <span className="text-slate-500 light:text-slate-400 font-sans mr-1">Core Focus:</span>
              <button 
                onClick={() => onNavigate('skills')}
                className="px-2.5 py-1 rounded-md bg-slate-800/60 light:bg-slate-100 border border-slate-700/60 light:border-slate-200 flex items-center gap-1.5 hover:border-emerald-500 transition-colors"
              >
                <Code2 className="w-3.5 h-3.5 text-emerald-400" /> Python / Django
              </button>
              <button 
                onClick={() => onNavigate('projects')}
                className="px-2.5 py-1 rounded-md bg-slate-800/60 light:bg-slate-100 border border-slate-700/60 light:border-slate-200 flex items-center gap-1.5 hover:border-cyan-500 transition-colors"
              >
                <Layers className="w-3.5 h-3.5 text-cyan-400" /> React & Modern Web
              </button>
              <button 
                onClick={() => onNavigate('ai-section')}
                className="px-2.5 py-1 rounded-md bg-slate-800/60 light:bg-slate-100 border border-slate-700/60 light:border-slate-200 flex items-center gap-1.5 hover:border-amber-500 transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-400" /> GenAI / LLMs & RAG
              </button>
              <button 
                onClick={() => onNavigate('skills')}
                className="px-2.5 py-1 rounded-md bg-slate-800/60 light:bg-slate-100 border border-slate-700/60 light:border-slate-200 flex items-center gap-1.5 hover:border-purple-500 transition-colors"
              >
                <Database className="w-3.5 h-3.5 text-purple-400" /> SQL & DBs
              </button>
            </div>
          </div>

          {/* Right Hero: Interactive Developer Terminal / Code Sandbox */}
          <div className="lg:col-span-5 relative">
            
            {/* Decorative Glow Blob */}
            <div className="absolute -top-10 -right-10 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

            {/* Terminal Window Card */}
            <div className="relative rounded-2xl bg-[#0d1321] light:bg-slate-900 border border-slate-800 shadow-2xl overflow-hidden transition-all duration-300">
              
              {/* Window Header */}
              <div className="px-4 py-3 bg-[#0a0e18] border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 text-xs font-mono text-slate-400 flex items-center gap-1">
                    <Terminal className="w-3.5 h-3.5 text-slate-400" />
                    anushya-dev-workspace
                  </span>
                </div>

                {/* Copy Button */}
                <button
                  onClick={handleCopyCode}
                  className="px-2 py-1 rounded bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-slate-200 text-xs font-mono flex items-center gap-1 transition-colors cursor-pointer"
                  title="Copy code"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Code Snippet Tabs */}
              <div className="flex border-b border-slate-800 bg-[#0c101c] px-3 pt-2 gap-2 text-xs font-mono">
                <button
                  onClick={() => setActiveCodeTab('agent')}
                  className={`px-3 py-1.5 rounded-t-md transition-colors flex items-center gap-1.5 cursor-pointer ${
                    activeCodeTab === 'agent'
                      ? 'bg-[#0d1321] text-emerald-400 border-t-2 border-emerald-500 font-semibold'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Sparkles className="w-3 h-3" /> agent_flow.py
                </button>
                <button
                  onClick={() => setActiveCodeTab('django')}
                  className={`px-3 py-1.5 rounded-t-md transition-colors flex items-center gap-1.5 cursor-pointer ${
                    activeCodeTab === 'django'
                      ? 'bg-[#0d1321] text-cyan-400 border-t-2 border-cyan-500 font-semibold'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Cpu className="w-3 h-3" /> models.py
                </button>
                <button
                  onClick={() => setActiveCodeTab('python')}
                  className={`px-3 py-1.5 rounded-t-md transition-colors flex items-center gap-1.5 cursor-pointer ${
                    activeCodeTab === 'python'
                      ? 'bg-[#0d1321] text-blue-400 border-t-2 border-blue-500 font-semibold'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Code2 className="w-3 h-3" /> solution.py
                </button>
              </div>

              {/* Code Body */}
              <div className="p-4 font-mono text-xs overflow-x-auto text-slate-300 leading-relaxed max-h-[340px]">
                <pre>
                  <code>{codeSnippets[activeCodeTab]}</code>
                </pre>
              </div>

              {/* Terminal Footer Indicator */}
              <div className="px-4 py-2.5 bg-[#0a0e18] border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Python 3.11 • LangChain • Django • React</span>
                </span>
                <span className="text-slate-500">UTF-8</span>
              </div>
            </div>

            {/* Quick Floating Badge */}
            <div className="absolute -bottom-4 -right-2 sm:-bottom-5 sm:right-4 bg-slate-900/90 backdrop-blur-md border border-slate-700/80 rounded-xl p-3 shadow-xl flex items-center gap-3 animate-float hidden sm:flex">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-emerald-500 to-cyan-500 flex items-center justify-center text-slate-950 font-bold">
                <Sparkles className="w-5 h-5 text-slate-950" />
              </div>
              <div className="text-left">
                <div className="text-xs font-bold text-white">MSc Computer Science</div>
                <div className="text-[11px] font-mono text-emerald-400">CGPA 8.5 (2025–2027)</div>
              </div>
            </div>

          </div>

        </div>

        {/* Dedicated Section Explorer Grid */}
        <div className="space-y-6 pt-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white light:text-slate-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-emerald-400" />
              <span>Explore Portfolio Sections</span>
            </h2>
            <span className="text-xs font-mono text-slate-400 light:text-slate-500">
              Select any section to view full page
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {quickNavItems.map((item) => {
              const ItemIcon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`glass-panel p-5 rounded-2xl border border-slate-800 light:border-slate-200 text-left transition-all duration-200 group hover:-translate-y-1 hover:shadow-lg cursor-pointer ${item.bg}`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-10 h-10 rounded-xl bg-slate-900/80 light:bg-white flex items-center justify-center shadow-sm ${item.color}`}>
                      <ItemIcon className="w-5 h-5" />
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-white light:group-hover:text-slate-900 group-hover:translate-x-1 transition-all" />
                  </div>
                  <h3 className="text-base font-bold text-white light:text-slate-900 group-hover:text-emerald-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-400 light:text-slate-600 mt-1">
                    {item.subtitle}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
