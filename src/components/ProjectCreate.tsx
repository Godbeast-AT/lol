import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  FolderPlus, 
  Sparkles, 
  ChevronRight, 
  ArrowLeft, 
  Search, 
  FileText, 
  BookOpen, 
  Briefcase, 
  PenTool, 
  BarChart, 
  CheckCircle2, 
  Download, 
  Share2,
  Loader2,
  University,
  User,
  Type,
  Quote
} from 'lucide-react';
import { Button, Input } from './common';

type Step = 'START' | 'IDENTITY' | 'PARAMETERS' | 'DIRECTIVES' | 'PROCESSING' | 'REVIEW' | 'EXPORT';

const DOCUMENT_TYPES = [
  { id: 'research', title: 'Research Paper', desc: 'Deep academic synthesis', icon: FileText },
  { id: 'case', title: 'Case Study', desc: 'Real-world analysis', icon: Search },
  { id: 'internship', title: 'Internship Report', desc: 'Professional summary', icon: Briefcase },
  { id: 'literature', title: 'Literature Review', desc: 'Source evaluation', icon: BookOpen },
  { id: 'essay', title: 'Argumentative Essay', desc: 'Structured debate', icon: PenTool },
  { id: 'marketing', title: 'Marketing Plan', desc: 'Strategic breakdown', icon: BarChart },
];

const TONES = [
  { id: 'academic', title: 'Strictly Academic', desc: 'Formal, objective, sophisticated vocabulary', icon: University },
  { id: 'professional', title: 'Professional / Corporate', desc: 'Direct, structured, business-oriented', icon: Briefcase },
  { id: 'engaging', title: 'Engaging / Creative', desc: 'Accessible, active voice, conversational', icon: Sparkles },
];

const CITATIONS = ['APA', 'MLA', 'Chicago', 'Harvard', 'IEEE'];

