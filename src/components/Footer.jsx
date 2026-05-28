import React, { useState } from 'react';
import { Sparkles, Send, Check } from 'lucide-react';
import { TwitterIcon as Twitter, GithubIcon as Github, LinkedinIcon as Linkedin } from './BrandIcons';
import { motion, AnimatePresence } from 'framer-motion';

export const Footer = ({ onSelectPage }) => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setEmail('');
    }, 4000);
  };

  return (
    <footer className="bg-slate-100 dark:bg-[#050509] border-t border-slate-200/50 dark:border-slate-900/50 pt-16 pb-8 px-4 md:px-8 mt-auto transition-colors duration-300">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-6 mb-12 text-left">
        
        {/* Branding Column */}
        <div className="md:col-span-1 flex flex-col gap-4">
          <div className="flex items-center gap-2 cursor-pointer group" onClick={() => onSelectPage('landing')}>
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-purple to-brand-blue flex items-center justify-center shadow-md cyber-glow-purple">
              <Sparkles className="w-4.5 h-4.5 text-white" />
            </div>
            <span className="font-display font-black text-xl bg-gradient-to-r from-brand-purple to-brand-cyan bg-clip-text text-transparent">
              BlogSphere
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-xs">
            A premium full-stack blogging experience where creative engineering meets state-of-the-art SaaS aesthetics.
          </p>
          {/* Social Icons */}
          <div className="flex gap-3 mt-2">
            {[
              { icon: Twitter, href: 'https://twitter.com', name: 'Twitter' },
              { icon: Github, href: 'https://github.com', name: 'Github' },
              { icon: Linkedin, href: 'https://linkedin.com', name: 'Linkedin' }
            ].map((soc, i) => (
              <motion.a
                key={i}
                href={soc.href}
                target="_blank"
                rel="noreferrer"
                whileHover={{ y: -3, scale: 1.05 }}
                className="w-8 h-8 rounded-xl bg-slate-200/60 dark:bg-slate-900 border border-slate-350 dark:border-slate-800/80 flex items-center justify-center text-slate-500 hover:text-brand-purple dark:text-slate-400 dark:hover:text-white transition-all shadow-sm"
              >
                <soc.icon className="w-4 h-4" />
              </motion.a>
            ))}
          </div>
        </div>

        {/* Explore Links */}
        <div>
          <h4 className="font-display font-bold text-xs text-slate-400 uppercase tracking-widest mb-4">Explore</h4>
          <ul className="flex flex-col gap-2.5 text-xs font-semibold text-slate-600 dark:text-slate-350">
            <li>
              <button onClick={() => onSelectPage('feed')} className="hover:text-brand-purple transition-colors cursor-pointer">
                Blog Feed
              </button>
            </li>
            <li>
              <button onClick={() => onSelectPage('feed', { category: 'tech' })} className="hover:text-brand-purple transition-colors cursor-pointer">
                Tech Articles
              </button>
            </li>
            <li>
              <button onClick={() => onSelectPage('feed', { category: 'design' })} className="hover:text-brand-purple transition-colors cursor-pointer">
                Design Deep-dives
              </button>
            </li>
            <li>
              <button onClick={() => onSelectPage('feed', { category: 'ai' })} className="hover:text-brand-purple transition-colors cursor-pointer">
                AI Discussions
              </button>
            </li>
          </ul>
        </div>

        {/* Creator Space Links */}
        <div>
          <h4 className="font-display font-bold text-xs text-slate-400 uppercase tracking-widest mb-4">Creator Space</h4>
          <ul className="flex flex-col gap-2.5 text-xs font-semibold text-slate-600 dark:text-slate-350">
            <li>
              <button onClick={() => onSelectPage('dashboard')} className="hover:text-brand-purple transition-colors cursor-pointer">
                Author Dashboard
              </button>
            </li>
            <li>
              <button onClick={() => onSelectPage('editor')} className="hover:text-brand-purple transition-colors cursor-pointer">
                Write Article
              </button>
            </li>
            <li>
              <button onClick={() => onSelectPage('dashboard')} className="hover:text-brand-purple transition-colors cursor-pointer">
                Audience Metrics
              </button>
            </li>
          </ul>
        </div>

        {/* Newsletter Subscription Column */}
        <div className="flex flex-col gap-3">
          <h4 className="font-display font-bold text-xs text-slate-400 uppercase tracking-widest mb-4 font-semibold">Join the Newsletter</h4>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal mb-1">
            Get elite dev design updates, CSS secrets, and platform newsletters delivered directly to your inbox.
          </p>
          <form onSubmit={handleSubmit} className="flex gap-2">
            <input
              type="email"
              placeholder="name@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={submitted}
              className="flex-1 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2.5 focus:ring-2 focus:ring-brand-purple focus:outline-none dark:text-white disabled:opacity-50"
              required
            />
            <button
              type="submit"
              className={`p-2.5 rounded-xl font-bold flex items-center justify-center transition-all ${
                submitted
                  ? 'bg-emerald-500 text-white'
                  : 'bg-brand-purple hover:bg-brand-purple-dark text-white shadow-md active:scale-95 cursor-pointer'
              }`}
            >
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} key="submitted">
                    <Check className="w-4 h-4" />
                  </motion.div>
                ) : (
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} key="standard">
                    <Send className="w-4 h-4" />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </form>
          <AnimatePresence>
            {submitted && (
              <motion.p
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-[10px] text-emerald-500 font-bold mt-1"
              >
                ✓ You have successfully joined the BlogSphere elite circle!
              </motion.p>
            )}
          </AnimatePresence>
        </div>

      </div>

      <div className="h-px bg-slate-200/60 dark:bg-slate-900/60 max-w-7xl mx-auto my-6" />

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 dark:text-slate-400 gap-4 text-center md:text-left">
        <p>© 2026 BlogSphere. Engineered with passion and cyber-neon details.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-brand-purple transition-colors">Privacy Agreement</a>
          <a href="#" className="hover:text-brand-purple transition-colors">Terms of Operations</a>
        </div>
      </div>
    </footer>
  );
};
