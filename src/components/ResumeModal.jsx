import React from 'react';
import { 
  X, 
  Download, 
  Printer, 
  FileText, 
  CheckCircle2, 
  Mail, 
  MapPin, 
  ExternalLink,
  GraduationCap,
  Briefcase,
  Code2,
  FolderGit2
} from 'lucide-react';
import { personalInfo, educationList, experienceList, skillCategories, projectsList } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose, onDownload }) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-4xl max-h-[92vh] flex flex-col rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Toolbar */}
        <div className="px-6 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2 text-white">
            <FileText className="w-5 h-5 text-emerald-400" />
            <span className="font-bold text-sm sm:text-base">{personalInfo.resumeFileName}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors"
              title="Print Resume"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Print</span>
            </button>

            <button
              onClick={onDownload}
              className="px-3.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-slate-950 text-xs font-bold flex items-center gap-1.5 transition-colors"
              title="Download Resume"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors ml-2"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Resume Content */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-10 bg-white text-slate-900 font-sans print:p-0 print:m-0">
          
          {/* Header */}
          <div className="border-b-2 border-slate-800 pb-5 mb-6 text-center sm:text-left sm:flex justify-between items-start">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                {personalInfo.name}
              </h1>
              <p className="text-sm font-semibold text-emerald-700 font-mono mt-0.5">
                {personalInfo.headline}
              </p>
              <p className="text-xs text-slate-600 mt-1 max-w-xl leading-relaxed">
                {personalInfo.shortIntro}
              </p>
            </div>

            <div className="mt-4 sm:mt-0 text-xs text-slate-600 sm:text-right space-y-1 font-mono">
              <div className="flex items-center sm:justify-end gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-slate-500" />
                <span>{personalInfo.location}</span>
              </div>
              <div className="flex items-center sm:justify-end gap-1.5">
                <Mail className="w-3.5 h-3.5 text-slate-500" />
                <span>{personalInfo.email}</span>
              </div>
              <div className="flex items-center sm:justify-end gap-1.5">
                <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
                <span>github.com/anushya-eswari</span>
              </div>
            </div>
          </div>

          {/* Education Section */}
          <div className="mb-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-3 font-mono flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4 text-emerald-700" /> Education
            </h2>
            <div className="space-y-3 text-xs">
              {educationList.map((edu, i) => (
                <div key={i} className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">{edu.degree}</h3>
                    <p className="text-slate-700">{edu.institution}</p>
                  </div>
                  <div className="text-right">
                    <span className="font-mono text-slate-600 block">{edu.period}</span>
                    <span className="font-bold text-emerald-700 font-mono">CGPA: {edu.cgpa}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Skills */}
          <div className="mb-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-3 font-mono flex items-center gap-1.5">
              <Code2 className="w-4 h-4 text-emerald-700" /> Technical Skills
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 text-xs">
              <div>
                <strong className="text-slate-800">Programming Languages:</strong> Python, Java
              </div>
              <div>
                <strong className="text-slate-800">Web Development:</strong> Django, React.js, Node.js, HTML5, CSS3
              </div>
              <div>
                <strong className="text-slate-800">Databases:</strong> MySQL, PostgreSQL, MongoDB, SQLite
              </div>
              <div>
                <strong className="text-slate-800">AI & GenAI:</strong> LLMs, Generative AI, RAG, AI Agents, Prompt Engineering
              </div>
              <div>
                <strong className="text-slate-800">AI Frameworks:</strong> LangChain, LangGraph
              </div>
              <div>
                <strong className="text-slate-800">Developer Tools:</strong> Git, GitHub, VS Code, MySQL Workbench, Postman
              </div>
            </div>
          </div>

          {/* Projects */}
          <div className="mb-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-3 font-mono flex items-center gap-1.5">
              <FolderGit2 className="w-4 h-4 text-emerald-700" /> Featured Projects
            </h2>
            <div className="space-y-4 text-xs">
              {projectsList.map((p, i) => (
                <div key={i} className="space-y-1">
                  <div className="flex justify-between items-center">
                    <h3 className="font-bold text-slate-900 text-sm">{p.title}</h3>
                    <span className="font-mono text-[11px] text-slate-500">{p.technologies.join(', ')}</span>
                  </div>
                  <p className="text-slate-700 leading-relaxed">{p.summary}</p>
                  <ul className="list-disc list-inside space-y-0.5 text-slate-600 pl-1">
                    {p.features.slice(0, 3).map((f, fIdx) => (
                      <li key={fIdx}>{f}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Internship Experience */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-3 font-mono flex items-center gap-1.5">
              <Briefcase className="w-4 h-4 text-emerald-700" /> Internship Experience
            </h2>
            <div className="space-y-2 text-xs">
              {experienceList.map((exp, i) => (
                <div key={i}>
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-slate-900 text-sm">{exp.role} — {exp.company}</h3>
                    <span className="font-mono text-slate-600">{exp.period}</span>
                  </div>
                  <p className="text-slate-700 mt-1">{exp.description}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