export default function ProjectCreate() {
  const [step, setStep] = useState<Step>('START');
  const [formData, setFormData] = useState({
    studentName: 'Ada Lovelace',
    university: '',
    subject: '',
    title: 'The First Algorithm: A Study on the Analytical Engine',
    docType: 'research',
    wordLimit: 3000,
    tone: 'academic',
    citation: 'APA',
    context: ''
  });

  const [loadingProgress, setLoadingProgress] = useState(0);

  useEffect(() => {
    if (step === 'PROCESSING') {
      const interval = setInterval(() => {
        setLoadingProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => setStep('REVIEW'), 500);
            return 100;
          }
          return prev + Math.random() * 15;
        });
      }, 600);
      return () => clearInterval(interval);
    }
  }, [step]);

  const renderStepIndicator = () => {
    const steps = ['IDENTITY', 'PARAMETERS', 'DIRECTIVES', 'PROCESSING', 'REVIEW', 'EXPORT'];
    const currentIndex = steps.indexOf(step);
    if (currentIndex === -1) return null;

    return (
      <div className="flex items-center justify-center gap-8 mb-12">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
              i <= currentIndex ? 'bg-cyan-500 text-black shadow-[0_0_15px_rgba(6,182,212,0.5)]' : 'bg-white/5 text-white/40 border border-white/10'
            }`}>
              {i + 1}
            </div>
            <span className={`text-[10px] uppercase tracking-widest font-bold hidden md:block ${
              i <= currentIndex ? 'text-white' : 'text-white/20'
            }`}>
              {s}
            </span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="flex flex-col items-center min-h-full w-full p-12 text-white">
      <div className="max-w-4xl w-full mx-auto">
        {renderStepIndicator()}

        <AnimatePresence mode="wait">
          {step === 'START' && (
            <motion.div 
              key="start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="glass-card p-12 rounded-[40px] space-y-8 text-center"
            >
              <div className="w-20 h-20 bg-orange-500/20 rounded-3xl flex items-center justify-center mx-auto border border-orange-500/30">
                <FolderPlus className="w-10 h-10 text-orange-400" />
              </div>
              <div className="space-y-2">
                <h1 className="text-4xl font-serif italic tracking-tight">Create New Project</h1>
                <p className="text-white/40 font-light italic">Manifest your vision into reality.</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-8">
                <Button 
                  variant="secondary"
                  onClick={() => setStep('IDENTITY')}
                  className="h-auto p-8 rounded-3xl border border-white/10 hover:bg-white/10 transition-all group text-left flex flex-col items-start gap-4"
                >
                  <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">AI Assisted</h3>
                    <p className="text-sm text-white/30">Co-create with Ghosty's guidance.</p>
                  </div>
                </Button>
                
                <Button 
                  variant="secondary"
                  className="h-auto p-8 rounded-3xl border border-white/10 hover:bg-white/10 transition-all group text-left flex flex-col items-start gap-4"
                >
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                    <Plus className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">Blank Project</h3>
                    <p className="text-sm text-white/30">Start from scratch with total freedom.</p>
                  </div>
                </Button>
              </div>
            </motion.div>
          )}

          {step === 'IDENTITY' && (
            <motion.div 
              key="identity"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="glass-card p-12 rounded-[40px] space-y-12"
            >
              <div className="space-y-2">
                <h2 className="text-4xl font-bold tracking-tight">Let's build your mission.</h2>
                <p className="text-white/40">First, tell us the core identity of this project.</p>
              </div>

              <div className="space-y-8">
                <div className="space-y-3">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold">Student Protocol (Full Name)</label>
                  <Input 
                    icon={User}
                    value={formData.studentName}
                    onChange={e => setFormData({...formData, studentName: e.target.value})}
                    placeholder="Ada Lovelace"
                  />
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold">College / University</label>
                  <Input 
                    icon={University}
                    value={formData.university}
                    onChange={e => setFormData({...formData, university: e.target.value})}
                    placeholder="Search for your university..."
                  />
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold">Subject Matter</label>
                  <Input 
                    icon={BookOpen}
                    value={formData.subject}
                    onChange={e => setFormData({...formData, subject: e.target.value})}
                    placeholder="e.g. Computer Science, European History..."
                  />
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold">Project Designation (Title)</label>
                  <Input 
                    icon={Type}
                    value={formData.title}
                    onChange={e => setFormData({...formData, title: e.target.value})}
                    placeholder="The First Algorithm: A Study on the Analytical Engine"
                    className="text-cyan-400 font-medium"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-8">
                <Button 
                  onClick={() => setStep('PARAMETERS')}
                  className="px-10 py-4 rounded-2xl font-bold transition-all shadow-xl shadow-cyan-500/20 flex items-center gap-2 group"
                >
                  Continue
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </motion.div>
          )}

          {step === 'PARAMETERS' && (
            <motion.div 
              key="parameters"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="glass-card p-12 rounded-[40px] space-y-12"
            >
              <div className="space-y-2">
                <h2 className="text-4xl font-bold tracking-tight">Select Mission Parameters</h2>
                <p className="text-white/40">Define the format and operational timeline.</p>
              </div>

              <div className="space-y-8">
                <div className="space-y-4">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold">Document Output Architecture</label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {DOCUMENT_TYPES.map(type => (
                      <button
                        key={type.id}
                        onClick={() => setFormData({...formData, docType: type.id})}
                        className={`p-6 rounded-2xl border text-left space-y-3 transition-all ${
                          formData.docType === type.id 
                          ? 'bg-cyan-500/10 border-cyan-500 text-cyan-400' 
                          : 'bg-white/5 border-white/10 text-white/40 hover:border-white/20'
                        }`}
                      >
                        <type.icon className="w-6 h-6" />
                        <div>
                          <div className="font-bold text-sm">{type.title}</div>
                          <div className="text-[10px] opacity-60">{type.desc}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold">Manual Word Limit (Mission Depth)</label>
                  <div className="p-8 bg-white/5 border border-white/10 rounded-3xl space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-4xl font-mono tracking-tighter">{formData.wordLimit}</span>
                      <div className="flex flex-col gap-1">
                        <button onClick={() => setFormData({...formData, wordLimit: formData.wordLimit + 500})} className="p-1 hover:bg-white/10 rounded-md"><Plus className="w-4 h-4" /></button>
                        <button onClick={() => setFormData({...formData, wordLimit: Math.max(500, formData.wordLimit - 500)})} className="p-1 hover:bg-white/10 rounded-md"><ArrowLeft className="w-4 h-4 rotate-90" /></button>
                      </div>
                    </div>
                    <p className="text-[10px] text-white/40 leading-relaxed">
                      Specify the desired word count. Ghosty Core will prioritize academic depth and research integrity over speed. Recommended: 3000 - 8000 words.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-8">
                <Button 
                  variant="ghost"
                  onClick={() => setStep('IDENTITY')}
                  className="flex items-center gap-2 text-white/40 hover:text-white transition-colors font-bold"
                >
                  <ArrowLeft className="w-5 h-5" />
                  Back
                </Button>
                <Button 
                  onClick={() => setStep('DIRECTIVES')}
                  className="px-10 py-4 rounded-2xl font-bold transition-all shadow-xl shadow-cyan-500/20 flex items-center gap-2 group"
                >
                  Configure AI Tuning
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </motion.div>
          )}

          {step === 'DIRECTIVES' && (
            <motion.div 
              key="directives"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="glass-card p-12 rounded-[40px] space-y-12"
            >
              <div className="space-y-2">
                <h2 className="text-4xl font-bold tracking-tight">Ghosty Agent Directives</h2>
                <p className="text-white/40">Instruct the AI core on your preferred tone and provide raw contextual data.</p>
              </div>

              <div className="space-y-8">
                <div className="space-y-4">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold">Linguistic Tone (Engine Force-Tuning)</label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {TONES.map(tone => (
                      <button
                        key={tone.id}
                        onClick={() => setFormData({...formData, tone: tone.id})}
                        className={`p-6 rounded-2xl border text-left space-y-3 transition-all ${
                          formData.tone === tone.id 
                          ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400' 
                          : 'bg-white/5 border-white/10 text-white/40 hover:border-white/20'
                        }`}
                      >
                        <tone.icon className="w-6 h-6" />
                        <div>
                          <div className="font-bold text-sm">{tone.title}</div>
                          <div className="text-[10px] opacity-60">{tone.desc}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <label className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold">Citation Style</label>
                    <div className="px-3 py-1 bg-orange-500/10 text-orange-400 rounded-full text-[8px] font-bold uppercase tracking-widest border border-orange-500/20">
                      Locked — Never Humanized
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {CITATIONS.map(style => (
                      <button
                        key={style}
                        onClick={() => setFormData({...formData, citation: style})}
                        className={`px-6 py-2 rounded-xl border font-bold text-xs transition-all ${
                          formData.citation === style 
                          ? 'bg-orange-500 border-orange-500 text-white' 
                          : 'bg-white/5 border-white/10 text-white/40 hover:border-white/60'
                        }`}
                      >
                        {style}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold">Raw Context / Base Prompt</label>
                  <textarea 
                    rows={6}
                    value={formData.context}
                    onChange={e => setFormData({...formData, context: e.target.value})}
                    className="w-full p-6 bg-white/5 border border-white/10 rounded-3xl focus:outline-none focus:border-cyan-500/50 transition-all text-sm placeholder:text-white/10 resize-none"
                    placeholder="Paste your syllabus instructions, grading rubrics, or specific points you mandate Ghosty weaves into the project..."
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-8">
                <Button 
                  variant="ghost"
                  onClick={() => setStep('PARAMETERS')}
                  className="flex items-center gap-2 text-white/40 hover:text-white transition-colors font-bold"
                >
                  <ArrowLeft className="w-5 h-5" />
                  Back
                </Button>
                <Button 
                  onClick={() => setStep('PROCESSING')}
                  className="px-10 py-4 rounded-2xl font-bold transition-all shadow-xl shadow-cyan-500/20 flex items-center gap-2 group"
                >
                  Initiate Generation
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </motion.div>
          )}

          {step === 'PROCESSING' && (
            <motion.div 
              key="processing"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="glass-card p-24 rounded-[40px] flex flex-col items-center justify-center text-center space-y-12"
            >
              <div className="relative">
                <div className="w-32 h-32 rounded-full border-4 border-white/5 flex items-center justify-center">
                  <Loader2 className="w-12 h-12 text-cyan-400 animate-spin" />
                </div>
                <svg className="absolute inset-0 w-32 h-32 -rotate-90">
                  <circle 
                    cx="64" cy="64" r="60" 
                    fill="none" stroke="currentColor" strokeWidth="4" 
                    className="text-cyan-500/20" 
                  />
                  <circle 
                    cx="64" cy="64" r="60" 
                    fill="none" stroke="currentColor" strokeWidth="4" 
                    strokeDasharray={377}
                    strokeDashoffset={377 - (377 * loadingProgress) / 100}
                    className="text-cyan-500 transition-all duration-300" 
                  />
                </svg>
              </div>

              <div className="space-y-4">
                <h2 className="text-3xl font-serif italic">Ghosty is processing...</h2>
                <p className="text-white/40 max-w-md mx-auto">
                  Synthesizing academic sources, structuring arguments, and applying {formData.citation} formatting.
                </p>
              </div>

              <div className="w-full max-w-xs h-1 bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-cyan-500"
                  animate={{ width: `${loadingProgress}%` }}
                />
              </div>
            </motion.div>
          )}

          {step === 'REVIEW' && (
            <motion.div 
              key="review"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="glass-card p-12 rounded-[40px] space-y-12"
            >
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <h2 className="text-4xl font-bold tracking-tight">Review Your Mission</h2>
                  <p className="text-white/40">Examine the generated content before final export.</p>
                </div>
                <div className="flex gap-4">
                  <button className="p-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 text-white/60 hover:text-white transition-all">
                    <PenTool className="w-5 h-5" />
                  </button>
                  <button className="p-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 text-white/60 hover:text-white transition-all">
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="glass p-12 rounded-3xl border border-white/5 space-y-8 max-h-[500px] overflow-y-auto custom-scrollbar">
                <div className="space-y-4 text-center border-b border-white/5 pb-8">
                  <h1 className="text-3xl font-bold">{formData.title}</h1>
                  <div className="text-sm text-white/40 font-mono">
                    By {formData.studentName} • {formData.university}
                  </div>
                </div>

                <div className="space-y-6 text-white/70 leading-relaxed">
                  <h3 className="text-xl font-bold text-white">Abstract</h3>
                  <p>
                    This research paper explores the conceptual foundations of the first algorithm designed for the Analytical Engine by Ada Lovelace. 
                    Through a deep academic synthesis of historical records and mathematical frameworks, we examine how Lovelace's insights 
                    transcended mere calculation to envision the potential for universal computation.
                  </p>
                  
                  <h3 className="text-xl font-bold text-white">1. Introduction</h3>
                  <p>
                    The mid-19th century witnessed a paradigm shift in mathematical thought with the collaboration between Charles Babbage and Ada Lovelace. 
                    While Babbage focused on the mechanical engineering of the Difference Engine, Lovelace recognized the symbolic potential of the 
                    Analytical Engine as a programmable entity.
                  </p>

                  <div className="p-6 bg-cyan-500/5 border-l-4 border-cyan-500 rounded-r-2xl italic text-sm">
                    "The Analytical Engine weaves algebraic patterns just as the Jacquard loom weaves flowers and leaves." — Ada Lovelace (1843)
                  </div>

                  <p>
                    Lovelace's "Notes" on the engine contained what is widely considered the first computer program: an algorithm to compute Bernoulli numbers. 
                    This contribution was not merely a technical feat but a philosophical realization that machines could manipulate symbols according to rules.
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-8">
                <Button 
                  variant="ghost"
                  onClick={() => setStep('DIRECTIVES')}
                  className="flex items-center gap-2 text-white/40 hover:text-white transition-colors font-bold"
                >
                  <ArrowLeft className="w-5 h-5" />
                  Back to Tuning
                </Button>
                <Button 
                  onClick={() => setStep('EXPORT')}
                  className="px-10 py-4 rounded-2xl font-bold transition-all shadow-xl shadow-cyan-500/20 flex items-center gap-2 group"
                >
                  Proceed to Export
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </motion.div>
          )}

          {step === 'EXPORT' && (
            <motion.div 
              key="export"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-card p-12 rounded-[40px] text-center space-y-12"
            >
              <div className="w-24 h-24 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 border border-emerald-500/30 mx-auto">
                <CheckCircle2 className="w-12 h-12" />
              </div>

              <div className="space-y-2">
                <h2 className="text-4xl font-serif italic">Mission Accomplished.</h2>
                <p className="text-white/40">Your project is ready for deployment.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button className="glass p-8 rounded-3xl border border-white/10 hover:bg-white/10 transition-all group space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-blue-500/20 flex items-center justify-center text-blue-400 mx-auto group-hover:scale-110 transition-transform">
                    <Download className="w-6 h-6" />
                  </div>
                  <div className="text-sm font-bold">Download PDF</div>
                </button>
                <button className="glass p-8 rounded-3xl border border-white/10 hover:bg-white/10 transition-all group space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-orange-500/20 flex items-center justify-center text-orange-400 mx-auto group-hover:scale-110 transition-transform">
                    <FileText className="w-6 h-6" />
                  </div>
                  <div className="text-sm font-bold">Export to Word</div>
                </button>
                <button className="glass p-8 rounded-3xl border border-white/10 hover:bg-white/10 transition-all group space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-purple-500/20 flex items-center justify-center text-purple-400 mx-auto group-hover:scale-110 transition-transform">
                    <Share2 className="w-6 h-6" />
                  </div>
                  <div className="text-sm font-bold">Share Link</div>
                </button>
              </div>

              <div className="pt-8">
                <button 
                  onClick={() => setStep('START')}
                  className="px-8 py-3 bg-white/5 hover:bg-white/10 text-white/40 hover:text-white rounded-xl text-xs font-bold transition-all uppercase tracking-widest"
                >
                  Start New Mission
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
