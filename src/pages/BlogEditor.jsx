import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, FileText, Heading, Bold, Italic, Code, Quote, List, Eye, Save, Cloud, Check } from 'lucide-react';

export default function BlogEditor({ editPostId, posts = [], activeUser, onSavePost, onSelectPage, addToast }) {
  const isEditMode = !!editPostId;
  const existingPost = isEditMode ? posts.find(p => p.id === editPostId) : null;

  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('tech');
  const [tagsInput, setTagsInput] = useState('');
  const [coverImage, setCoverImage] = useState('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80');
  const [isPreview, setIsPreview] = useState(false);
  const [autoSavedTime, setAutoSavedTime] = useState('');
  const [isAutoSaving, setIsAutoSaving] = useState(false);

  // Initialize form if in edit mode
  useEffect(() => {
    if (isEditMode && existingPost) {
      setTitle(existingPost.title);
      setSummary(existingPost.summary);
      setContent(existingPost.content);
      setCategory(existingPost.category);
      setTagsInput(existingPost.tags.join(', '));
      setCoverImage(existingPost.coverImage);
    }
  }, [editPostId, existingPost, isEditMode]);

  // Simulate auto-save
  useEffect(() => {
    if (!title && !content) return;
    
    setIsAutoSaving(true);
    const saveTimer = setTimeout(() => {
      const time = new Date().toLocaleTimeString();
      setAutoSavedTime(time);
      setIsAutoSaving(false);
    }, 1500);

    return () => clearTimeout(saveTimer);
  }, [title, summary, content, category, tagsInput, coverImage]);

  // Editor styling helpers
  const insertMarkdown = (syntax) => {
    const textarea = document.getElementById('editor-textarea');
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = textarea.value;
    const before = text.substring(0, start);
    const after = text.substring(end, text.length);
    const selected = text.substring(start, end) || 'text';

    let replacement = '';
    if (syntax === 'bold') replacement = `**${selected}**`;
    else if (syntax === 'italic') replacement = `*${selected}*`;
    else if (syntax === 'code') replacement = `\`\`\`javascript\n${selected}\n\`\`\``;
    else if (syntax === 'quote') replacement = `\n> "${selected}"\n`;
    else if (syntax === 'heading') replacement = `\n## ${selected}\n`;
    else if (syntax === 'list') replacement = `\n- ${selected}\n`;

    setContent(before + replacement + after);
    
    // Focus back
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + replacement.length, start + replacement.length);
    }, 50);
  };

  const handlePublish = (status = 'published') => {
    if (!title.trim() || !content.trim() || !summary.trim()) {
      addToast({ type: 'warning', title: 'Underspecified Fields', message: 'Title, summary, and article body are required.' });
      return;
    }

    const tagsArray = tagsInput
      .split(',')
      .map(t => t.trim())
      .filter(t => t.length > 0);

    const postPayload = {
      id: isEditMode ? editPostId : `post-${Date.now()}`,
      title,
      summary,
      content,
      category,
      tags: tagsArray.length > 0 ? tagsArray : ['General'],
      coverImage,
      authorId: isEditMode ? existingPost.authorId : activeUser.id,
      publishedAt: isEditMode ? existingPost.publishedAt : new Date().toISOString(),
      status: status, // published or draft
      likes: isEditMode ? existingPost.likes : 0,
      bookmarks: isEditMode ? existingPost.bookmarks : 0,
      views: isEditMode ? existingPost.views : 25, // default initial views
      readTime: `${Math.max(1, Math.round(content.split(' ').length / 180))} min read`
    };

    onSavePost(postPayload);
    addToast({
      type: 'success',
      title: status === 'published' ? 'Article Live!' : 'Draft Preserved',
      message: status === 'published' ? 'Your technical deep-dive was successfully published!' : 'Your draft was saved safely to your dashboard.'
    });
    onSelectPage('dashboard');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 pt-28 pb-16 text-left flex flex-col gap-6">
      
      {/* Editor Header Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="font-display font-black text-2xl md:text-3xl text-slate-900 dark:text-white flex items-center gap-2">
            {isEditMode ? 'Refine Story' : 'Draft New Masterpiece'} <Sparkles className="w-5 h-5 text-brand-purple" />
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Write clean markdown articles. Real-time updates auto-save your edits to browser state.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex gap-2.5 w-full sm:w-auto justify-end">
          <button
            onClick={() => setIsPreview(!isPreview)}
            className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <Eye className="w-4 h-4" /> {isPreview ? 'Toggle Editor' : 'Toggle Live Preview'}
          </button>
          
          <button
            onClick={() => handlePublish('draft')}
            className="px-4 py-2.5 bg-white hover:bg-slate-50 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-350 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-bold cursor-pointer"
          >
            Save Draft
          </button>
          
          <button
            onClick={() => handlePublish('published')}
            className="px-5 py-2.5 bg-brand-purple hover:bg-brand-purple-dark text-white rounded-xl text-xs font-bold shadow-md shadow-purple-500/10 cursor-pointer"
          >
            Publish Article
          </button>
        </div>
      </div>

      {/* Editor Body */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Write Inputs Area (Hidden during pure preview mode on mobile, but great side-by-side on desktop!) */}
        <div className={`flex flex-col gap-5 ${isPreview ? 'hidden lg:flex' : 'flex'}`}>
          <div className="glass p-5 rounded-3xl border border-slate-200/50 dark:border-slate-800/40 flex flex-col gap-4">
            
            {/* Title Input */}
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Article Title</label>
              <input
                type="text"
                placeholder="The Future of CSS Grid layouts..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 rounded-xl px-4 py-3 focus:ring-2 focus:ring-brand-purple focus:outline-none dark:text-white text-xs font-semibold"
              />
            </div>

            {/* Category / Cover */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 rounded-xl px-4 py-3 focus:ring-2 focus:ring-brand-purple focus:outline-none dark:text-white text-xs font-bold"
                >
                  <option value="tech">Technology</option>
                  <option value="design">Design & UX</option>
                  <option value="ai">Artificial Intelligence</option>
                  <option value="programming">Programming</option>
                  <option value="career">Career & SaaS</option>
                </select>
              </div>
              
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Cover Image URL</label>
                <input
                  type="text"
                  placeholder="https://unsplash.com/..."
                  value={coverImage}
                  onChange={(e) => setCoverImage(e.target.value)}
                  className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 rounded-xl px-4 py-3 focus:ring-2 focus:ring-brand-purple focus:outline-none dark:text-white text-xs font-semibold"
                />
              </div>
            </div>

            {/* Summary */}
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Article Brief Summary</label>
              <textarea
                placeholder="Provide a compelling 2-sentence summary explaining why recruiters should read this..."
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                rows="2"
                className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 rounded-xl p-4 focus:ring-2 focus:ring-brand-purple focus:outline-none dark:text-white text-xs font-semibold resize-none"
              />
            </div>

            {/* Tags */}
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Tags (comma separated)</label>
              <input
                type="text"
                placeholder="CSS, WebDev, Tailwind, React"
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
                className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 rounded-xl px-4 py-3 focus:ring-2 focus:ring-brand-purple focus:outline-none dark:text-white text-xs font-semibold"
              />
            </div>

          </div>

          {/* Text Editor Box */}
          <div className="glass p-5 rounded-3xl border border-slate-200/50 dark:border-slate-800/40 flex-1 flex flex-col gap-3 min-h-[300px]">
            {/* Formatting Toolbar */}
            <div className="flex flex-wrap items-center gap-1.5 pb-3 border-b border-slate-200/60 dark:border-slate-800/30">
              <button onClick={() => insertMarkdown('heading')} className="p-2 hover:bg-slate-200/55 dark:hover:bg-slate-800 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white cursor-pointer" title="Header"><Heading className="w-4 h-4" /></button>
              <button onClick={() => insertMarkdown('bold')} className="p-2 hover:bg-slate-200/55 dark:hover:bg-slate-800 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white cursor-pointer" title="Bold"><Bold className="w-4 h-4" /></button>
              <button onClick={() => insertMarkdown('italic')} className="p-2 hover:bg-slate-200/55 dark:hover:bg-slate-800 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white cursor-pointer" title="Italics"><Italic className="w-4 h-4" /></button>
              <button onClick={() => insertMarkdown('code')} className="p-2 hover:bg-slate-200/55 dark:hover:bg-slate-800 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white cursor-pointer" title="Code block"><Code className="w-4 h-4" /></button>
              <button onClick={() => insertMarkdown('quote')} className="p-2 hover:bg-slate-200/55 dark:hover:bg-slate-800 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white cursor-pointer" title="Blockquote"><Quote className="w-4 h-4" /></button>
              <button onClick={() => insertMarkdown('list')} className="p-2 hover:bg-slate-200/55 dark:hover:bg-slate-800 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white cursor-pointer" title="Checklist"><List className="w-4 h-4" /></button>

              {/* Saved Status Indicator */}
              <div className="ml-auto flex items-center gap-1.5 text-[10px] text-slate-400 font-bold">
                {isAutoSaving ? (
                  <><Cloud className="w-3.5 h-3.5 animate-bounce text-brand-purple" /> Saving...</>
                ) : autoSavedTime ? (
                  <><Check className="w-3.5 h-3.5 text-emerald-500" /> Draft Saved {autoSavedTime}</>
                ) : null}
              </div>
            </div>

            {/* Textarea */}
            <textarea
              id="editor-textarea"
              placeholder="Start drafting your article using Markdown here..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="flex-1 w-full bg-transparent border-none focus:outline-none dark:text-white text-sm font-semibold leading-relaxed resize-none min-h-[250px]"
            />
          </div>

        </div>

        {/* Live Preview Column */}
        <div className={`flex flex-col gap-5 ${!isPreview ? 'hidden lg:flex opacity-70' : 'flex'}`}>
          <div className="glass p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/40 flex-1 flex flex-col min-h-[500px]">
            <div className="pb-3 border-b border-slate-200/60 dark:border-slate-800/30 mb-4 flex justify-between items-center">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-brand-purple" /> Visual Live Preview Mode
              </span>
              <span className="px-2 py-0.5 rounded bg-brand-purple/10 border border-brand-purple/20 text-[9px] font-bold text-brand-purple uppercase">
                Active Render
              </span>
            </div>

            {/* Rendered Preview Block */}
            <div className="overflow-y-auto max-h-[600px] text-left pr-2">
              {coverImage && (
                <div className="aspect-[21/9] w-full rounded-2xl overflow-hidden mb-6 border border-slate-200/30">
                  <img src={coverImage} className="w-full h-full object-cover" alt="Article banner preview" />
                </div>
              )}
              
              <h1 className="font-display font-black text-2xl sm:text-3xl text-slate-900 dark:text-white mb-4">
                {title || 'Article Title Placeholder'}
              </h1>

              <div className="flex gap-2 items-center text-xs text-slate-500 mb-6 font-semibold">
                <span className="uppercase text-brand-purple">{category}</span>
                <span>•</span>
                <span>Just now</span>
              </div>

              {content ? (
                <div
                  className="prose dark:prose-invert text-sm leading-relaxed max-w-none text-slate-700 dark:text-slate-350"
                  dangerouslySetInnerHTML={{ __html: content.replace(/\n\n/g, '<p></p>').replace(/\n/g, '<br/>') }}
                />
              ) : (
                <p className="text-slate-400 italic text-xs">Write markdown in the left panel to preview it live here.</p>
              )}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
