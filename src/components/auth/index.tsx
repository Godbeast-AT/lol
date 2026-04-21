import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Lock, User, ArrowRight } from 'lucide-react';
import { Button, Input, LoadingSpinner } from '../common';
import useAuthStore from '../../store/authStore';
import { GoogleOAuthButton } from './GoogleOAuthButton';

export const LoginForm = ({ onToggle }: { onToggle: () => void }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, isLoading, error } = useAuthStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await login(email, password);
  };

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-serif italic text-white/90 tracking-tight">Welcome Back</h2>
        <p className="text-sm text-white/40 font-light italic">Continue your academic journey with Ghosty.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Email Address"
          placeholder="rachnasy9@gmail.com"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Input
          label="Password"
          placeholder="••••••••"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        
        {error && <p className="text-[10px] text-red-400 text-center">{error}</p>}

        <Button type="submit" variant="secondary" className="w-full py-4" disabled={isLoading}>
          {isLoading ? 'Signing In...' : 'Sign In'}
          <ArrowRight className="w-4 h-4" />
        </Button>
      </form>

      <div className="relative flex items-center gap-4 py-2">
        <div className="flex-1 h-px bg-white/5" />
        <span className="text-[10px] text-white/20 uppercase tracking-widest">Or continue with</span>
        <div className="flex-1 h-px bg-white/5" />
      </div>

      <GoogleOAuthButton />

      <p className="text-center text-xs text-white/40">
        Don't have an account?{' '}
        <button onClick={onToggle} className="text-orange-400/60 hover:text-orange-400 transition-colors">
          Create one now
        </button>
      </p>
    </div>
  );
};

export const RegisterForm = ({ onToggle }: { onToggle: () => void }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { register, isLoading, error } = useAuthStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await register(email, password, fullName);
  };

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-serif italic text-white/90 tracking-tight">Join Ghosty</h2>
        <p className="text-sm text-white/40 font-light italic">Start your mentorship beyond boundaries.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Full Name"
          placeholder="Rachna Sy"
          type="text"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
        />
        <Input
          label="Email Address"
          placeholder="rachnasy9@gmail.com"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Input
          label="Password"
          placeholder="••••••••"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        
        {error && <p className="text-[10px] text-red-400 text-center">{error}</p>}

        <Button type="submit" variant="secondary" className="w-full py-4" disabled={isLoading}>
          {isLoading ? 'Creating Account...' : 'Create Account'}
          <ArrowRight className="w-4 h-4" />
        </Button>
      </form>

      <div className="relative flex items-center gap-4 py-2">
        <div className="flex-1 h-px bg-white/5" />
        <span className="text-[10px] text-white/20 uppercase tracking-widest">Or continue with</span>
        <div className="flex-1 h-px bg-white/5" />
      </div>

      <GoogleOAuthButton />

      <p className="text-center text-xs text-white/40">
        Already have an account?{' '}
        <button onClick={onToggle} className="text-orange-400/60 hover:text-orange-400 transition-colors">
          Sign in here
        </button>
      </p>
    </div>
  );
};

export const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, isLoading } = useAuthStore();

  if (isLoading) return <div className="h-screen flex items-center justify-center bg-ethereal"><LoadingSpinner /></div>;
  
  if (!user) {
    // In a real app, this might redirect or show a login modal
    return (
      <div className="h-screen flex items-center justify-center bg-ethereal p-8">
        <div className="glass p-12 rounded-[40px] max-w-md w-full text-center space-y-6">
          <h2 className="text-3xl font-serif italic text-white/90 tracking-tight">Access Restricted</h2>
          <p className="text-sm text-white/40 font-light italic">Please sign in to access your academic dashboard.</p>
          <Button variant="secondary" className="w-full py-4">Sign In Now</Button>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};
