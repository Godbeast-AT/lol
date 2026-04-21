import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Upload, File, X, CheckCircle2, AlertCircle, Sparkles, FileText, ShieldCheck } from 'lucide-react';
import { Button, Input } from '../common';

export const FileDropZone = ({ onFileSelect }: { onFileSelect: (file: File) => void }) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type === 'application/pdf') {
      onFileSelect(file);
    }
  }, [onFileSelect]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onFileSelect(e.target.files[0]);
    }
  };

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      onClick={() => fileInputRef.current?.click()}
      className={`relative group cursor-pointer aspect-video rounded-[40px] border-2 border-dashed transition-all duration-500 flex flex-col items-center justify-center p-12 text-center space-y-6 ${
        isDragging 
        ? 'border-orange-400/60 bg-orange-400/5 scale-[1.02]' 
        : 'border-white/10 hover:border-white/30 hover:bg-white/5'
      }`}
    >
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        accept=".pdf" 
        className="hidden" 
      />
      <div className="absolute inset-0 bg-gradient-to-br from-orange-400/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-[40px]" />
      
      <div className="w-24 h-24 rounded-3xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:scale-110 transition-transform duration-500">
        <Upload className={`w-10 h-10 transition-colors ${isDragging ? 'text-orange-400' : 'text-white/40 group-hover:text-white/80'}`} />
      </div>

      <div className="space-y-2 relative z-10">
        <h3 className="text-2xl font-serif italic text-white/90 tracking-tight">Drop your academic masterpiece</h3>
        <p className="text-sm text-white/40 font-light italic leading-relaxed max-w-xs mx-auto">
          Support PDF files up to 100MB. Your work will be protected with Ghosty's advanced watermarking.
        </p>
      </div>

      <Button variant="secondary" className="px-10 py-4 rounded-full shadow-xl relative z-10">
        Browse Files
      </Button>
    </div>
  );
};

export const UploadProgress = ({ progress, status }: { progress: number, status: 'uploading' | 'processing' | 'success' | 'error' }) => (
  <div className="space-y-4 w-full max-w-md mx-auto">
    <div className="flex justify-between items-end">
      <div className="space-y-1">
        <span className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-semibold">
          {status === 'uploading' ? 'Uploading PDF...' : status === 'processing' ? 'Ghosty is scanning...' : status === 'success' ? 'Upload Complete' : 'Upload Failed'}
        </span>
        <h4 className="text-lg font-serif italic text-white/90">
          {status === 'processing' ? 'Analyzing academic integrity' : 'Securing your document'}
        </h4>
      </div>
      <span className="text-2xl font-light text-white/90 tracking-tighter">{progress}%</span>
    </div>
    
    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
      <motion.div 
        initial={{ width: 0 }}
        animate={{ width: `${progress}%` }}
        className={`h-full transition-all duration-500 ${
          status === 'error' ? 'bg-red-500/60 shadow-[0_0_12px_rgba(239,68,68,0.4)]' : 
          status === 'success' ? 'bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.4)]' : 
          'bg-gradient-to-r from-orange-400 to-purple-500 shadow-[0_0_12px_rgba(249,115,22,0.4)]'
        }`}
      />
    </div>

    <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/5 border border-white/10">
      {status === 'processing' ? (
        <Sparkles className="w-5 h-5 text-orange-400/60 animate-pulse" />
      ) : status === 'success' ? (
        <CheckCircle2 className="w-5 h-5 text-emerald-400/60" />
      ) : (
        <ShieldCheck className="w-5 h-5 text-white/40" />
      )}
      <p className="text-xs text-white/60 font-light italic">
        {status === 'processing' ? 'Applying invisible watermarks and integrity checks...' : 'Your document is now encrypted and ready for the marketplace.'}
      </p>
    </div>
  </div>
);
