import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import Navbar from './components/Navbar';
import PageHeader from './components/PageHeader';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import AiGenAiSection from './components/AiGenAiSection';
import ResumeSection from './components/ResumeSection';
import ResumeModal from './components/ResumeModal';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { personalInfo } from './data/portfolioData';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [darkMode, setDarkMode] = useState(true);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  useEffect(() => {
    // Read saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
      setDarkMode(false);
      document.documentElement.classList.add('light');
    } else {
      setDarkMode(true);
      document.documentElement.classList.remove('light');
    }

    // Read initial page from hash if available
    const initialHash = window.location.hash.replace('#', '');
    const validPages = ['home', 'about', 'skills', 'projects', 'experience', 'education', 'ai-section', 'resume', 'contact'];
    if (validPages.includes(initialHash)) {
      setActivePage(initialHash);
    }

    const handleHashChange = () => {
      const currentHash = window.location.hash.replace('#', '');
      if (validPages.includes(currentHash)) {
        setActivePage(currentHash);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateToPage = (pageId) => {
    setActivePage(pageId);
    window.location.hash = pageId;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleDarkMode = () => {
    if (darkMode) {
      document.documentElement.classList.add('light');
      localStorage.setItem('theme', 'light');
      setDarkMode(false);
    } else {
      document.documentElement.classList.remove('light');
      localStorage.setItem('theme', 'dark');
      setDarkMode(true);
    }
  };

  const triggerConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#10B981', '#06B6D4', '#3B82F6', '#F59E0B']
    });
  };

  const handleDownloadResume = () => {
    triggerConfetti();
    setIsResumeOpen(true);

    const resumeText = `ANUSHYA ESWARI A.
${personalInfo.headline}
Email: ${personalInfo.email} | Location: ${personalInfo.location}
GitHub: ${personalInfo.github} | LinkedIn: ${personalInfo.linkedin}

==================================================
SUMMARY
==================================================
${personalInfo.shortIntro}

==================================================
EDUCATION
==================================================
- M.Sc. Computer Science (2025 - 2027)
  Valliammal College for Women | CGPA: 8.5 (Currently Pursuing)

- B.Sc. Computer Science (2022 - 2025)
  Anna Adarsh College for Women | CGPA: 8.0 (Completed)

==================================================
TECHNICAL SKILLS
==================================================
- Programming: Python, Java
- Web Development: Django, Node.js, React.js, HTML5, CSS3
- Databases: MySQL, PostgreSQL, MongoDB, SQLite
- AI & Generative AI: LLMs, Generative AI, RAG, AI Agents, Prompt Engineering
- AI Frameworks: LangChain, LangGraph
- Developer Tools: Git, GitHub, VS Code, MySQL Workbench, Postman

==================================================
FEATURED PROJECTS
==================================================
1. CareerConnect: Smart Employment Platform
   Technologies: Python, Django, HTML, CSS, SQLite/MySQL
   - Smart job portal connecting candidates and employers with role-based access.

2. Hostel Management System
   Technologies: Python, Django, MySQL
   - End-to-end hostel platform for student profiles, room allotments, leave workflow, visitor logging, and feedback.

==================================================
EXPERIENCE
==================================================
- Full Stack Python Intern | BICS Global (1 Month)
  Completed practical Full Stack Python internship covering web development concepts, practical assignments, and hands-on coding tests.
`;

    const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', personalInfo.resumeFileName.replace('.pdf', '.txt'));
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className={`min-h-screen flex flex-col justify-between transition-colors duration-300 ${darkMode ? 'bg-[#0B0F19] text-slate-100' : 'bg-[#F8FAFC] text-slate-900'}`}>
      
      <div>
        {/* Navigation Bar */}
        <Navbar
          activePage={activePage}
          setActivePage={navigateToPage}
          darkMode={darkMode}
          toggleDarkMode={toggleDarkMode}
          onOpenResume={() => setIsResumeOpen(true)}
        />

        {/* Page Breadcrumb / Navigator */}
        <PageHeader 
          activePage={activePage} 
          setActivePage={navigateToPage} 
        />

        {/* Dedicated Page View Rendering */}
        <main className="animate-in fade-in duration-300">
          {activePage === 'home' && (
            <Hero
              onNavigate={navigateToPage}
              onDownloadResume={handleDownloadResume}
            />
          )}

          {activePage === 'about' && (
            <div className="pt-2">
              <About />
            </div>
          )}

          {activePage === 'skills' && (
            <div className="pt-2">
              <Skills />
            </div>
          )}

          {activePage === 'projects' && (
            <div className="pt-2">
              <Projects />
            </div>
          )}

          {activePage === 'experience' && (
            <div className="pt-2">
              <Experience />
            </div>
          )}

          {activePage === 'education' && (
            <div className="pt-2">
              <Education />
            </div>
          )}

          {activePage === 'ai-section' && (
            <div className="pt-2">
              <AiGenAiSection />
            </div>
          )}

          {activePage === 'resume' && (
            <div className="pt-2">
              <ResumeSection
                onOpenResume={() => setIsResumeOpen(true)}
                onDownloadResume={handleDownloadResume}
              />
            </div>
          )}

          {activePage === 'contact' && (
            <div className="pt-2">
              <Contact />
            </div>
          )}
        </main>
      </div>

      {/* Footer */}
      <Footer onNavigate={navigateToPage} />

      {/* Interactive In-App Resume Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
        onDownload={handleDownloadResume}
      />

    </div>
  );
}
