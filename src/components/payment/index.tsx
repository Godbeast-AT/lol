import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CreditCard, Smartphone, ShieldCheck, CheckCircle2, AlertCircle, ArrowRight, Wallet, QrCode } from 'lucide-react';
import { Button, Input, Modal } from '../common';
import { PDF } from '../../types';

export const PaymentGatewaySelector = ({ 
  selected, 
  onSelect 
}: { 
  selected: 'card' | 'upi' | 'wallet', 
  onSelect: (gateway: 'card' | 'upi' | 'wallet') => void 
}) => {
  const gateways = [
    { id: 'card', name: 'Credit/Debit Card', icon: CreditCard },
    { id: 'upi', name: 'UPI / QR Code', icon: QrCode },
    { id: 'wallet', name: 'Digital Wallets', icon: Wallet },
  ];

  return (
    <div className="grid grid-cols-1 gap-3">
      {gateways.map((g) => (
        <button
          key={g.id}
          onClick={() => onSelect(g.id as any)}
          className={`flex items-center gap-4 p-5 rounded-2xl border transition-all ${
            selected === g.id 
            ? 'bg-white/10 border-white/30 shadow-lg' 
            : 'bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/20'
          }`}
        >
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center border ${
            selected === g.id ? 'bg-white/10 border-white/20' : 'bg-white/5 border-white/5'
          }`}>
            <g.icon className={`w-6 h-6 ${selected === g.id ? 'text-white' : 'text-white/40'}`} />
          </div>
          <div className="text-left">
            <h4 className={`text-sm font-medium ${selected === g.id ? 'text-white' : 'text-white/60'}`}>{g.name}</h4>
            <p className="text-[10px] text-white/30 uppercase tracking-widest">Secure Payment Gateway</p>
          </div>
          {selected === g.id && (
            <div className="ml-auto w-6 h-6 rounded-full bg-emerald-400/20 flex items-center justify-center border border-emerald-400/30">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
          )}
        </button>
      ))}
    </div>
  );
};

export const UPIPayment = ({ amount }: { amount: number }) => (
  <div className="space-y-6 text-center">
    <div className="p-6 bg-white rounded-[32px] w-48 h-48 mx-auto flex items-center justify-center shadow-2xl border border-white/10">
      <div className="w-full h-full bg-black/5 rounded-2xl flex items-center justify-center">
        <QrCode className="w-24 h-24 text-black/20" />
      </div>
    </div>
    <div className="space-y-2">
      <p className="text-sm text-white/60">Scan QR code with any UPI app</p>
      <div className="flex items-center justify-center gap-4 text-white/20">
        <span className="text-[10px] uppercase tracking-widest">GPay</span>
        <span className="text-[10px] uppercase tracking-widest">PhonePe</span>
        <span className="text-[10px] uppercase tracking-widest">Paytm</span>
      </div>
    </div>
    <div className="pt-4 border-t border-white/5">
      <Input label="Or enter UPI ID" placeholder="rachnasy9@okaxis" />
    </div>
  </div>
);

export const RazorpayForm = ({ amount, onSuccess }: { amount: number, onSuccess: () => void }) => {
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePayment = () => {
    setIsProcessing(true);
    // Simulate Razorpay processing
    setTimeout(() => {
      setIsProcessing(false);
      onSuccess();
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <Input label="Card Number" placeholder="•••• •••• •••• ••••" />
        <div className="grid grid-cols-2 gap-4">
          <Input label="Expiry Date" placeholder="MM / YY" />
          <Input label="CVV" placeholder="•••" type="password" />
        </div>
        <Input label="Cardholder Name" placeholder="Rachna Sy" />
      </div>
      
      <div className="p-4 rounded-2xl bg-emerald-400/5 border border-emerald-400/10 flex items-center gap-3">
        <ShieldCheck className="w-5 h-5 text-emerald-400/60" />
        <p className="text-[10px] text-emerald-400/60 uppercase tracking-widest leading-relaxed">
          Your payment is secured with 256-bit encryption. We never store your card details.
        </p>
      </div>

      <Button 
        variant="secondary" 
        className="w-full py-4 rounded-2xl shadow-xl" 
        onClick={handlePayment}
        disabled={isProcessing}
      >
        {isProcessing ? 'Processing...' : `Pay ₹${amount} Securely`}
        <ArrowRight className="w-4 h-4" />
      </Button>
    </div>
  );
};
