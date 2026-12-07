import React from 'react';
import { 
  User, 
  GraduationCap, 
  MapPin, 
  Target, 
  Code, 
  Cpu, 
  BookOpen, 
  Lightbulb, 
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function About() {
  const qualities = [
    {
      icon: GraduationCap,
      title: "Pursuing M.Sc. Computer Science",
      desc: "Strengthening core computer science fundamentals, data structures, backend engineering, and algorithms with a strong academic record (CGPA 8.5)."
    },
    {
      icon: Code,
      title: "Full-Stack & Python Development",
      desc: "Developing web applications utilizing Python and Django alongside React, RESTful architectures, and SQL/NoSQL databases."
    },
    {
      icon: Sparkles,
      title: "Exploring AI, LLMs & AI Agents",
      desc: "Actively studying modern Generative AI, Prompt Engineering, RAG systems, and AI agent frameworks like LangChain & LangGraph."
    },
    {
      icon: Lightbulb,
      title: "Practical Problem Solving",
      desc: "Driven by converting practical requirements—such as employment portals and hostel management—into functional, user-friendly software."
    },
    {
      icon: BookOpen,
      title: "Continuous & Fast Learner",
      desc: "Regularly upskilling with modern developer tools, framework patterns, and emerging artificial intelligence paradigms."
    },
    {
      icon: Target,
      title: "Recruiter & Team Ready",
      desc: "Honest, disciplined fresher mindset ready to collaborate, write clean maintainable code, and contribute actively to engineering teams."
    }
  ];

  return (
    <section id="about" className="py-20 bg-slate-900/40 light:bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 light:text-emerald-700 text-xs font-mono font-semibold uppercase tracking-wider">
            <User className="w-3.5 h-3.5" />
            <span>About Me</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white light:text-slate-900 tracking-tight">
            Aspiring Software Engineer with a Passion for <span className="gradient-text-emerald">Building & Learning</span>
          </h2>
          <p className="text-slate-400 light:text-slate-600 text-base sm:text-lg">
            A truthful summary of my academic background, technical interests, and software development journey.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Narrative & Key Highlights */}
          <div className="lg:col-span-7 space-y-6">
            <div className="glass-panel p-6 sm:p-8 rounded-2xl space-y-4">
              <h3 className="text-xl font-bold text-white light:text-slate-900 flex items-center gap-2">
                <span>Who I Am</span>
              </h3>
              
              <p className="text-slate-300 light:text-slate-700 leading-relaxed text-sm sm:text-base">
                I am <span className="font-semibold text-emerald-400 light:text-emerald-600">Anushya Eswari A.</span>, an MSc Computer Science student passionate about software engineering, full-stack web development, and artificial intelligence. My goal is to build reliable, high-quality software while continuously expanding my technical horizons.
              </p>

              <p className="text-slate-300 light:text-slate-700 leading-relaxed text-sm sm:text-base">
                During my academic journey and practical internship at <strong className="text-white light:text-slate-900">BICS Global</strong>, I strengthened my hands-on knowledge of Python, Django, database modeling, and front-end essentials. I love designing practical systems like employment portals and management systems that simplify real-world tasks.
              </p>

              <p className="text-slate-300 light:text-slate-700 leading-relaxed text-sm sm:text-base">
                I am also actively exploring <span className="text-cyan-400 light:text-cyan-700 font-medium">Generative AI, Large Language Models (LLMs), RAG architectures, and AI Agents</span> using tools like LangChain. I believe in honest, practical engineering—focusing on solid fundamentals, writing clean code, and being a dependable team contributor.
              </p>

              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-slate-300 light:text-slate-700 font-medium">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Strong Computer Science Foundations</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Practical Full-Stack Project Experience</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Active Learner in AI & LLM Systems</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Curious & Adaptable Team Player</span>
                </div>
              </div>
            </div>

            {/* Quality Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {qualities.slice(0, 4).map((q, idx) => {
                const Icon = q.icon;
                return (
                  <div key={idx} className="glass-panel p-5 rounded-xl space-y-2 hover:border-emerald-500/40 transition-colors">
                    <div className="w-9 h-9 rounded-lg bg-emerald-500/10 text-emerald-400 light:text-emerald-600 flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h4 className="text-sm font-bold text-white light:text-slate-900">{q.title}</h4>
                    <p className="text-xs text-slate-400 light:text-slate-600 leading-relaxed">{q.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Professional Profile Card */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* The Dedicated Profile Card */}
            <div className="glass-panel rounded-2xl p-6 sm:p-7 space-y-6 border-emerald-500/30 relative overflow-hidden shadow-xl">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />
              
              <div className="flex items-center gap-4 pb-5 border-b border-slate-800 light:border-slate-200">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-emerald-500 to-cyan-500 flex items-center justify-center text-slate-950 font-bold text-xl shadow-lg shadow-emerald-500/20">
                  AE
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white light:text-slate-900">{personalInfo.name}</h4>
                  <p className="text-xs font-mono text-emerald-400 light:text-emerald-600 font-medium">Aspiring Software & AI Engineer</p>
                  <span className="inline-flex items-center gap-1.5 mt-1 text-[11px] text-slate-400 light:text-slate-500">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    Open for Entry-Level Roles & Internships
                  </span>
                </div>
              </div>

              {/* Specific Field Badges requested */}
              <div className="space-y-4">
                <div className="p-3.5 rounded-xl bg-slate-800/50 light:bg-slate-100/70 border border-slate-700/60 light:border-slate-200 flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 light:text-emerald-600 shrink-0 mt-0.5">
                    <Target className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-slate-400 light:text-slate-500 font-mono font-medium block">
                      Role
                    </span>
                    <span className="text-sm font-semibold text-white light:text-slate-900">
                      Aspiring Software Engineer / AI Engineer
                    </span>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-800/50 light:bg-slate-100/70 border border-slate-700/60 light:border-slate-200 flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 light:text-cyan-600 shrink-0 mt-0.5">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-slate-400 light:text-slate-500 font-mono font-medium block">
                      Education
                    </span>
                    <span className="text-sm font-semibold text-white light:text-slate-900">
                      M.Sc. Computer Science (2025–2027)
                    </span>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-800/50 light:bg-slate-100/70 border border-slate-700/60 light:border-slate-200 flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400 light:text-purple-600 shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-slate-400 light:text-slate-500 font-mono font-medium block">
                      Location
                    </span>
                    <span className="text-sm font-semibold text-white light:text-slate-900">
                      India
                    </span>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-800/50 light:bg-slate-100/70 border border-slate-700/60 light:border-slate-200 flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 light:text-amber-600 shrink-0 mt-0.5">
                    <Cpu className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-slate-400 light:text-slate-500 font-mono font-medium block">
                      Focus
                    </span>
                    <span className="text-sm font-semibold text-white light:text-slate-900">
                      Software Development, Full-Stack Development & AI
                    </span>
                  </div>
                </div>
              </div>

              {/* Key Quick Note */}
              <div className="pt-2 text-xs text-slate-400 light:text-slate-500 font-mono text-center border-t border-slate-800/80 light:border-slate-200">
                Truthful & transparent fresher profile • No exaggerated metrics
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
