import React, { useState } from 'react';
import { 
  Sparkles, 
  Brain, 
  Terminal, 
  Layers, 
  Bot, 
  Workflow, 
  AppWindow, 
  CheckCircle2, 
  Play, 
  Cpu, 
  ArrowRight,
  Database,
  Search,
  MessageSquareCode,
  Check
} from 'lucide-react';
import { aiExplorationTopics } from '../data/portfolioData';

export default function AiGenAiSection() {
  const [activePipelineStep, setActivePipelineStep] = useState(0);
  const [isSimulating, setIsSimulating] = useState(false);

  const iconMap = {
    Brain: Brain,
    Terminal: Terminal,
    Sparkles: Sparkles,
    Layers: Layers,
    Bot: Bot,
    Workflow: Workflow,
    AppWindow: AppWindow,
    CheckCircle2: CheckCircle2,
  };

  const pipelineSteps = [
    {
      id: 1,
      name: "1. Prompt Input",
      desc: "User query & task instructions",
      tag: "Input Tokenization",
      detail: "Captures natural language query and context from application user.",
      icon: Terminal
    },
    {
      id: 2,
      name: "2. Vector Retrieval (RAG)",
      desc: "Cosine similarity search on embeddings",
      tag: "Context Grounding",
      detail: "Queries vector database (e.g., Chroma/FAISS) to fetch relevant domain documents.",
      icon: Database
    },
    {
      id: 3,
      name: "3. LangChain / Agent Reasoning",
      desc: "Tool calling & planning loops",
      tag: "LangGraph Orchestration",
      detail: "Decides whether to invoke external APIs, compute math, or branch conditionally.",
      icon: Bot
    },
    {
      id: 4,
      name: "4. Evaluated Output",
      desc: "Structured, grounded response",
      tag: "Response Delivery",
      detail: "Synthesizes final response verified for relevance and factual accuracy.",
      icon: Sparkles
    }
  ];

  const handleSimulateFlow = () => {
    if (isSimulating) return;
    setIsSimulating(true);
    let step = 0;
    setActivePipelineStep(step);

    const interval = setInterval(() => {
      step++;
      if (step < pipelineSteps.length) {
        setActivePipelineStep(step);
      } else {
        clearInterval(interval);
        setIsSimulating(false);
      }
    }, 1200);
  };

  return (
    <section id="ai-section" className="py-20 relative overflow-hidden">
      
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 light:text-cyan-700 text-xs font-mono font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Emerging Technology Journey</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white light:text-slate-900 tracking-tight">
            Exploring <span className="gradient-text-emerald">AI & Generative AI</span>
          </h2>
          <p className="text-slate-400 light:text-slate-600 text-base sm:text-lg">
            Actively studying modern LLMs, autonomous agents, retrieval-augmented generation (RAG), and AI integration architectures.
          </p>
        </div>

        {/* Interactive AI Agent & RAG Pipeline Visualization */}
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-cyan-500/30 light:border-cyan-500/40 mb-14 shadow-2xl relative overflow-hidden">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800 light:border-slate-200">
            <div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
                <h3 className="text-lg font-bold text-white light:text-slate-900">
                  Interactive RAG & Agent Pipeline Architecture
                </h3>
              </div>
              <p className="text-xs text-slate-400 light:text-slate-600 mt-1">
                Visualizing how modern LLMs combine vector embeddings, agent reasoning, and evaluation.
              </p>
            </div>

            <button
              onClick={handleSimulateFlow}
              disabled={isSimulating}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold flex items-center gap-2 transition-all ${
                isSimulating
                  ? 'bg-cyan-500/20 text-cyan-300 cursor-not-allowed'
                  : 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-md shadow-cyan-500/20 hover:scale-105 active:scale-95'
              }`}
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>{isSimulating ? 'Simulating Pipeline Flow...' : 'Simulate RAG Flow'}</span>
            </button>
          </div>

          {/* Interactive Flow Nodes */}
          <div className="pt-8 grid grid-cols-1 md:grid-cols-4 gap-4 relative">
            {pipelineSteps.map((step, idx) => {
              const StepIcon = step.icon;
              const isActive = activePipelineStep === idx;
              const isPast = activePipelineStep > idx;

              return (
                <div
                  key={step.id}
                  onClick={() => setActivePipelineStep(idx)}
                  className={`p-4 rounded-2xl border transition-all duration-300 cursor-pointer text-left relative ${
                    isActive
                      ? 'bg-cyan-950/40 light:bg-cyan-50/80 border-cyan-400 shadow-lg shadow-cyan-500/10 scale-102'
                      : isPast
                      ? 'bg-slate-800/40 light:bg-slate-100 border-emerald-500/40 opacity-90'
                      : 'bg-slate-900/40 light:bg-slate-50 border-slate-800 light:border-slate-200 opacity-70 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      isActive 
                        ? 'bg-cyan-500 text-slate-950' 
                        : isPast 
                        ? 'bg-emerald-500 text-slate-950' 
                        : 'bg-slate-800 text-slate-400'
                    }`}>
                      <StepIcon className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800/80 light:bg-slate-200 text-slate-300 light:text-slate-700">
                      {step.tag}
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-white light:text-slate-900 mb-1">
                    {step.name}
                  </h4>
                  <p className="text-xs text-slate-400 light:text-slate-600 mb-2">
                    {step.desc}
                  </p>

                  <div className="pt-2 border-t border-slate-800/60 light:border-slate-200/60 text-[11px] text-cyan-400 light:text-cyan-700 font-mono">
                    {step.detail}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Interactive Prompt Log Simulation */}
          <div className="mt-6 p-4 rounded-xl bg-[#090d16] light:bg-slate-100 border border-slate-800 light:border-slate-300 font-mono text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-slate-300 light:text-slate-700">
            <div className="flex items-center gap-2">
              <MessageSquareCode className="w-4 h-4 text-cyan-400 shrink-0" />
              <span>
                <strong className="text-emerald-400">Current Step Context:</strong> {pipelineSteps[activePipelineStep].detail}
              </span>
            </div>
            <span className="text-[11px] text-slate-500 light:text-slate-500 shrink-0">
              LangChain • Vector Store • LLM Orchestration
            </span>
          </div>

        </div>

        {/* 8 Explored Topics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {aiExplorationTopics.map((topic, idx) => {
            const Icon = iconMap[topic.icon] || Sparkles;

            return (
              <div
                key={idx}
                className="glass-panel p-5 rounded-2xl border border-slate-800 light:border-slate-200 hover:border-cyan-500/40 hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 light:text-cyan-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800/80 light:bg-slate-100 text-slate-300 light:text-slate-600 border border-slate-700/50 light:border-slate-200">
                      {topic.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-white light:text-slate-900 group-hover:text-cyan-400 transition-colors">
                      {topic.title}
                    </h3>
                    <p className="text-xs text-slate-400 light:text-slate-600 mt-2 leading-relaxed">
                      {topic.description}
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800/60 light:border-slate-200/60 flex items-center gap-1.5 text-[11px] font-mono text-cyan-400 light:text-cyan-700">
                  <Check className="w-3.5 h-3.5" />
                  <span>Actively Learning</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Disclaimer Note (Truthful representation) */}
        <div className="mt-10 text-center">
          <p className="text-xs font-mono text-slate-400 light:text-slate-500 max-w-xl mx-auto">
            * These represent areas of continuous study, practical hands-on tutorials, and ongoing project implementations as an aspiring software & AI engineer.
          </p>
        </div>

      </div>
    </section>
  );
}
