import React from 'react';
import { motion } from 'motion/react';

export const LoadingSpinner = () => (
  <div className="flex items-center justify-center p-4">
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      className="w-8 h-8 border-2 border-white/10 border-t-white/60 rounded-full"
    />
  </div>
);

export const Button = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  className = '', 
  disabled = false,
  type = 'button'
}: { 
  children: React.ReactNode, 
  onClick?: () => void, 
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger',
  className?: string,
  disabled?: boolean,
  type?: 'button' | 'submit' | 'reset'
}) => {
  const baseStyles = "px-6 py-2.5 rounded-xl transition-all font-medium flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed";
  const variants = {
    primary: "bg-white/10 text-white hover:bg-white/20 border border-white/10",
    secondary: "bg-gradient-to-br from-orange-400 to-purple-500 text-white hover:opacity-90",
    ghost: "text-white/50 hover:text-white hover:bg-white/5",
    danger: "bg-red-500/20 text-red-400 hover:bg-red-500/30 border border-red-500/20"
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </motion.button>
  );
};

export const Input = ({ 
  label, 
  error, 
  icon: Icon,
  ...props 
}: React.InputHTMLAttributes<HTMLInputElement> & { label?: string, error?: string, icon?: React.ElementType }) => (
  <div className="space-y-1.5 w-full">
    {label && <label className="text-xs font-medium text-white/40 uppercase tracking-widest ml-1">{label}</label>}
    <div className="relative flex items-center">
      {Icon && (
        <div className="absolute left-4 text-white/20">
          <Icon className="w-5 h-5" />
        </div>
      )}
      <input
        {...props}
        className={`w-full glass-input py-3 px-4 text-white placeholder:text-white/20 focus:outline-none transition-all ${Icon ? 'pl-12' : ''} ${error ? 'border-red-500/50' : 'border-white/10 focus:border-white/30'} ${props.className}`}
      />
    </div>
    {error && <p className="text-[10px] text-red-400 ml-1">{error}</p>}
  </div>
);

export const Modal = ({ 
  isOpen, 
  onClose, 
  title, 
  children 
}: { 
  isOpen: boolean, 
  onClose: () => void, 
  title?: string, 
  children: React.ReactNode 
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="glass rounded-[32px] w-full max-w-md overflow-hidden shadow-2xl border border-white/10"
      >
        <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/5">
          {title && <h3 className="text-xl font-medium text-white/90">{title}</h3>}
          <button onClick={onClose} className="text-white/40 hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="p-6">
          {children}
        </div>
      </motion.div>
    </div>
  );
};
