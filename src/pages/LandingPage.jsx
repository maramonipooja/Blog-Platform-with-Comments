import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, BookOpen, PenTool, CheckCircle, Quote, Users } from 'lucide-react';
import { BlogCard } from '../components/Card';

export default function LandingPage({ posts = [], users = [], bookmarks = [], onBookmarkToggle, onLike, onSelectPage }) {
  // Get featured posts (published status)
  const featuredPosts = posts.filter(p => p.status === 'published').slice(0, 3);
  const authorsList = users.filter(u => u.role === 'author');

  const testimonials = [
    {
      name: 'Dr. Sarah Vance',
      role: 'Staff Engineer at Vercel',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
      text: 'BlogSphere has completely revolutionized how our engineering team publishes deep-dives. The markdown support combined with premium glassmorphism styling is a dream come true.'
    },
    {
      name: 'Ryan Kaelen',
      role: 'Lead Designer at Figma',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80',
      text: 'Visual perfection at its absolute best. The clean dark mode, cyber-neon accents, and responsive micro-interactions are miles ahead of traditional platforms.'
    }
  ];

  return (
    <div className="relative overflow-hidden pt-24 pb-16">
      
      {/* Background Animated Blobs */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-80 md:w-96 h-80 md:h-96 rounded-full bg-brand-purple/20 blur-3xl animate-blob pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 translate-x-1/2 -translate-y-1/2 w-80 md:w-96 h-80 md:h-96 rounded-full bg-brand-blue/20 blur-3xl animate-blob animation-delay-2000 pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/3 w-80 md:w-96 h-80 md:h-96 rounded-full bg-brand-pink/10 blur-3xl animate-blob animation-delay-4000 pointer-events-none" />

      {/* 1. HERO SECTION */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 pt-12 md:pt-20 pb-16 text-center">
        
        {/* Animated Banner Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-purple/10 border border-brand-purple/35 text-xs font-semibold uppercase tracking-wider text-brand-purple mb-6"
        >
          <Sparkles className="w-4 h-4 animate-pulse text-brand-purple" />
          <span>The Next-Gen Blogging Standard</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display font-black text-4xl sm:text-6xl md:text-7xl leading-none text-slate-900 dark:text-white max-w-5xl mx-auto tracking-tight mb-8"
        >
          Where Creative Engineering Meets{' '}
          <span className="bg-gradient-to-r from-brand-purple via-brand-blue to-brand-cyan bg-clip-text text-transparent">
            Visual Perfection
          </span>
        </motion.h1>

        {/* Subhead */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed mb-10"
        >
          Create, moderate, and explore high-fidelity articles layered in glassmorphism, fluid animations, and real-time database state. Built for elite technical creators.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 items-center justify-center"
        >
          <button
            onClick={() => onSelectPage('feed')}
            className="w-full sm:w-auto px-8 py-4 bg-brand-purple hover:bg-brand-purple-dark text-white rounded-2xl font-bold text-base shadow-lg shadow-purple-500/25 flex items-center justify-center gap-2 group transition-all hover:scale-105 active:scale-95 cursor-pointer"
          >
            Explore Blogs <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={() => onSelectPage('editor')}
            className="w-full sm:w-auto px-8 py-4 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-white border border-slate-200 dark:border-slate-800 rounded-2xl font-bold text-base shadow-sm flex items-center justify-center gap-2 transition-all hover:scale-105 active:scale-95 cursor-pointer"
          >
            Start Writing <PenTool className="w-5 h-5" />
          </button>
        </motion.div>

        {/* Statistics Bar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="glass rounded-3xl p-6 md:p-8 border border-slate-200/50 dark:border-slate-850/30 max-w-4xl mx-auto mt-20 grid grid-cols-3 gap-4 divide-x divide-slate-200/60 dark:divide-slate-800/40 shadow-sm"
        >
          <div>
            <p className="font-display font-black text-2xl sm:text-4xl text-brand-purple">125K+</p>
            <p className="text-[10px] sm:text-xs text-slate-400 font-bold uppercase tracking-wider mt-1">Monthly Readers</p>
          </div>
          <div>
            <p className="font-display font-black text-2xl sm:text-4xl text-brand-blue">14K+</p>
            <p className="text-[10px] sm:text-xs text-slate-400 font-bold uppercase tracking-wider mt-1">Published Articles</p>
          </div>
          <div>
            <p className="font-display font-black text-2xl sm:text-4xl text-brand-cyan">99.9%</p>
            <p className="text-[10px] sm:text-xs text-slate-400 font-bold uppercase tracking-wider mt-1">Author Satisfaction</p>
          </div>
        </motion.div>

      </section>

      {/* 2. FEATURED POSTS */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-10 gap-4">
          <div className="text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-purple bg-brand-purple/10 px-3 py-1 rounded-full border border-brand-purple/20">Featured Writing</span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white mt-3">Featured Articles</h2>
          </div>
          <button
            onClick={() => onSelectPage('feed')}
            className="text-sm font-bold text-brand-purple flex items-center gap-1 hover:underline cursor-pointer"
          >
            See all articles <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredPosts.map(post => {
            const author = users.find(u => u.id === post.authorId);
            return (
              <BlogCard
                key={post.id}
                post={post}
                author={author}
                isBookmarked={bookmarks.includes(post.id)}
                onBookmarkToggle={onBookmarkToggle}
                onLike={onLike}
                onSelectPage={onSelectPage}
              />
            );
          })}
        </div>
      </section>

      {/* 3. TRENDING CATEGORIES */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="text-center mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-cyan bg-brand-cyan/10 px-3 py-1 rounded-full border border-brand-cyan/20">Hot Topics</span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white mt-3">Trending Categories</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {[
            { id: 'tech', name: 'Technology', count: '12 Posts', color: 'from-blue-600 to-cyan-500' },
            { id: 'design', name: 'Design & UX', count: '8 Posts', color: 'from-purple-600 to-pink-500' },
            { id: 'ai', name: 'AI & Data Science', count: '15 Posts', color: 'from-violet-600 to-indigo-600' },
            { id: 'programming', name: 'Programming', count: '22 Posts', color: 'from-emerald-600 to-teal-500' },
            { id: 'career', name: 'Career & SaaS', count: '6 Posts', color: 'from-amber-600 to-orange-500' }
          ].map((cat, i) => (
            <motion.div
              key={cat.id}
              whileHover={{ scale: 1.04, y: -4 }}
              onClick={() => onSelectPage('feed', { category: cat.id })}
              className={`p-6 rounded-2xl bg-gradient-to-tr ${cat.color} text-white cursor-pointer relative overflow-hidden group shadow-md`}
            >
              {/* Overlay grid */}
              <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10 text-left flex flex-col justify-between h-24">
                <BookOpen className="w-6 h-6 text-white/80" />
                <div>
                  <h4 className="font-display font-bold text-sm tracking-tight">{cat.name}</h4>
                  <p className="text-[10px] text-white/60 mt-1 font-semibold">{cat.count}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. POPULAR AUTHORS */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-16 border-t border-slate-200/50 dark:border-slate-800/40">
        <div className="text-center mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-purple bg-brand-purple/10 px-3 py-1 rounded-full border border-brand-purple/20">Thinkers & Writers</span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white mt-3">Popular Authors</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {authorsList.map((author) => (
            <div
              key={author.id}
              onClick={() => onSelectPage('profile', author.id)}
              className="glass p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/40 text-center flex flex-col items-center hover:shadow-lg transition-shadow cursor-pointer group"
            >
              <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-brand-purple shrink-0 mb-4 group-hover:scale-105 transition-transform shadow-md">
                <img src={author.avatar} alt={author.name} className="w-full h-full object-cover" />
              </div>
              <h3 className="font-display font-bold text-base text-slate-900 dark:text-white group-hover:text-brand-purple transition-colors leading-tight">{author.name}</h3>
              <p className="text-xs text-slate-400 mt-1">@{author.username}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-3 line-clamp-2 max-w-xs leading-relaxed">
                {author.bio}
              </p>
              <div className="flex gap-4 mt-4 bg-slate-100/50 dark:bg-slate-800/30 px-4 py-2 rounded-xl text-xs font-bold">
                <div>
                  <span className="text-brand-purple">{author.followers}</span>
                  <span className="text-slate-400 font-semibold ml-1">followers</span>
                </div>
                <div>
                  <span className="text-slate-850 dark:text-slate-350">{author.blogsCount}</span>
                  <span className="text-slate-400 font-semibold ml-1">posts</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. TESTIMONIALS */}
      <section className="relative z-10 max-w-5xl mx-auto px-4 md:px-8 py-16">
        <div className="text-center mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-pink bg-brand-pink/10 px-3 py-1 rounded-full border border-brand-pink/20">Reviews</span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white mt-3">What Creators Say</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((test, i) => (
            <div
              key={i}
              className="glass p-6 md:p-8 rounded-3xl border border-slate-200/50 dark:border-slate-800/40 relative shadow-sm text-left flex flex-col justify-between"
            >
              <Quote className="w-10 h-10 text-brand-purple/10 absolute top-6 right-6" />
              <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 italic leading-relaxed mb-6">
                "{test.text}"
              </p>
              <div className="flex items-center gap-3">
                <img src={test.avatar} className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <h4 className="text-xs font-extrabold text-slate-900 dark:text-white leading-none">{test.name}</h4>
                  <p className="text-[10px] text-slate-400 mt-1 font-semibold">{test.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. CALL TO ACTION SECTION */}
      <section className="relative z-10 max-w-5xl mx-auto px-4 md:px-8 py-16">
        <div className="glass rounded-3xl border border-slate-200/50 dark:border-slate-850/40 p-8 md:p-12 text-center bg-gradient-to-tr from-brand-purple/5 to-brand-blue/5 overflow-hidden relative shadow-lg">
          {/* Back glows */}
          <div className="absolute top-0 right-0 w-60 h-60 rounded-full bg-brand-purple/10 blur-2xl animate-pulse pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-60 h-60 rounded-full bg-brand-cyan/10 blur-2xl animate-pulse pointer-events-none" />

          <span className="relative z-10 text-xs font-bold uppercase tracking-widest text-brand-purple bg-brand-purple/10 px-3 py-1 rounded-full border border-brand-purple/20">Write & Inspire</span>
          <h2 className="relative z-10 font-display font-extrabold text-3xl sm:text-5xl text-slate-900 dark:text-white mt-4 max-w-2xl mx-auto leading-tight">
            Ready to Share Your Coding Story with the World?
          </h2>
          <p className="relative z-10 text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-xl mx-auto mt-4 leading-relaxed">
            Join thousands of senior software architects, designers, and systems engineers today on BlogSphere. Completely free, customizable, and visually state-of-the-art.
          </p>
          <div className="relative z-10 flex flex-col sm:flex-row gap-4 items-center justify-center mt-8">
            <button
              onClick={() => onSelectPage('auth')}
              className="w-full sm:w-auto px-6 py-3 bg-brand-purple hover:bg-brand-purple-dark text-white rounded-xl font-bold text-sm shadow-md transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              Sign Up Now
            </button>
            <button
              onClick={() => onSelectPage('feed')}
              className="w-full sm:w-auto px-6 py-3 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-white border border-slate-200 dark:border-slate-850 rounded-xl font-bold text-sm transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              Read Stories
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
