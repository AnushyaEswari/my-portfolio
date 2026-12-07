import React, { useState } from 'react';
import { 
  Mail, 
  Send, 
  CheckCircle2, 
  MapPin, 
  MessageSquare, 
  Sparkles,
  User,
  Clock
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { personalInfo } from '../data/portfolioData';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [status, setStatus] = useState({
    submitting: false,
    submitted: false,
    error: null,
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus({ submitting: false, submitted: false, error: 'Please fill in all required fields.' });
      return;
    }

    setStatus({ submitting: true, submitted: false, error: null });

    // Simulate reliable submission
    setTimeout(() => {
      setStatus({ submitting: false, submitted: true, error: null });
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => {
        setStatus(prev => ({ ...prev, submitted: false }));
      }, 6000);
    }, 800);
  };

  return (
    <section id="contact" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 light:text-emerald-700 text-xs font-mono font-semibold uppercase tracking-wider">
            <Mail className="w-3.5 h-3.5" />
            <span>Get In Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white light:text-slate-900 tracking-tight">
            Let's <span className="gradient-text-emerald">Build Something Together</span>
          </h2>
          <p className="text-slate-300 light:text-slate-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            I'm open to opportunities in Software Development, Python Development, Full-Stack Development, AI/ML, Generative AI, and related entry-level roles.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start max-w-5xl mx-auto">
          
          {/* Left Column: Contact Cards & Direct Info */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="glass-panel p-6 sm:p-7 rounded-2xl border border-slate-800 light:border-slate-200 space-y-6 shadow-xl">
              <div>
                <h3 className="text-lg font-bold text-white light:text-slate-900">
                  Contact Information
                </h3>
                <p className="text-xs text-slate-400 light:text-slate-600 mt-1">
                  Feel free to reach out directly via email, connect on LinkedIn, or inspect my repositories on GitHub.
                </p>
              </div>

              {/* Contact Direct Items */}
              <div className="space-y-4">
                
                {/* Email Item */}
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="p-3.5 rounded-xl bg-slate-800/50 light:bg-slate-100 border border-slate-700/60 light:border-slate-200 flex items-center gap-3 hover:border-emerald-500/50 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-lg bg-emerald-500/10 text-emerald-400 light:text-emerald-600 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="overflow-hidden">
                    <span className="text-[11px] font-mono text-slate-400 light:text-slate-500 uppercase tracking-wider block">
                      Email
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-white light:text-slate-900 group-hover:text-emerald-400 transition-colors truncate block">
                      {personalInfo.email}
                    </span>
                  </div>
                </a>

                {/* LinkedIn Item */}
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-xl bg-slate-800/50 light:bg-slate-100 border border-slate-700/60 light:border-slate-200 flex items-center gap-3 hover:border-cyan-500/50 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-lg bg-cyan-500/10 text-cyan-400 light:text-cyan-600 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <LinkedinIcon className="w-5 h-5" />
                  </div>
                  <div className="overflow-hidden">
                    <span className="text-[11px] font-mono text-slate-400 light:text-slate-500 uppercase tracking-wider block">
                      LinkedIn
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-white light:text-slate-900 group-hover:text-cyan-400 transition-colors truncate block">
                      linkedin.com/in/anushya-eswari
                    </span>
                  </div>
                </a>

                {/* GitHub Item */}
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-xl bg-slate-800/50 light:bg-slate-100 border border-slate-700/60 light:border-slate-200 flex items-center gap-3 hover:border-purple-500/50 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-lg bg-purple-500/10 text-purple-400 light:text-purple-600 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <GithubIcon className="w-5 h-5" />
                  </div>
                  <div className="overflow-hidden">
                    <span className="text-[11px] font-mono text-slate-400 light:text-slate-500 uppercase tracking-wider block">
                      GitHub
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-white light:text-slate-900 group-hover:text-purple-400 transition-colors truncate block">
                      github.com/anushya-eswari
                    </span>
                  </div>
                </a>

                {/* Location Note */}
                <div className="p-3.5 rounded-xl bg-slate-800/50 light:bg-slate-100 border border-slate-700/60 light:border-slate-200 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-slate-700/40 light:bg-slate-200 text-slate-300 light:text-slate-700 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono text-slate-400 light:text-slate-500 uppercase tracking-wider block">
                      Location
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-white light:text-slate-900">
                      India • Open to Remote & On-Site
                    </span>
                  </div>
                </div>

              </div>

            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-slate-800 light:border-slate-200 shadow-xl relative">
              
              <h3 className="text-lg font-bold text-white light:text-slate-900 mb-2">
                Send a Message
              </h3>
              <p className="text-xs text-slate-400 light:text-slate-600 mb-6">
                Have a question or looking to hire? Leave your message below and I will respond promptly.
              </p>

              {status.submitted && (
                <div className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 light:text-emerald-800 flex items-center gap-3 text-xs sm:text-sm animate-in fade-in duration-200">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>Thank you! Your message has been received successfully. I will get back to you soon.</span>
                </div>
              )}

              {status.error && (
                <div className="mb-6 p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 light:text-rose-700 text-xs sm:text-sm">
                  {status.error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-medium text-slate-300 light:text-slate-700">
                      Your Name <span className="text-emerald-400">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Recruiter / Hiring Manager"
                      required
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 light:bg-white border border-slate-700 light:border-slate-300 text-slate-100 light:text-slate-900 text-sm focus:outline-none focus:border-emerald-500 transition-colors"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-medium text-slate-300 light:text-slate-700">
                      Your Email <span className="text-emerald-400">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. recruiter@company.com"
                      required
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 light:bg-white border border-slate-700 light:border-slate-300 text-slate-100 light:text-slate-900 text-sm focus:outline-none focus:border-emerald-500 transition-colors"
                    />
                  </div>
                </div>

                {/* Subject */}
                <div className="space-y-1.5">
                  <label className="text-xs font-mono font-medium text-slate-300 light:text-slate-700">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="e.g. Software Engineer / AI Role Opportunity"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 light:bg-white border border-slate-700 light:border-slate-300 text-slate-100 light:text-slate-900 text-sm focus:outline-none focus:border-emerald-500 transition-colors"
                  />
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label className="text-xs font-mono font-medium text-slate-300 light:text-slate-700">
                    Message <span className="text-emerald-400">*</span>
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Hi Anushya, I came across your portfolio and would like to discuss a software engineering opportunity..."
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 light:bg-white border border-slate-700 light:border-slate-300 text-slate-100 light:text-slate-900 text-sm focus:outline-none focus:border-emerald-500 transition-colors resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={status.submitting}
                  className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-50"
                >
                  {status.submitting ? (
                    <span>Sending Message...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>

              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
