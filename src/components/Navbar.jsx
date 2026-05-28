import React, { useState, useEffect } from 'react';
import { Sparkles, Bell, Bookmark, Search, Menu, X, Sun, Moon, Laptop, LogOut, ArrowRight, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Navbar = ({
  currentPage,
  activeUser,
  theme,
  toggleTheme,
  bookmarks = [],
  posts = [],
  notifications = [],
  onSelectPage,
  onClearBookmarks,
  onMarkNotificationsRead,
  onLogout
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);
  const [bookmarksOpen, setBookmarksOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const unreadNotifs = notifications.filter(n => !n.read).length;

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    onSelectPage('feed', { search: searchQuery });
    setSearchOpen(false);
  };

  const filteredSearchPosts = searchQuery.trim()
    ? posts.filter(p => p.title.toLowerCase().includes(searchQuery.toLowerCase()) && p.status === 'published')
    : [];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'py-3 bg-white/70 dark:bg-[#07070c]/70 backdrop-blur-md shadow-md border-b border-slate-200/50 dark:border-slate-800/40'
            : 'py-5 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          
          {/* Logo */}
          <div
            onClick={() => onSelectPage('landing')}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-purple to-brand-blue flex items-center justify-center shadow-lg group-hover:scale-105 transition-all cyber-glow-purple">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-black text-2xl tracking-tight bg-gradient-to-r from-brand-purple via-brand-blue to-brand-cyan bg-clip-text text-transparent">
              BlogSphere
            </span>
          </div>

          {/* Navigation Items (Desktop) */}
          <div className="hidden md:flex items-center gap-6">
            <button
              onClick={() => onSelectPage('feed')}
              className={`text-sm font-semibold transition-colors cursor-pointer ${
                currentPage === 'feed' ? 'text-brand-purple' : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Explore Feed
            </button>
            <button
              onClick={() => onSelectPage('dashboard')}
              className={`text-sm font-semibold transition-colors cursor-pointer ${
                currentPage === 'dashboard' ? 'text-brand-purple' : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Writer Space
            </button>
            {activeUser.role === 'admin' && (
              <button
                onClick={() => onSelectPage('admin')}
                className={`text-sm font-semibold transition-colors cursor-pointer ${
                  currentPage === 'admin' ? 'text-brand-purple' : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Control Panel
              </button>
            )}
          </div>

          {/* Right Action Icons (Desktop) */}
          <div className="hidden md:flex items-center gap-4">
            
            {/* Search Button */}
            <button
              onClick={() => setSearchOpen(true)}
              className="p-2.5 rounded-xl hover:bg-slate-200/50 dark:hover:bg-slate-800/50 text-slate-500 hover:text-slate-800 dark:text-slate-300 dark:hover:text-white transition-colors cursor-pointer"
              title="Search articles"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Dark / Light Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl hover:bg-slate-200/50 dark:hover:bg-slate-800/50 text-slate-500 hover:text-slate-800 dark:text-slate-300 dark:hover:text-white transition-colors cursor-pointer"
              title="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Bookmarks Toggle */}
            <div className="relative">
              <button
                onClick={() => {
                  setBookmarksOpen(!bookmarksOpen);
                  setNotifDropdownOpen(false);
                  setProfileOpen(false);
                }}
                className={`p-2.5 rounded-xl hover:bg-slate-200/50 dark:hover:bg-slate-800/50 text-slate-500 hover:text-slate-800 dark:text-slate-300 dark:hover:text-white transition-colors relative cursor-pointer ${
                  bookmarksOpen ? 'bg-slate-200/50 dark:bg-slate-800/50' : ''
                }`}
                title="Bookmarked blogs"
              >
                <Bookmark className="w-5 h-5" />
                {bookmarks.length > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-brand-purple text-white text-[9px] font-bold rounded-full flex items-center justify-center leading-none">
                    {bookmarks.length}
                  </span>
                )}
              </button>

              {/* Bookmarks Dropdown */}
              <AnimatePresence>
                {bookmarksOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-3 w-80 glass border border-slate-200/60 dark:border-slate-800/40 rounded-2xl p-4 shadow-xl z-50 text-left"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                        <Bookmark className="w-4 h-4 text-brand-purple" /> Saved Articles
                      </h4>
                      {bookmarks.length > 0 && (
                        <button
                          onClick={onClearBookmarks}
                          className="text-[10px] text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                        >
                          Clear all
                        </button>
                      )}
                    </div>
                    {bookmarks.length === 0 ? (
                      <p className="text-xs text-slate-400 py-3 text-center">No bookmarked articles yet.</p>
                    ) : (
                      <div className="flex flex-col gap-2 max-h-60 overflow-y-auto">
                        {bookmarks.map(id => {
                          const post = posts.find(p => p.id === id);
                          if (!post) return null;
                          return (
                            <div
                              key={id}
                              onClick={() => {
                                onSelectPage('blog-detail', id);
                                setBookmarksOpen(false);
                              }}
                              className="flex gap-2.5 items-start p-2 rounded-xl hover:bg-slate-200/30 dark:hover:bg-slate-800/30 cursor-pointer transition-colors"
                            >
                              <img src={post.coverImage} className="w-10 h-10 object-cover rounded-lg shrink-0" />
                              <div className="overflow-hidden">
                                <h5 className="text-xs font-semibold text-slate-800 dark:text-slate-200 line-clamp-1">{post.title}</h5>
                                <p className="text-[10px] text-slate-400 mt-0.5">{post.readTime}</p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Notifications Toggle */}
            <div className="relative">
              <button
                onClick={() => {
                  setNotifDropdownOpen(!notifDropdownOpen);
                  setBookmarksOpen(false);
                  setProfileOpen(false);
                  if (!notifDropdownOpen) onMarkNotificationsRead();
                }}
                className={`p-2.5 rounded-xl hover:bg-slate-200/50 dark:hover:bg-slate-800/50 text-slate-500 hover:text-slate-800 dark:text-slate-300 dark:hover:text-white transition-colors relative cursor-pointer ${
                  notifDropdownOpen ? 'bg-slate-200/50 dark:bg-slate-800/50' : ''
                }`}
                title="Notifications"
              >
                <Bell className="w-5 h-5" />
                {unreadNotifs > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-brand-pink rounded-full animate-ping" />
                )}
              </button>

              {/* Notifications Dropdown */}
              <AnimatePresence>
                {notifDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-3 w-80 glass border border-slate-200/60 dark:border-slate-800/40 rounded-2xl p-4 shadow-xl z-50 text-left"
                  >
                    <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white flex items-center gap-1.5 mb-3">
                      <Bell className="w-4 h-4 text-brand-pink" /> Notifications
                    </h4>
                    {notifications.length === 0 ? (
                      <p className="text-xs text-slate-400 py-3 text-center">No notifications yet.</p>
                    ) : (
                      <div className="flex flex-col gap-2 max-h-60 overflow-y-auto">
                        {notifications.map(n => (
                          <div
                            key={n.id}
                            className={`p-2.5 rounded-xl text-xs transition-colors ${
                              n.read ? 'opacity-70 hover:opacity-100' : 'bg-slate-200/30 dark:bg-slate-800/30 font-medium'
                            }`}
                          >
                            <div className="flex items-start justify-between">
                              <div>
                                {n.type === 'like' && (
                                  <p className="text-slate-800 dark:text-slate-200">
                                    ❤️ <strong className="text-slate-900 dark:text-white">{n.fromUser}</strong> liked your post <em>"{n.postTitle}"</em>
                                  </p>
                                )}
                                {n.type === 'comment' && (
                                  <p className="text-slate-800 dark:text-slate-200">
                                    💬 <strong className="text-slate-900 dark:text-white">{n.fromUser}</strong> commented on your post <em>"{n.postTitle}"</em>
                                  </p>
                                )}
                                {n.type === 'system' && (
                                  <p className="text-slate-800 dark:text-slate-200">⚙️ {n.text}</p>
                                )}
                                <span className="text-[10px] text-slate-400 block mt-1">{n.time}</span>
                              </div>
                              {!n.read && <span className="w-2 h-2 rounded-full bg-brand-purple shrink-0 mt-1" />}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setProfileOpen(!profileOpen);
                  setBookmarksOpen(false);
                  setNotifDropdownOpen(false);
                }}
                className="w-10 h-10 rounded-full overflow-hidden border border-slate-200 dark:border-slate-800/80 cursor-pointer shadow-sm hover:scale-105 transition-transform"
              >
                <img src={activeUser.avatar} alt={activeUser.name} className="w-full h-full object-cover" />
              </button>

              <AnimatePresence>
                {profileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-3 w-56 glass border border-slate-200/60 dark:border-slate-800/40 rounded-2xl p-2.5 shadow-xl z-50 text-left"
                  >
                    <div className="p-3 border-b border-slate-200/60 dark:border-slate-800/30">
                      <p className="font-semibold text-xs text-slate-900 dark:text-white leading-none mb-1">{activeUser.name}</p>
                      <p className="text-[10px] text-slate-400">@{activeUser.username}</p>
                      <span className="inline-block mt-2 px-2 py-0.5 rounded bg-brand-purple/10 border border-brand-purple/20 text-[9px] font-bold uppercase tracking-wider text-brand-purple">
                        {activeUser.role}
                      </span>
                    </div>
                    <div className="flex flex-col gap-1 mt-2">
                      <button
                        onClick={() => {
                          onSelectPage('profile', activeUser.id);
                          setProfileOpen(false);
                        }}
                        className="w-full p-2 text-xs font-semibold text-slate-700 hover:text-brand-purple dark:text-slate-300 dark:hover:text-white hover:bg-slate-200/30 dark:hover:bg-slate-800/30 rounded-lg flex items-center gap-2 cursor-pointer transition-colors"
                      >
                        <User className="w-4 h-4" /> My Profile
                      </button>
                      <button
                        onClick={onLogout}
                        className="w-full p-2 text-xs font-semibold text-rose-600 hover:bg-rose-500/10 rounded-lg flex items-center gap-2 cursor-pointer transition-colors"
                      >
                        <LogOut className="w-4 h-4" /> Sign Out
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>

          {/* Mobile hamburger menu */}
          <div className="md:hidden flex items-center gap-3">
            {/* Search Button */}
            <button onClick={() => setSearchOpen(true)} className="p-2 text-slate-500 dark:text-slate-300">
              <Search className="w-5 h-5" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl hover:bg-slate-200/50 dark:hover:bg-slate-800/50 text-slate-500 dark:text-slate-300 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>

        {/* Mobile Navigation Dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white dark:bg-[#07070c] border-b border-slate-200 dark:border-slate-800/50 w-full overflow-hidden text-left"
            >
              <div className="p-4 flex flex-col gap-4">
                <button
                  onClick={() => {
                    onSelectPage('feed');
                    setMobileMenuOpen(false);
                  }}
                  className="text-sm font-bold text-slate-800 dark:text-slate-200 py-1"
                >
                  Explore Feed
                </button>
                <button
                  onClick={() => {
                    onSelectPage('dashboard');
                    setMobileMenuOpen(false);
                  }}
                  className="text-sm font-bold text-slate-800 dark:text-slate-200 py-1"
                >
                  Writer Space
                </button>
                {activeUser.role === 'admin' && (
                  <button
                    onClick={() => {
                      onSelectPage('admin');
                      setMobileMenuOpen(false);
                    }}
                    className="text-sm font-bold text-slate-800 dark:text-slate-200 py-1"
                  >
                    Control Panel
                  </button>
                )}
                
                <div className="h-px bg-slate-200 dark:bg-slate-800 my-2" />
                
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400">Current Theme</span>
                  <button onClick={toggleTheme} className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-white flex gap-2 text-xs font-semibold items-center">
                    {theme === 'dark' ? <><Sun className="w-4 h-4" /> Light Mode</> : <><Moon className="w-4 h-4" /> Dark Mode</>}
                  </button>
                </div>
                
                <div className="flex items-center gap-3 mt-4 p-2 bg-slate-100 dark:bg-slate-800/40 rounded-xl">
                  <img src={activeUser.avatar} className="w-8 h-8 rounded-full" />
                  <div>
                    <p className="text-xs font-bold text-slate-800 dark:text-slate-200 leading-none">{activeUser.name}</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">@{activeUser.username}</p>
                  </div>
                  <button onClick={onLogout} className="ml-auto p-2 text-rose-500 rounded-lg hover:bg-rose-500/10">
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Global Interactive Search Modal Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-60 bg-slate-950/80 backdrop-blur-sm flex items-start justify-center p-4 pt-20"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, y: -20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: -20 }}
              className="w-full max-w-xl glass border border-slate-200/50 dark:border-slate-800/50 rounded-3xl p-6 shadow-2xl z-70 text-left"
              onClick={(e) => e.stopPropagation()}
            >
              <form onSubmit={handleSearchSubmit} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Type to search article titles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 bg-white/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl px-5 py-3 focus:ring-2 focus:ring-brand-purple focus:outline-none dark:text-white text-base font-semibold"
                  autoFocus
                />
                <button
                  type="submit"
                  className="px-5 py-3 bg-brand-purple hover:bg-brand-purple-dark text-white rounded-2xl font-bold flex items-center gap-1.5 shadow-md transition-all active:scale-95"
                >
                  Search
                </button>
              </form>

              {/* Real-time search suggestions */}
              {searchQuery.trim() && (
                <div className="mt-4 border-t border-slate-200/50 dark:border-slate-800/40 pt-4">
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Live Match Results ({filteredSearchPosts.length})</h4>
                  {filteredSearchPosts.length === 0 ? (
                    <p className="text-xs text-slate-400 py-2">No matching titles found.</p>
                  ) : (
                    <div className="flex flex-col gap-2 max-h-60 overflow-y-auto">
                      {filteredSearchPosts.map(p => (
                        <div
                          key={p.id}
                          onClick={() => {
                            onSelectPage('blog-detail', p.id);
                            setSearchOpen(false);
                            setSearchQuery('');
                          }}
                          className="flex items-center justify-between p-3 rounded-xl hover:bg-brand-purple/10 dark:hover:bg-brand-purple/20 cursor-pointer transition-colors border border-transparent hover:border-brand-purple/20"
                        >
                          <div className="overflow-hidden">
                            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 line-clamp-1">{p.title}</p>
                            <span className="text-[10px] text-brand-purple font-medium uppercase">{p.category}</span>
                          </div>
                          <ArrowRight className="w-4 h-4 text-brand-purple opacity-0 group-hover:opacity-100 transition-opacity shrink-0 ml-2" />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
