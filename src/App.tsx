import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Settings, 
  Library, 
  Send, 
  MoreHorizontal, 
  Sparkles,
  Activity,
  ChevronRight,
  User,
  Image as ImageIcon,
  Mic,
  Plus,
  Folder,
  RefreshCw,
  Type,
  Ghost,
  MessageSquare,
  Languages,
  AlignLeft,
  Quote,
  Trash2,
} from 'lucide-react';
import { generateResponse, Message } from './services/ai';

import Home from './components/Home';
import ProjectCreate from './components/ProjectCreate';
import Marketplace from './components/Marketplace';
import PDFDetail from './components/PDFDetail';
import PaymentModal from './components/PaymentModal';
import UploadPage from './components/UploadPage';
import Dashboard from './components/Dashboard';
import { PDF } from './types';

import useAuthStore from './store/authStore';
import { Button, Modal, LoadingSpinner } from './components/common';
import { LoginForm, RegisterForm } from './components/auth';

export default function App() {
  const [activeTab, setActiveTab] = useState('Home');
  const [showHeader, setShowHeader] = useState(true);
  const [selectedPDF, setSelectedPDF] = useState<PDF | null>(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  const { user, logout, isLoading: isAuthLoading, checkAuth } = useAuthStore();

  useEffect(() => {
    checkAuth();
  }, []);

  useEffect(() => {
    if (user) {
      setShowAuthModal(false);
    }
  }, [user]);

  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: "Hi! I'm Professor Mentor. I'm genuinely glad you're here. I've been teaching 15+ years, and I know every student has the potential to do excellent work. Whether you're feeling excited, overwhelmed, uncertain, or anything in between—that's normal, and I'm here to help. So let's start: What project are you working on? And how are you feeling about it right now?", agent: 'Professor Mentor' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [notes, setNotes] = useState<string[]>(['Initial concept: Floating city reclaimed by nature.', 'Vibe: Dreamy, pastel, ethereal.']);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Auto-hide header after initial load
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowHeader(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await generateResponse([...messages, userMsg], notes);
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: response || "I'm processing your project details...", 
        agent: 'Professor Mentor'
      }]);
    } catch (error) {
      console.error('Mentor error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-screen bg-ethereal flex flex-col relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-orange-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 blur-[120px] rounded-full" />
      </div>

      {/* Hover Triggers - Invisible areas to trigger UI */}
      <div 
        className="fixed top-0 left-0 right-0 h-6 z-50" 
        onMouseEnter={() => setShowHeader(true)}
      />

      {/* Top Navigation */}
      <AnimatePresence>
        {showHeader && (
          <motion.header 
            layout
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            onMouseLeave={() => setShowHeader(false)}
            className="glass rounded-3xl px-8 py-4 flex items-center justify-between z-50 fixed top-6 left-6 right-6 will-change-transform"
          >
            <motion.div 
              layout 
              className="flex items-center gap-3 cursor-pointer group"
              onClick={() => {
                setActiveTab('Home');
                setSelectedPDF(null);
              }}
            >
              <Ghost className="w-8 h-8 text-white group-hover:text-orange-400 transition-colors" />
              <span className="text-2xl font-medium tracking-tight group-hover:text-white/80 transition-colors">Ghosty</span>
            </motion.div>
            
            <motion.nav layout className="flex items-center gap-2">
              {['Professor', 'Project Create', 'Marketplace'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => {
                    setActiveTab(tab);
                    setSelectedPDF(null);
                  }}
                  className={`px-6 py-2 rounded-xl transition-all ${
                    activeTab === tab 
                    ? 'bg-white/10 text-white' 
                    : 'text-white/50 hover:text-white/80'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </motion.nav>

            <motion.div layout className="flex items-center gap-4">
              {user ? (
                <button 
                  onClick={() => {
                    setActiveTab('Dashboard');
                    setSelectedPDF(null);
                  }}
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 to-purple-500 flex items-center justify-center">
                    <User className="w-5 h-5 text-white" />
                  </div>
                </button>
              ) : (
                <Button 
                  variant="secondary" 
                  onClick={() => {
                    setAuthMode('login');
                    setShowAuthModal(true);
                  }}
                  className="px-8 py-2.5 rounded-xl shadow-lg"
                >
                  Sign In
                </Button>
              )}
            </motion.div>
          </motion.header>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <motion.main 
        layout 
        className={`flex-1 flex transition-all duration-500 ${['Home', 'Project Create', 'Upload', 'Dashboard', 'Marketplace'].includes(activeTab) ? 'flex-col overflow-y-auto custom-scrollbar' : 'items-center justify-center overflow-hidden'}`}
      >
        {activeTab === 'Home' ? (
          <Home 
            onStart={() => setActiveTab('Professor')} 
            onNavigateToMarketplace={() => {
              setActiveTab('Marketplace');
              setSelectedPDF(null);
            }}
            onNavigateToUpload={() => {
              setActiveTab('Upload');
              setSelectedPDF(null);
            }}
          />
        ) : activeTab === 'Project Create' ? (
          <ProjectCreate />
        ) : activeTab === 'Marketplace' ? (
          selectedPDF ? (
            <PDFDetail 
              pdf={selectedPDF} 
              onBack={() => setSelectedPDF(null)} 
              onBuy={() => setShowPaymentModal(true)}
            />
          ) : (
            <Marketplace 
              onSelectPDF={(pdf) => setSelectedPDF(pdf)} 
              onNavigateToUpload={() => setActiveTab('Upload')}
            />
          )
        ) : activeTab === 'Upload' ? (
          <UploadPage />
        ) : activeTab === 'Dashboard' ? (
          <Dashboard />
        ) : (
          <div 
            className="w-full h-full flex items-center justify-center p-8 relative overflow-hidden"
          >
            <motion.section 
              layout
              transition={{ 
                layout: { type: 'spring', damping: 30, stiffness: 200 },
                opacity: { duration: 0.2 }
              }}
              className="w-full max-w-[700px] h-[520px] glass rounded-[32px] flex flex-col overflow-hidden relative z-20 shadow-2xl"
            >
              <div className="flex-1 overflow-y-auto p-8 space-y-8">
                {/* Creative Studio Header */}
                  <div className="mb-12 flex justify-between items-start">
                    <div className="space-y-1">
                      <h2 className="text-4xl font-serif italic text-white/90 tracking-tight">AI Professor</h2>
                      <p className="text-sm text-white/40 font-light tracking-wide italic">Mentorship beyond boundaries.</p>
                    </div>
                    <button className="w-10 h-10 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 text-white/40 hover:bg-white/10 transition-colors">
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                  </div>

                {messages.map((msg, i) => (
                  <motion.div
                    key={i}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${msg.role === 'assistant' ? 'justify-start' : 'justify-end'}`}
                  >
                    <div className={`max-w-[70%] relative group`}>
                      {msg.agent && (
                        <span className={`absolute -top-6 ${msg.role === 'assistant' ? 'left-0' : 'right-0'} text-[10px] uppercase tracking-widest text-white/30`}>
                          {msg.agent}
                        </span>
                      )}
                      <div className={`
                        p-4 rounded-[20px] text-base leading-relaxed
                        ${msg.role === 'assistant' 
                          ? 'bg-white/5 text-white/90 border border-white/10 rounded-tl-none' 
                          : 'bg-white/10 text-white rounded-tr-none'}
                      `}>
                        {msg.content}
                        {msg.role === 'assistant' && (
                          <Sparkles className="inline-block ml-2 w-4 h-4 text-orange-400/60" />
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-white/5 p-4 rounded-[20px] rounded-tl-none border border-white/10 animate-pulse">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-white/20 rounded-full animate-bounce" />
                        <div className="w-2 h-2 bg-white/20 rounded-full animate-bounce [animation-delay:0.2s]" />
                        <div className="w-2 h-2 bg-white/20 rounded-full animate-bounce [animation-delay:0.4s]" />
                      </div>
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              <div className="p-8 pt-0">
                <div className="relative flex items-center gap-2">
                  <div className="flex items-center gap-1.5">
                    <button className="w-10 h-10 bg-white/5 hover:bg-white/10 rounded-full flex items-center justify-center transition-all border border-white/5 text-white/40 hover:text-white/80">
                      <Plus className="w-4 h-4" />
                    </button>
                    <button className="w-10 h-10 bg-white/5 hover:bg-white/10 rounded-full flex items-center justify-center transition-all border border-white/5 text-white/40 hover:text-white/80">
                      <Mic className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="relative flex-1">
                    <input
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                      placeholder="Ask the Professor anything..."
                      className="w-full glass-input py-4 pr-14 text-base placeholder:text-white/20"
                    />
                    <button 
                      onClick={handleSend}
                      disabled={isLoading}
                      className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all group disabled:opacity-50"
                    >
                      <Send className="w-4 h-4 text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.section>
          </div>
        )}
      </motion.main>

      <AnimatePresence>
        {showAuthModal && (
          <Modal 
            isOpen={showAuthModal} 
            onClose={() => setShowAuthModal(false)}
          >
            {authMode === 'login' ? (
              <LoginForm onToggle={() => setAuthMode('register')} />
            ) : (
              <RegisterForm onToggle={() => setAuthMode('login')} />
            )}
          </Modal>
        )}
        {showPaymentModal && selectedPDF && (
          <PaymentModal 
            pdf={selectedPDF} 
            onClose={() => setShowPaymentModal(false)} 
            onSuccess={() => {
              setShowPaymentModal(false);
              // Handle download or success state
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
