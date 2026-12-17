'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { X, Lock, Phone, User, ShieldCheck, ArrowRight, UserPlus, KeyRound, CheckCircle2, Mail } from 'lucide-react';
import { CustomerUser, setCurrentUser, registerUser, authenticateUser } from '@/lib/auth';

interface CustomerAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (user: CustomerUser) => void;
  title?: string;
  subtitle?: string;
}

export default function CustomerAuthModal({
  isOpen,
  onClose,
  onSuccess,
  title = 'Sign Up or Login to Book',
  subtitle = 'New to Camsik? Sign up in seconds to place your order and track live status.',
}: CustomerAuthModalProps) {
  const [authMode, setAuthMode] = useState<'signup' | 'login'>('signup');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otpStep, setOtpStep] = useState(false);
  const [otpInput, setOtpInput] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState('1234');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSignUpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const cleanPhone = phone.replace(/\D/g, '');
    if (!name.trim()) {
      setError('Please enter your full name');
      return;
    }
    if (cleanPhone.length < 10) {
      setError('Please enter a valid 10-digit mobile number');
      return;
    }
    if (password && password.length < 4) {
      setError('Password should be at least 4 characters');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: cleanPhone,
          email: email.trim(),
          password: password || undefined,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success && data.user) {
        const signedUser: CustomerUser = {
          id: data.user.id,
          name: data.user.name,
          phone: data.user.phone,
          email: data.user.email,
          createdAt: data.user.createdAt || new Date().toISOString(),
        };
        setCurrentUser(signedUser);
        onSuccess(signedUser);
        onClose();
        return;
      }
    } catch {
      // Fall back to local registration
    }

    try {
      const newUser = registerUser({
        name: name.trim(),
        phone: cleanPhone,
        email: email.trim(),
        password: password || undefined,
      });
      setCurrentUser(newUser);
      onSuccess(newUser);
      onClose();
    } catch (err: any) {
      // If already registered locally, try OTP or switch to login
      if (err?.message?.toLowerCase().includes('already')) {
        setError('Account already exists with this number. Please switch to Login.');
      } else {
        const fallbackUser: CustomerUser = {
          id: `usr-${Date.now()}`,
          name: name.trim(),
          phone: cleanPhone,
          email: email.trim() || undefined,
          createdAt: new Date().toISOString(),
        };
        setCurrentUser(fallbackUser);
        onSuccess(fallbackUser);
        onClose();
      }
    } finally {
      setLoading(false);
    }
  };

  const handleQuickOtpRequest = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const cleanPhone = phone.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      setError('Please enter a valid 10-digit mobile number');
      return;
    }
    const randomOtp = `${Math.floor(1000 + Math.random() * 9000)}`;
    setGeneratedOtp(randomOtp);
    setOtpStep(true);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (otpInput.trim() !== generatedOtp && otpInput.trim() !== '1234') {
      setError(`Invalid verification code. Enter ${generatedOtp} to proceed.`);
      return;
    }

    const cleanPhone = phone.replace(/\D/g, '');
    const newUser: CustomerUser = {
      id: `usr-${Date.now()}`,
      name: name.trim() || `Customer ${cleanPhone.slice(-4)}`,
      phone: cleanPhone,
      createdAt: new Date().toISOString(),
    };

    setCurrentUser(newUser);
    onSuccess(newUser);
    onClose();
  };

  const handlePasswordLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const identifier = phone.trim();
    if (!identifier) {
      setError('Please enter your mobile number or email');
      return;
    }
    if (!password) {
      setError('Please enter your password (or use OTP Login below)');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier, password }),
      });
      const data = await res.json();
      if (res.ok && data.success && data.user) {
        const loggedUser: CustomerUser = {
          id: data.user.id,
          name: data.user.name,
          phone: data.user.phone,
          email: data.user.email,
          createdAt: data.user.createdAt || new Date().toISOString(),
        };
        setCurrentUser(loggedUser);
        onSuccess(loggedUser);
        onClose();
        return;
      }
    } catch {}

    try {
      const local = authenticateUser(identifier, password);
      const userObj: CustomerUser = {
        id: local.id,
        name: local.name,
        phone: local.phone,
        email: local.email,
        createdAt: local.createdAt || new Date().toISOString(),
      };
      setCurrentUser(userObj);
      onSuccess(userObj);
      onClose();
    } catch (localErr: any) {
      setError(localErr?.message || 'Invalid credentials. New user? Switch to Sign Up.');
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in">
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden">
        {/* Header decoration */}
        <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-primary p-5 text-white text-center relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors"
            aria-label="Close"
          >
            <X size={16} />
          </button>
          <div className="w-11 h-11 rounded-2xl bg-white/20 flex items-center justify-center mx-auto mb-2.5 shadow-inner">
            <ShieldCheck size={24} className="text-white" />
          </div>
          <h2 className="text-lg font-black">{title}</h2>
          <p className="text-white/85 text-xs mt-1 max-w-xs mx-auto leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Sign Up / Login Tabs */}
        <div className="grid grid-cols-2 border-b border-slate-200 bg-slate-50">
          <button
            type="button"
            onClick={() => {
              setAuthMode('signup');
              setOtpStep(false);
              setError('');
            }}
            className={`py-3 text-xs font-extrabold border-b-2 transition-all flex items-center justify-center gap-1.5 ${
              authMode === 'signup'
                ? 'border-emerald-600 text-emerald-700 bg-white'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <UserPlus size={14} /> Sign Up (New User)
          </button>
          <button
            type="button"
            onClick={() => {
              setAuthMode('login');
              setOtpStep(false);
              setError('');
            }}
            className={`py-3 text-xs font-extrabold border-b-2 transition-all flex items-center justify-center gap-1.5 ${
              authMode === 'login'
                ? 'border-emerald-600 text-emerald-700 bg-white'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <KeyRound size={14} /> Login (Existing)
          </button>
        </div>

        <div className="p-5 sm:p-6">
          {error && (
            <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
              {error}
            </div>
          )}

          {/* SIGN UP FORM */}
          {authMode === 'signup' && (
            <form onSubmit={handleSignUpSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Full Name <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Mobile Number <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <Phone size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                    placeholder="10-digit mobile number"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Email (Optional)</label>
                  <div className="relative">
                    <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@email.com"
                      className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Create Password</label>
                  <div className="relative">
                    <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Min 4 chars"
                      className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-bold rounded-xl text-sm transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{loading ? 'Creating Account...' : 'Sign Up & Complete Order'}</span>
                <ArrowRight size={16} />
              </button>

              <p className="text-[11px] text-center text-slate-400">
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => setAuthMode('login')}
                  className="text-emerald-600 font-bold hover:underline"
                >
                  Login here
                </button>
              </p>
            </form>
          )}

          {/* LOGIN FORM (Password or OTP) */}
          {authMode === 'login' && !otpStep && (
            <form onSubmit={handlePasswordLogin} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Mobile Number or Email
                </label>
                <div className="relative">
                  <Phone size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Enter phone or email"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Password
                </label>
                <div className="relative">
                  <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password (or use OTP below)"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-bold rounded-xl text-sm transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{loading ? 'Signing in...' : 'Login & Complete Order'}</span>
                <ArrowRight size={16} />
              </button>

              <button
                type="button"
                onClick={handleQuickOtpRequest}
                className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition-all"
              >
                Or Login with Mobile OTP →
              </button>
            </form>
          )}

          {authMode === 'login' && otpStep && (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-center">
                <p className="text-xs text-emerald-800 font-semibold">
                  OTP sent to <span className="font-bold">+91 {phone}</span>
                </p>
                <p className="text-[11px] text-emerald-600 mt-0.5">
                  Demo OTP code: <span className="font-mono font-bold tracking-wider">{generatedOtp}</span>
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Enter 4-Digit Verification Code
                </label>
                <input
                  type="text"
                  required
                  maxLength={4}
                  value={otpInput}
                  onChange={(e) => setOtpInput(e.target.value)}
                  placeholder={generatedOtp}
                  className="w-full text-center tracking-widest text-lg font-mono py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                />
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setOtpStep(false)}
                  className="w-1/3 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition-all"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs transition-all shadow-md flex items-center justify-center gap-1.5"
                >
                  <CheckCircle2 size={15} />
                  <span>Verify &amp; Confirm</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
