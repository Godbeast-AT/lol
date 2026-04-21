import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  CreditCard, 
  ShieldCheck, 
  ChevronRight, 
  CheckCircle2, 
  Smartphone,
  Globe,
  ArrowRight
} from 'lucide-react';
import { PDF } from '../types';

interface PaymentModalProps {
  pdf: PDF;
  onClose: () => void;
  onSuccess: () => void;
}

export default function PaymentModal({ pdf, onClose, onSuccess }: PaymentModalProps) {
  const [step, setStep] = useState<'method' | 'processing' | 'success'>('method');
  const [method, setMethod] = useState<'card' | 'upi' | 'paypal' | null>(null);

  const handlePayment = () => {
    if (!method) return;
    setStep('processing');
    setTimeout(() => {
      setStep('success');
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
      />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="w-full max-w-[500px] glass-card rounded-[40px] border border-white/10 overflow-hidden relative z-10 shadow-2xl"
      >
        <div className="p-8 space-y-8">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <h2 className="text-2xl font-bold text-white">Checkout</h2>
              <p className="text-white/40 text-sm">Secure your knowledge resource.</p>
            </div>
            <button onClick={onClose} className="p-2 text-white/20 hover:text-white transition-colors">
              <X className="w-6 h-6" />
            </button>
          </div>

          <AnimatePresence mode="wait">
            {step === 'method' ? (
              <motion.div
                key="method"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                {/* Order Summary */}
                <div className="p-4 glass rounded-2xl border border-white/5 flex gap-4">
                  <div className="w-16 h-20 rounded-lg overflow-hidden border border-white/10 flex-shrink-0">
                    <img src={pdf.thumbnail_url} alt={pdf.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-center">
                    <h3 className="text-sm font-bold text-white truncate">{pdf.title}</h3>
                    <div className="text-orange-400 font-bold">${pdf.price.toFixed(2)}</div>
                  </div>
                </div>

                {/* Payment Methods */}
                <div className="space-y-3">
                  {[
                    { id: 'card', label: 'Credit / Debit Card', icon: CreditCard, color: 'text-blue-400' },
                    { id: 'upi', label: 'UPI (GPay, PhonePe)', icon: Smartphone, color: 'text-emerald-400' },
                    { id: 'paypal', label: 'PayPal Checkout', icon: Globe, color: 'text-orange-400' }
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => setMethod(opt.id as any)}
                      className={`w-full p-4 rounded-2xl border transition-all flex items-center gap-4 group ${method === opt.id ? 'bg-white/10 border-white/20' : 'bg-white/5 border-white/10 hover:bg-white/10'}`}
                    >
                      <div className={`w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center ${opt.color}`}>
                        <opt.icon className="w-5 h-5" />
                      </div>
                      <span className="text-white font-medium flex-1 text-left">{opt.label}</span>
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${method === opt.id ? 'border-orange-500 bg-orange-500' : 'border-white/10'}`}>
                        {method === opt.id && <CheckCircle2 className="w-3 h-3 text-white" />}
                      </div>
                    </button>
                  ))}
                </div>

                <button 
                  onClick={handlePayment}
                  disabled={!method}
                  className="w-full py-4 bg-orange-500 hover:bg-orange-600 text-white rounded-2xl font-bold text-lg transition-all shadow-lg shadow-orange-500/20 flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Pay ${pdf.price.toFixed(2)}
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            ) : step === 'processing' ? (
              <motion.div
                key="processing"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 flex flex-col items-center justify-center space-y-6 text-center"
              >
                <div className="relative">
                  <div className="w-20 h-20 rounded-full border-4 border-white/5 border-t-orange-500 animate-spin" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <ShieldCheck className="w-8 h-8 text-orange-400" />
                  </div>
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-white">Processing Payment</h3>
                  <p className="text-white/40 text-sm">Please do not refresh the page.</p>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 flex flex-col items-center justify-center space-y-8 text-center"
              >
                <div className="w-24 h-24 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 border border-emerald-500/30">
                  <CheckCircle2 className="w-12 h-12" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-white">Payment Successful!</h3>
                  <p className="text-white/40 text-sm">Your PDF is ready for download.</p>
                </div>
                <button 
                  onClick={onSuccess}
                  className="w-full py-4 bg-white text-black rounded-2xl font-bold text-lg transition-all shadow-xl shadow-white/10"
                >
                  Download PDF
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex items-center justify-center gap-2 text-[10px] uppercase tracking-widest text-white/20 font-bold">
            <ShieldCheck className="w-3 h-3" />
            <span>PCI-DSS Compliant Secure Checkout</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
