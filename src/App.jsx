import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Sun, Moon, Shield, Laptop, ArrowRight, CornerRightDown } from 'lucide-react';

import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ToastContainer } from './components/Toast';

// Pages
import LandingPage from './pages/LandingPage';
import BlogFeed from './pages/BlogFeed';
import SingleBlog from './pages/SingleBlog';
import UserDashboard from './pages/Dashboard';
import BlogEditor from './pages/BlogEditor';
import ProfilePage from './pages/ProfilePage';
import AdminPanel from './pages/AdminPanel';
import AuthPage from './pages/AuthPage';

// Database utilities
import { getDBData, saveDBData, initializeDatabase } from './data/mockData';

export default function App() {
  // Initialize mock DB
  useEffect(() => {
    initializeDatabase();
  }, []);

  // Theme state
  const [theme, setTheme] = useState(() => {
    if (localStorage.getItem('blogsphere_theme')) {
      return localStorage.getItem('blogsphere_theme');
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  // Sync theme class with HTML
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('blogsphere_theme', theme);
  }, [theme]);

  // Core global data states loaded from localStorage
  const [users, setUsers] = useState(() => getDBData('blogsphere_users') || []);
  const [posts, setPosts] = useState(() => getDBData('blogsphere_posts') || []);
  const [notifications, setNotifications] = useState(() => getDBData('blogsphere_notifications') || []);
  const [bookmarks, setBookmarks] = useState(() => getDBData('blogsphere_bookmarks') || []);
  
  // Active User defaults to Sarah Jenkins (Author) for instantaneous premium dashboard rendering
  const [activeUser, setActiveUser] = useState(() => {
    const list = getDBData('blogsphere_users') || [];
    return list.find(u => u.role === 'author') || list[0];
  });

  // Routing states
  const [currentPage, setCurrentPage] = useState('landing');
  const [selectedPostId, setSelectedPostId] = useState(null);
  const [selectedProfileId, setSelectedProfileId] = useState(null);
  const [editingPostId, setEditingPostId] = useState(null);
  const [filterParams, setFilterParams] = useState({});

  // Toast notifications array
  const [toasts, setToasts] = useState([]);

  // Floating Control Center Toggle
  const [controlCenterOpen, setControlCenterOpen] = useState(false);

  // Sync database state changes to localStorage
  useEffect(() => {
    saveDBData('blogsphere_users', users);
  }, [users]);

  useEffect(() => {
    saveDBData('blogsphere_posts', posts);
  }, [posts]);

  useEffect(() => {
    saveDBData('blogsphere_notifications', notifications);
  }, [notifications]);

  useEffect(() => {
    saveDBData('blogsphere_bookmarks', bookmarks);
  }, [bookmarks]);

  // Toast actions
  const addToast = ({ type = 'info', title, message }) => {
    const id = `toast-${Date.now()}`;
    setToasts(prev => [...prev, { id, type, title, message }]);
    setTimeout(() => removeToast(id), 5000);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Navigations wrapper
  const handleSelectPage = (page, params = null) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setControlCenterOpen(false);

    if (page === 'blog-detail' && typeof params === 'string') {
      setSelectedPostId(params);
      
      // Increment views count in state
      setPosts(prev => prev.map(p => {
        if (p.id === params) {
          return { ...p, views: (p.views || 0) + 1 };
        }
        return p;
      }));
    }

    if (page === 'profile' && typeof params === 'string') {
      setSelectedProfileId(params);
    }

    if (page === 'editor') {
      setEditingPostId(params); // could be postId to edit, or null for new post
    }

    if (page === 'feed' && params) {
      setFilterParams(params); // e.g. { category: 'tech' } or { search: 'query' }
    } else {
      setFilterParams({});
    }
  };

  // Upvote/Like Post action
  const handleLikePost = (postId) => {
    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        const alreadyLiked = false; // simple toggle mock or stack
        const likesDelta = 1;
        
        addToast({
          type: 'success',
          title: 'Article Appreciated',
          message: `You approved "${p.title.substring(0, 25)}..."!`
        });

        // Trigger notification if liker is not author
        if (p.authorId !== activeUser.id) {
          const newNotif = {
            id: `n-${Date.now()}`,
            type: 'like',
            fromUser: activeUser.name,
            postTitle: p.title,
            read: false,
            time: 'Just now'
          };
          setNotifications(nPrev => [newNotif, ...nPrev]);
        }

        return { ...p, likes: p.likes + likesDelta };
      }
      return p;
    }));
  };

  // Bookmarking toggle
  const handleBookmarkToggle = (postId) => {
    const isBookmarked = bookmarks.includes(postId);
    let updated = [];
    if (isBookmarked) {
      updated = bookmarks.filter(id => id !== postId);
      addToast({ type: 'info', title: 'Bookmark Removed', message: 'Article removed from your saved list.' });
    } else {
      updated = [...bookmarks, postId];
      addToast({ type: 'success', title: 'Article Bookmarked', message: 'Article saved securely to your bookmarks tray.' });
    }
    setBookmarks(updated);
  };

  // Manage comments updates
  const handleUpdateComments = (postId, updatedComments) => {
    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        // Trigger notification if comment poster is not author
        const lastComment = updatedComments[0];
        if (lastComment && p.authorId !== activeUser.id) {
          const newNotif = {
            id: `n-${Date.now()}`,
            type: 'comment',
            fromUser: activeUser.name,
            postTitle: p.title,
            read: false,
            time: 'Just now'
          };
          setNotifications(nPrev => [newNotif, ...nPrev]);
        }

        return {
          ...p,
          comments: updatedComments,
          commentsCount: updatedComments.length
        };
      }
      return p;
    }));
  };

  // Save new post / edited post
  const handleSavePost = (postPayload) => {
    const postExists = posts.some(p => p.id === postPayload.id);
    if (postExists) {
      setPosts(prev => prev.map(p => p.id === postPayload.id ? postPayload : p));
    } else {
      setPosts(prev => [postPayload, ...prev]);
    }
  };

  // Delete post
  const handleDeletePost = (postId) => {
    setPosts(prev => prev.filter(p => p.id !== postId));
  };

  // Moderation action
  const handleModeratePost = (postId, status) => {
    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        return { ...p, status };
      }
      return p;
    }));
  };

  // Delete user
  const handleDeleteUser = (userId) => {
    setUsers(prev => prev.filter(u => u.id !== userId));
  };

  // Switch role profiles
  const handleSwitchRole = (role) => {
    const targetUser = users.find(u => u.role === role) || users[0];
    setActiveUser(targetUser);
    addToast({
      type: 'info',
      title: 'Active Persona Toggled',
      message: `You are now operating as ${targetUser.name} (${targetUser.role.toUpperCase()}).`
    });
    handleSelectPage('landing');
  };

  return (
    <div className="flex flex-col min-h-screen relative">
      
      {/* 1. Glass Navbar */}
      <Navbar
        currentPage={currentPage}
        activeUser={activeUser}
        theme={theme}
        toggleTheme={() => setTheme(prev => prev === 'dark' ? 'light' : 'dark')}
        bookmarks={bookmarks}
        posts={posts}
        notifications={notifications}
        onSelectPage={handleSelectPage}
        onClearBookmarks={() => { setBookmarks([]); addToast({ type: 'info', title: 'Bookmarks Wiped', message: 'Cleared all bookmarked articles.' }); }}
        onMarkNotificationsRead={() => setNotifications(prev => prev.map(n => ({ ...n, read: true })))}
        onLogout={() => {
          setActiveUser(users.find(u => u.role === 'user') || users[0]);
          addToast({ type: 'info', title: 'Sign Out Completed', message: 'Logged out. Toggled role to standard User.' });
          handleSelectPage('landing');
        }}
      />

      {/* 2. Main Page Render with Framer Motion transitions */}
      <div className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage + (selectedPostId || '') + (selectedProfileId || '') + (editingPostId || '')}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
          >
            {currentPage === 'landing' && (
              <LandingPage
                posts={posts}
                users={users}
                bookmarks={bookmarks}
                onBookmarkToggle={handleBookmarkToggle}
                onLike={handleLikePost}
                onSelectPage={handleSelectPage}
              />
            )}
            {currentPage === 'feed' && (
              <BlogFeed
                posts={posts}
                users={users}
                bookmarks={bookmarks}
                onBookmarkToggle={handleBookmarkToggle}
                onLike={handleLikePost}
                onSelectPage={handleSelectPage}
                filterParams={filterParams}
              />
            )}
            {currentPage === 'blog-detail' && (
              <SingleBlog
                postId={selectedPostId}
                posts={posts}
                users={users}
                bookmarks={bookmarks}
                activeUser={activeUser}
                onBookmarkToggle={handleBookmarkToggle}
                onLike={handleLikePost}
                onUpdateComments={handleUpdateComments}
                onSelectPage={handleSelectPage}
                addToast={addToast}
              />
            )}
            {currentPage === 'dashboard' && (
              <UserDashboard
                posts={posts}
                users={users}
                activeUser={activeUser}
                onSelectPage={handleSelectPage}
                onDeletePost={handleDeletePost}
                addToast={addToast}
              />
            )}
            {currentPage === 'editor' && (
              <BlogEditor
                editPostId={editingPostId}
                posts={posts}
                activeUser={activeUser}
                onSavePost={handleSavePost}
                onSelectPage={handleSelectPage}
                addToast={addToast}
              />
            )}
            {currentPage === 'profile' && (
              <ProfilePage
                userId={selectedProfileId}
                posts={posts}
                users={users}
                bookmarks={bookmarks}
                activeUser={activeUser}
                onBookmarkToggle={handleBookmarkToggle}
                onLike={handleLikePost}
                onSelectPage={handleSelectPage}
              />
            )}
            {currentPage === 'admin' && (
              <AdminPanel
                posts={posts}
                users={users}
                activeUser={activeUser}
                onModeratePost={handleModeratePost}
                onDeleteUser={handleDeleteUser}
                onDeletePost={handleDeletePost}
                addToast={addToast}
              />
            )}
            {currentPage === 'auth' && (
              <AuthPage
                onLoginSuccess={(usr) => {
                  // Add user if new, then set active
                  if (!users.some(u => u.id === usr.id)) {
                    setUsers(prev => [...prev, usr]);
                  }
                  setActiveUser(usr);
                  handleSelectPage('dashboard');
                }}
                addToast={addToast}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 3. SaaS Footer */}
      <Footer onSelectPage={handleSelectPage} />

      {/* 4. Custom Toast Notifications */}
      <ToastContainer toasts={toasts} removeToast={removeToast} />

      {/* 5. FLOATING DEMO CONTROL CENTER */}
      <div className="fixed bottom-6 right-6 z-60 text-left">
        <button
          onClick={() => setControlCenterOpen(!controlCenterOpen)}
          className="w-12 h-12 rounded-full bg-gradient-to-r from-brand-purple to-brand-blue hover:from-brand-purple-dark hover:to-brand-blue flex items-center justify-center text-white shadow-lg cyber-glow-purple cursor-pointer transition-transform hover:scale-110"
          title="Demo Options Panel"
        >
          <motion.div
            animate={{ rotate: controlCenterOpen ? 180 : 0 }}
            transition={{ type: 'spring', stiffness: 200 }}
          >
            {controlCenterOpen ? <Sun className="w-5 h-5" /> : <Shield className="w-5 h-5" />}
          </motion.div>
        </button>

        <AnimatePresence>
          {controlCenterOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 15 }}
              className="absolute right-0 bottom-14 w-80 glass border border-slate-200/60 dark:border-slate-800/40 rounded-3xl p-5 shadow-2xl z-70"
            >
              <div className="flex items-center gap-2 pb-3 border-b border-slate-200/60 dark:border-slate-800/30 mb-4">
                <div className="w-6 h-6 rounded-lg bg-brand-purple flex items-center justify-center text-white text-[10px] font-black">
                  ⚙️
                </div>
                <h4 className="font-display font-black text-xs text-slate-900 dark:text-white uppercase tracking-wider">
                  Demo Control Center
                </h4>
              </div>

              {/* Theme & Profile Toggles */}
              <div className="flex flex-col gap-4 text-xs font-semibold">
                
                {/* 1. Theme Toggle */}
                <div>
                  <label className="block text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Theme Palette</label>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setTheme('light')}
                      className={`flex-1 py-2 bg-slate-100 dark:bg-slate-900 border rounded-xl flex items-center justify-center gap-1 cursor-pointer transition-colors ${
                        theme === 'light' ? 'border-brand-purple text-brand-purple font-extrabold' : 'border-transparent text-slate-500'
                      }`}
                    >
                      <Sun className="w-3.5 h-3.5" /> Light Pastel
                    </button>
                    <button
                      onClick={() => setTheme('dark')}
                      className={`flex-1 py-2 bg-slate-100 dark:bg-slate-900 border rounded-xl flex items-center justify-center gap-1 cursor-pointer transition-colors ${
                        theme === 'dark' ? 'border-brand-purple text-brand-purple font-extrabold' : 'border-transparent text-slate-500'
                      }`}
                    >
                      <Moon className="w-3.5 h-3.5" /> Dark Cyber
                    </button>
                  </div>
                </div>

                {/* 2. Persona Role Toggles */}
                <div>
                  <label className="block text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Persona Access Levels</label>
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={() => handleSwitchRole('author')}
                      className={`w-full py-2 bg-slate-105 border rounded-xl text-left px-3.5 flex items-center justify-between cursor-pointer transition-colors ${
                        activeUser.role === 'author' ? 'bg-brand-purple/10 border-brand-purple text-brand-purple font-extrabold' : 'bg-slate-100 dark:bg-slate-900 border-transparent text-slate-500'
                      }`}
                    >
                      <span>Sarah Jenkins (Author)</span>
                      <span className="text-[9px] px-1.5 py-0.5 rounded bg-brand-purple/10 border border-brand-purple/20">Writer</span>
                    </button>
                    
                    <button
                      onClick={() => handleSwitchRole('admin')}
                      className={`w-full py-2 border rounded-xl text-left px-3.5 flex items-center justify-between cursor-pointer transition-colors ${
                        activeUser.role === 'admin' ? 'bg-brand-purple/10 border-brand-purple text-brand-purple font-extrabold' : 'bg-slate-100 dark:bg-slate-900 border-transparent text-slate-500'
                      }`}
                    >
                      <span>Elena Rostova (Admin)</span>
                      <span className="text-[9px] px-1.5 py-0.5 rounded bg-brand-purple/10 border border-brand-purple/20">Admin</span>
                    </button>

                    <button
                      onClick={() => handleSwitchRole('user')}
                      className={`w-full py-2 border rounded-xl text-left px-3.5 flex items-center justify-between cursor-pointer transition-colors ${
                        activeUser.role === 'user' ? 'bg-brand-purple/10 border-brand-purple text-brand-purple font-extrabold' : 'bg-slate-100 dark:bg-slate-900 border-transparent text-slate-500'
                      }`}
                    >
                      <span>Marcus Chen (Reader)</span>
                      <span className="text-[9px] px-1.5 py-0.5 rounded bg-brand-purple/10 border border-brand-purple/20">Reader</span>
                    </button>
                  </div>
                </div>

                {/* 3. Page Quick Jump */}
                <div>
                  <label className="block text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Direct Route Jumps (8 Pages)</label>
                  <div className="grid grid-cols-2 gap-1.5">
                    {[
                      { name: '1. Landing', id: 'landing' },
                      { name: '2. Explore Feed', id: 'feed' },
                      { name: '3. Auth Screen', id: 'auth' },
                      { name: '4. Writer Dash', id: 'dashboard' },
                      { name: '5. MD Editor', id: 'editor' },
                      { name: '6. Article Read', id: 'blog-detail', param: 'post-1' },
                      { name: '7. Profile Page', id: 'profile', param: 'user-1' },
                      { name: '8. Admin Panel', id: 'admin' }
                    ].map((pg, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSelectPage(pg.id, pg.param)}
                        className={`py-1.5 px-2 bg-slate-100/50 hover:bg-slate-200 dark:bg-slate-950 dark:hover:bg-slate-800 text-[10px] rounded-lg text-left truncate flex items-center justify-between cursor-pointer border transition-colors ${
                          currentPage === pg.id ? 'border-brand-purple text-brand-purple font-black' : 'border-transparent text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        {pg.name}
                      </button>
                    ))}
                  </div>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}
