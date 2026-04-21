import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Upload, 
  FileText, 
  X, 
  CheckCircle2, 
  AlertCircle, 
  Sparkles, 
  ChevronRight,
  IndianRupee,
  Info,
  ShieldCheck
} from 'lucide-react';
import { Button, Input } from './common';
import { FileDropZone, UploadProgress } from './upload';
import usePDFStore from '../store/pdfStore';

const CATEGORIES = [
  'Research Papers',
  'Study Notes',
  'Case Studies',
  'Project Reports',
  'Thesis & Dissertations',
  'Course Materials',
  'Academic Guides'
];

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [status, setStatus] = useState<'uploading' | 'processing' | 'success' | 'error'>('uploading');
  const [progress, setProgress] = useState(0);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    price: ''
  });

  const { uploadPDF, isLoading: isStoreLoading } = usePDFStore();

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    setUploading(true);
    setStatus('uploading');
    
    const formDataToUpload = new FormData();
    formDataToUpload.append('file', file);
    formDataToUpload.append('title', formData.title);
    formDataToUpload.append('description', formData.description);
    formDataToUpload.append('category', formData.category);
    formDataToUpload.append('price', formData.price);

    try {
      // Simulate progress for UI feel
      let currentProgress = 0;
      const interval = setInterval(() => {
        currentProgress += 5;
        if (currentProgress >= 90) clearInterval(interval);
        setProgress(currentProgress);
      }, 100);

      await uploadPDF(formDataToUpload);
      
      clearInterval(interval);
      setProgress(100);
      setStatus('success');
      setTimeout(() => {
        setUploading(false);
        setSuccess(true);
      }, 800);
    } catch (error) {
      console.error('Upload failed:', error);
      setStatus('error');
      setUploading(false);
    }
  };

  const isFormComplete = file && formData.title && formData.description && formData.category && formData.price;

  if (success) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] p-8 text-center space-y-10">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', damping: 15 }}
          className="w-32 h-32 rounded-[40px] bg-emerald-500/10 flex items-center justify-center text-emerald-400 border border-emerald-500/20 shadow-2xl shadow-emerald-500/10"
        >
          <CheckCircle2 className="w-16 h-16" />
        </motion.div>
        
        <div className="space-y-4">
          <h2 className="text-5xl font-serif italic text-white tracking-tight">Masterpiece Published!</h2>
          <p className="text-white/40 max-w-lg mx-auto text-lg font-light italic">
            Your document "{formData.title}" has been successfully encrypted, watermarked, and listed in the Ghosty marketplace.
          </p>
        </div>

        <div className="glass p-8 rounded-[40px] border border-white/10 w-full max-w-md space-y-6 bg-white/5 backdrop-blur-2xl">
          <div className="flex items-center gap-6 text-left">
            <div className="w-16 h-20 bg-white/5 rounded-2xl border border-white/10 flex items-center justify-center shadow-inner">
              <FileText className="w-8 h-8 text-orange-400" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xl text-white font-bold truncate">{formData.title}</div>
              <div className="text-white/40 text-sm uppercase tracking-[0.2em] font-bold mt-1">{formData.category}</div>
            </div>
            <div className="text-2xl text-orange-400 font-light tracking-tighter">₹{formData.price}</div>
          </div>
          
          <div className="flex items-center gap-3 p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/10">
            <ShieldCheck className="w-5 h-5 text-emerald-400/60" />
            <p className="text-xs text-emerald-400/60 font-medium">Ghosty Protection Active: Invisible watermarks applied.</p>
          </div>
        </div>

        <Button 
          onClick={() => {
            setSuccess(false);
            setFile(null);
            setFormData({ title: '', description: '', category: '', price: '' });
            setProgress(0);
          }}
          className="px-12 py-4 rounded-full text-lg shadow-2xl"
        >
          Publish Another Resource
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen w-full p-6 md:p-12 text-white bg-[#020202]">
      <div className="max-w-6xl w-full mx-auto space-y-16">
        <div className="space-y-4 text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-bold"
          >
            <Sparkles className="w-4 h-4" />
            <span>Monetize Your Academic Excellence</span>
          </motion.div>
          <h1 className="text-6xl md:text-7xl font-serif italic tracking-tighter">Sell Your Knowledge</h1>
          <p className="text-white/40 text-xl font-light italic max-w-2xl">
            Join thousands of top students and researchers sharing their best work while earning rewards.
          </p>
        </div>

        <form onSubmit={handleUpload} className="grid lg:grid-cols-[1fr,400px] gap-16">
          <div className="space-y-12">
            {/* File Drop Zone */}
            <div className="relative">
              {file ? (
                <div className="relative group aspect-video rounded-[40px] border border-white/10 bg-white/5 flex flex-col items-center justify-center p-12 text-center space-y-6 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-400/5 to-purple-500/5 opacity-50" />
                  <div className="w-24 h-32 bg-white/5 rounded-2xl border border-white/20 flex items-center justify-center shadow-2xl relative z-10">
                    <FileText className="w-12 h-12 text-orange-400" />
                  </div>
                  <div className="space-y-2 relative z-10">
                    <h3 className="text-2xl font-bold text-white truncate max-w-md">{file.name}</h3>
                    <p className="text-white/40 font-light italic">{(file.size / (1024 * 1024)).toFixed(2)} MB • PDF Document Ready</p>
                  </div>
                  <Button 
                    variant="ghost" 
                    type="button"
                    onClick={() => setFile(null)}
                    className="text-white/40 hover:text-white relative z-10"
                  >
                    Remove and choose another
                  </Button>

                  {uploading && (
                    <div className="absolute inset-0 bg-black/80 backdrop-blur-xl flex items-center justify-center p-12 z-20">
                      <UploadProgress progress={progress} status={status} />
                    </div>
                  )}
                </div>
              ) : (
                <FileDropZone onFileSelect={setFile} />
              )}
            </div>

            {/* Form Fields */}
            <div className="space-y-8">
              <div className="space-y-3">
                <label className="text-xs uppercase tracking-[0.2em] text-white/40 font-bold px-1">Resource Title</label>
                <Input 
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. Advanced Quantum Mechanics Study Guide 2024"
                  className="py-6 px-8 text-lg rounded-[24px]"
                />
              </div>

              <div className="space-y-3">
                <label className="text-xs uppercase tracking-[0.2em] text-white/40 font-bold px-1">Detailed Description</label>
                <textarea 
                  rows={6}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="What makes this resource special? Include key topics covered..."
                  className="w-full p-8 bg-white/5 border border-white/10 rounded-[24px] focus:outline-none focus:border-white/30 transition-all text-white placeholder:text-white/20 resize-none font-light leading-relaxed"
                />
              </div>
            </div>
          </div>

          {/* Sidebar Settings */}
          <aside className="space-y-8">
            <div className="glass p-10 rounded-[48px] border border-white/10 space-y-10 bg-white/5 backdrop-blur-3xl">
              <div className="space-y-8">
                <div className="space-y-3">
                  <label className="text-xs uppercase tracking-[0.2em] text-white/40 font-bold px-1">Academic Category</label>
                  <select 
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full p-6 bg-white/5 border border-white/10 rounded-[24px] focus:outline-none focus:border-white/30 transition-all text-white appearance-none cursor-pointer font-medium"
                  >
                    <option value="" disabled className="bg-neutral-900">Select Category</option>
                    {CATEGORIES.map(cat => (
                      <option key={cat} value={cat} className="bg-neutral-900">{cat}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-3">
                  <label className="text-xs uppercase tracking-[0.2em] text-white/40 font-bold px-1">Listing Price (INR)</label>
                  <div className="relative">
                    <div className="absolute left-6 top-1/2 -translate-y-1/2 text-white/40">
                      <IndianRupee className="w-5 h-5" />
                    </div>
                    <Input 
                      type="number"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      placeholder="0.00"
                      className="py-6 pl-16 pr-8 text-2xl font-light tracking-tighter rounded-[24px]"
                    />
                  </div>
                </div>
              </div>

              <div className="p-6 bg-orange-500/5 rounded-3xl border border-orange-500/10 space-y-3">
                <div className="flex items-center gap-2 text-orange-400">
                  <Sparkles className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-widest">Ghosty Integrity Check</span>
                </div>
                <p className="text-xs text-white/40 leading-relaxed font-light italic">
                  Our AI scans for plagiarism and quality. Once verified, we apply invisible watermarks to protect your intellectual property.
                </p>
              </div>

              <Button 
                type="submit"
                disabled={!isFormComplete || uploading}
                className="w-full py-6 rounded-[24px] text-xl shadow-2xl shadow-white/5 flex items-center justify-center gap-3 group"
              >
                {uploading ? 'Processing...' : 'Publish to Marketplace'}
                {!uploading && <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />}
              </Button>
            </div>

            <div className="glass p-8 rounded-[32px] border border-white/5 space-y-6 bg-white/2">
              <div className="flex items-center gap-3 text-white/60">
                <Info className="w-5 h-5" />
                <span className="text-xs font-bold uppercase tracking-widest">Seller Guidelines</span>
              </div>
              <ul className="space-y-4">
                {[
                  'Ensure you own the full copyright',
                  'High-resolution PDF formatting',
                  'Accurate academic classification',
                  'Fair and competitive pricing'
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-xs text-white/30 font-light italic">
                    <div className="w-1.5 h-1.5 rounded-full bg-orange-500/40 mt-1.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </form>
      </div>
    </div>
  );
}
