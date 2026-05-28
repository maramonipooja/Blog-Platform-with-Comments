import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Mail, Lock, User, Shield, Info, ArrowRight } from 'lucide-react';
import { GithubIcon as Github, ChromeIcon as Chrome } from '../components/BrandIcons';

export default function AuthPage({ onLoginSuccess, addToast }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [agree, setAgree] = useState(false);
  const [errors, setErrors] = useState({});

  // Password strength meter
  const getPasswordStrength = () => {
    if (!password) return { label: 'Empty', color: 'bg-slate-200 dark:bg-slate-800', width: '0%', val: 0 };
    if (password.length < 4) return { label: 'Weak', color: 'bg-rose-500', width: '25%', val: 1 };
    if (password.length < 8) return { label: 'Medium', color: 'bg-amber-500', width: '60%', val: 2 };
    
    // check for symbols or numbers
    const hasNumbers = /\d/.test(password);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    if (hasNumbers && hasSpecial) return { label: 'Strong', color: 'bg-emerald-500', width: '100%', val: 4 };
    return { label: 'Good', color: 'bg-emerald-400', width: '80%', val: 3 };
  };

  const strength = getPasswordStrength();

  const validateForm = () => {
    const tempErrors = {};
    if (!email) tempErrors.email = 'Email address is required';
    else if (!/\S+@\S+\.\S+/.test(email)) tempErrors.email = 'Invalid email address format';
    
    if (!password) tempErrors.password = 'Password is required';
    else if (password.length < 6) tempErrors.password = 'Password must be at least 6 characters long';

    if (!isLogin) {
      if (!name) tempErrors.name = 'Full name is required';
      if (!agree) tempErrors.agree = 'You must accept the terms of service';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) {
      addToast({ type: 'error', title: 'Form Validation Error', message: 'Please correct the highlighted inputs.' });
      return;
    }

    // Standard simulation
    addToast({
      type: 'success',
      title: isLogin ? 'Access Granted' : 'Account Configured',
      message: isLogin ? `Welcome back, ${email.split('@')[0]}!` : 'Your author status is now pending activation.'
    });

    // Login successfully as the custom credentials or just a default mock author user
    onLoginSuccess({
      id: 'user-custom',
      name: name || email.split('@')[0] || 'Guest Author',
      username: email.split('@')[0] || 'guest_author',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
      role: 'author',
      bio: 'New creator who joined BlogSphere.',
      followers: 0,
      following: 0,
      blogsCount: 0
    });
  };

  // Quick Login presets for testers/recruiters
  const handleQuickLogin = (role) => {
    let mockUser = {};
    if (role === 'author') {
      mockUser = {
        id: 'user-1',
        name: 'Sarah Jenkins',
        username: 'sarah_codes',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
        role: 'author',
        bio: 'Senior UX Architect & Tech Writer. Exploring the intersection of human psychology and software design.',
        followers: 1420,
        following: 382,
        blogsCount: 6
      };
    } else if (role === 'admin') {
      mockUser = {
        id: 'user-3',
        name: 'Elena Rostova',
        username: 'elena_r',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80',
        role: 'admin',
        bio: 'Lead Operations & Platform Moderator at BlogSphere. Keeping the platform safe, inclusive, and modern.',
        followers: 2300,
        following: 110,
        blogsCount: 2
      };
    }

    addToast({
      type: 'success',
      title: 'Dev Mode Bypass Active',
      message: `Signed in instantly as ${mockUser.name} (${mockUser.role.toUpperCase()})`
    });
    onLoginSuccess(mockUser);
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center pt-28 pb-16 px-4 overflow-hidden">
      
      {/* Dynamic Background Neon Shapes */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
        className="absolute top-1/4 right-1/4 w-96 h-96 border border-brand-purple/20 rounded-[4rem] pointer-events-none"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}
        className="absolute bottom-1/4 left-1/4 w-[30rem] h-[30rem] border border-brand-blue/10 rounded-[6rem] pointer-events-none"
      />
      
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[35rem] h-[35rem] bg-brand-purple/5 blur-3xl pointer-events-none" />

      {/* Main Glass Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-lg glass border border-slate-200/50 dark:border-slate-800/40 rounded-[2.5rem] shadow-2xl p-8 md:p-10 relative z-10"
      >
        {/* Toggle tabs */}
        <div className="flex bg-slate-100 dark:bg-slate-900/60 p-1.5 rounded-2xl border border-slate-200/60 dark:border-slate-800/30 mb-8 max-w-xs mx-auto">
          <button
            onClick={() => { setIsLogin(true); setErrors({}); }}
            className={`flex-1 py-2.5 text-xs font-extrabold rounded-xl transition-all cursor-pointer ${
              isLogin ? 'bg-white dark:bg-slate-800 shadow-md text-brand-purple' : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'
            }`}
          >
            Access Account
          </button>
          <button
            onClick={() => { setIsLogin(false); setErrors({}); }}
            className={`flex-1 py-2.5 text-xs font-extrabold rounded-xl transition-all cursor-pointer ${
              !isLogin ? 'bg-white dark:bg-slate-800 shadow-md text-brand-purple' : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'
            }`}
          >
            Create Profile
          </button>
        </div>

        {/* Branding header */}
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-brand-purple to-brand-blue flex items-center justify-center shadow-md mx-auto mb-4 cyber-glow-purple">
            <Sparkles className="w-6 h-6 text-white animate-pulse" />
          </div>
          <h2 className="font-display font-black text-2xl text-slate-900 dark:text-white">
            {isLogin ? 'Welcome Back!' : 'Join BlogSphere'}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-xs mx-auto">
            {isLogin ? 'Log in to continue writing and interacting with modern code blogs.' : 'Set up your elite writer profile in minutes.'}
          </p>
        </div>

        {/* Dev Mode Bypasses */}
        <div className="mb-6 p-4 bg-brand-purple/5 border border-brand-purple/20 rounded-2xl text-left">
          <p className="text-[10px] font-black text-brand-purple uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5" /> Dev Mode: Portfolio Quick-Logins
          </p>
          <div className="flex flex-col sm:flex-row gap-2">
            <button
              onClick={() => handleQuickLogin('author')}
              className="flex-1 py-2 bg-white dark:bg-slate-950 hover:bg-slate-50 border border-slate-200 dark:border-slate-800/80 rounded-xl text-[10px] font-bold text-slate-700 dark:text-slate-300 shadow-sm flex items-center justify-center gap-1 transition-all cursor-pointer"
            >
              🔑 Log In as Author (Sarah)
            </button>
            <button
              onClick={() => handleQuickLogin('admin')}
              className="flex-1 py-2 bg-white dark:bg-slate-950 hover:bg-slate-50 border border-slate-200 dark:border-slate-800/80 rounded-xl text-[10px] font-bold text-slate-700 dark:text-slate-300 shadow-sm flex items-center justify-center gap-1 transition-all cursor-pointer"
            >
              ⚡ Log In as Admin (Elena)
            </button>
          </div>
        </div>

        {/* Standard Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-left">
          {/* Name Field (Sign Up Only) */}
          {!isLogin && (
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Full Name</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Sarah Jenkins"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={`w-full bg-white dark:bg-slate-900 border ${
                    errors.name ? 'border-rose-500' : 'border-slate-200 dark:border-slate-800/80'
                  } rounded-2xl pl-11 pr-4 py-3 focus:ring-2 focus:ring-brand-purple focus:outline-none dark:text-white text-xs font-semibold`}
                />
                <User className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              </div>
              {errors.name && <p className="text-[10px] text-rose-500 mt-1 ml-1">{errors.name}</p>}
            </div>
          )}

          {/* Email Field */}
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Email Address</label>
            <div className="relative">
              <input
                type="email"
                placeholder="name@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full bg-white dark:bg-slate-900 border ${
                  errors.email ? 'border-rose-500' : 'border-slate-200 dark:border-slate-800/80'
                } rounded-2xl pl-11 pr-4 py-3 focus:ring-2 focus:ring-brand-purple focus:outline-none dark:text-white text-xs font-semibold`}
              />
              <Mail className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            </div>
            {errors.email && <p className="text-[10px] text-rose-500 mt-1 ml-1">{errors.email}</p>}
          </div>

          {/* Password Field */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Password</label>
              {isLogin && (
                <button type="button" className="text-[10px] font-semibold text-brand-purple hover:underline">
                  Forgot?
                </button>
              )}
            </div>
            <div className="relative">
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full bg-white dark:bg-slate-900 border ${
                  errors.password ? 'border-rose-500' : 'border-slate-200 dark:border-slate-800/80'
                } rounded-2xl pl-11 pr-4 py-3 focus:ring-2 focus:ring-brand-purple focus:outline-none dark:text-white text-xs font-semibold`}
              />
              <Lock className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            </div>
            {errors.password && <p className="text-[10px] text-rose-500 mt-1 ml-1">{errors.password}</p>}
          </div>

          {/* Password strength bar (Sign Up Only) */}
          {!isLogin && password && (
            <div className="mt-1">
              <div className="flex justify-between items-center text-[10px] font-semibold text-slate-400 mb-1">
                <span>Strength: <strong className={strength.val > 1 ? 'text-brand-purple' : 'text-rose-500'}>{strength.label}</strong></span>
                <span>{password.length}/8 chars</span>
              </div>
              <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <motion.div
                  className={`h-full ${strength.color}`}
                  initial={{ width: 0 }}
                  animate={{ width: strength.width }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </div>
          )}

          {/* Terms Agreement (Sign Up Only) */}
          {!isLogin && (
            <div className="flex items-start gap-2 mt-2">
              <input
                type="checkbox"
                id="terms"
                checked={agree}
                onChange={(e) => setAgree(e.target.checked)}
                className="mt-0.5 rounded border-slate-200 text-brand-purple focus:ring-brand-purple shrink-0"
              />
              <label htmlFor="terms" className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal select-none">
                I agree to the BlogSphere <a href="#" className="text-brand-purple hover:underline">Privacy Agreement</a> and <a href="#" className="text-brand-purple hover:underline">Terms of Use</a>.
              </label>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3.5 bg-brand-purple hover:bg-brand-purple-dark text-white rounded-2xl font-bold text-xs shadow-md shadow-purple-500/10 flex items-center justify-center gap-1.5 mt-4 transition-all hover:scale-105 active:scale-95 cursor-pointer"
          >
            {isLogin ? 'Sign In' : 'Create Writer Profile'} <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Divider */}
        <div className="relative my-6 text-center">
          <div className="absolute inset-y-1/2 left-0 right-0 h-px bg-slate-200 dark:bg-slate-800" />
          <span className="relative z-10 px-3 bg-white dark:bg-[#0d0d16] text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            or connect with
          </span>
        </div>

        {/* Social Authentication */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => handleQuickLogin('author')}
            className="py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 hover:scale-103 shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Chrome className="w-4 h-4 text-rose-500" /> Google
          </button>
          <button
            onClick={() => handleQuickLogin('author')}
            className="py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 hover:scale-103 shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Github className="w-4 h-4 text-slate-900 dark:text-white" /> Github
          </button>
        </div>
      </motion.div>
    </div>
  );
}
