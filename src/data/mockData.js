// Initial Mock Data for BlogSphere Platform

export const INITIAL_CATEGORIES = [
  { id: 'tech', name: 'Technology', count: 12, color: 'from-blue-500 to-cyan-500', icon: 'Cpu' },
  { id: 'design', name: 'Design & UX', count: 8, color: 'from-purple-500 to-pink-500', icon: 'Palette' },
  { id: 'ai', name: 'Artificial Intelligence', count: 15, color: 'from-violet-600 to-indigo-600', icon: 'Sparkles' },
  { id: 'programming', name: 'Programming', count: 22, color: 'from-emerald-500 to-teal-500', icon: 'Code' },
  { id: 'career', name: 'Career & SaaS', count: 6, color: 'from-amber-500 to-orange-500', icon: 'Briefcase' }
];

export const INITIAL_USERS = [
  {
    id: 'user-1',
    name: 'Sarah Jenkins',
    username: 'sarah_codes',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    role: 'author',
    bio: 'Senior UX Architect & Tech Writer. Exploring the intersection of human psychology and software design.',
    followers: 1420,
    following: 382,
    blogsCount: 6,
    socials: { twitter: 'sarah_codes', github: 'sarahj', website: 'sarahcodes.dev' }
  },
  {
    id: 'user-2',
    name: 'Alex Rivera',
    username: 'alex_rivera',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    role: 'author',
    bio: 'Full Stack Engineer & AI Enthusiast. Building tools that empower developers worldwide.',
    followers: 890,
    following: 245,
    blogsCount: 4,
    socials: { twitter: 'alexrivera_dev', github: 'arivera', website: 'alexrivera.io' }
  },
  {
    id: 'user-3',
    name: 'Elena Rostova',
    username: 'elena_r',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80',
    role: 'admin',
    bio: 'Lead Operations & Platform Moderator at BlogSphere. Keeping the platform safe, inclusive, and modern.',
    followers: 2300,
    following: 110,
    blogsCount: 2,
    socials: { twitter: 'elena_admin', website: 'blogsphere.com' }
  },
  {
    id: 'user-4',
    name: 'Marcus Chen',
    username: 'marcus_dev',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    role: 'user',
    bio: 'Junior Developer seeking mentorship, learning React and Next.js. Lover of CSS animations.',
    followers: 45,
    following: 180,
    blogsCount: 0,
    socials: { github: 'marcusdev' }
  }
];

export const INITIAL_POSTS = [
  {
    id: 'post-1',
    title: 'The Future of UI Design: Glassmorphism, 3D Elements, and Cyber-Neon Aesthetics',
    slug: 'future-of-ui-design',
    summary: 'Explore how premium SaaS interfaces are shifting from flat minimal grids to lush gradients, layered glass paneling, and tactile physical feedback.',
    content: `## The Evolution of Minimalist Layouts

For years, flat design reigned supreme. We stripped away gradients, shadows, and borders in the name of speed and mobile responsiveness. But flat design had a hidden cost: **visual boredom**. 

Today, we are witnessing a massive renaissance of details. Modern SaaS interfaces are embracing layered visual depth. Three key pillars are leading this charge:

1. **Glassmorphism**: Soft glass panels that overlay on top of vibrantly colored organic gradient spheres.
2. **Tactile Shadows**: Deep, ambient shadows that mimic natural light dispersion rather than a harsh black line.
3. **Cyber-Neon Accents**: Using bright purple, hot pink, and glowing cyan on pure pitch-black grids to direct user attention.

---

### Designing with Depth and Glassmorphism

To successfully implement a glassmorphic element, we don't just reduce the opacity of a white box. That creates a dull grey screen. Instead, we use three layered CSS properties:

\`\`\`css
.glass-panel {
  background: rgba(255, 255, 255, 0.45);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.25);
}
\`\`\`

By adding a semi-transparent border, we define the physical edge of the container, capturing light reflections exactly as real glass does. 

### Why Recruiters Care About Visual Polish

A platform that functions well but looks like an MVP will struggle to stand out in a sea of applicant portfolios. When you present an interface with rich glassmorphism, responsive micro-animations (like Framer Motion spring actions), and fully unified dark/light themes, you signal **excellence in execution**. You show that you don't just write functional code, you care about the **entire user journey**.

> "The details are not the details. They make the design." — Charles Eames

We will explore how to integrate these high-fidelity visual standards directly into React platforms, utilizing Tailwind's utility classes. Let's make something beautiful!`,
    coverImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    category: 'design',
    tags: ['UI Design', 'SaaS', 'Framer Motion', 'WebDev'],
    authorId: 'user-1',
    publishedAt: '2026-05-27T10:30:00Z',
    status: 'published', // published, draft, flagged
    likes: 342,
    bookmarks: 18,
    views: 1250,
    readTime: '4 min read',
    featured: true,
    isAIRecommended: false
  },
  {
    id: 'post-2',
    title: 'Architecting React 19 Applications with Modern State & Component Patterns',
    slug: 'architecting-react-19',
    summary: 'A deep-dive into compiler-driven architectures, new React Hooks, server-side data synchronization, and managing clean multi-role dashboard state.',
    content: `## A New Era for React

React 19 brings some of the most fundamental shifts in web development we've seen in a decade. With the introduction of the React Compiler, developer cognitive load is drastically reduced—no more manual memoization using \`useMemo\` and \`useCallback\`. 

But how do we structure highly interactive, local client-first prototypes to behave with the reliability of a full-scale database back-end?

### Component Architecture

In BlogSphere, we leverage a robust component separation model:
- **Global Provider Layout**: Manages general platform settings (theme, role, toast logs).
- **Core Presentational Components**: Cards, Badges, Modals, Footers.
- **Recursive Thread Engine**: A specialized subsystem capable of computing and nesting comments up to infinite levels.

Let's look at the structure of our state workflow:

\`\`\`javascript
const addReplyRecursive = (commentsList, parentId, newReply) => {
  return commentsList.map(comment => {
    if (comment.id === parentId) {
      return {
        ...comment,
        replies: [...comment.replies, newReply]
      };
    } else if (comment.replies && comment.replies.length > 0) {
      return {
        ...comment,
        replies: addReplyRecursive(comment.replies, parentId, newReply)
      };
    }
    return comment;
  });
};
\`\`\`

### Harnessing Local Storage for Ultimate Interactivity

To impress reviewers, mock applications shouldn't just contain static arrays. Clicking "Publish" in the Editor must immediately add the post to the Feed. Deleting a user in the Admin Dashboard must instantly sync throughout the application. 

By saving state changes directly to the browser's \`localStorage\`, we build a high-fidelity client-side environment that feels like a completed full-stack software application.`,
    coverImage: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=800&q=80',
    category: 'programming',
    tags: ['React', 'JavaScript', 'State Management', 'Architecture'],
    authorId: 'user-2',
    publishedAt: '2026-05-25T14:15:00Z',
    status: 'published',
    likes: 198,
    bookmarks: 32,
    views: 890,
    readTime: '6 min read',
    featured: true,
    isAIRecommended: true
  },
  {
    id: 'post-3',
    title: 'AI and Codebases: Navigating the Shift Towards Autonomous Coding Assistants',
    slug: 'ai-and-codebases-shift',
    summary: 'How agentic developer tools are changing software engineering and why UI/UX design is more important than ever for software projects.',
    content: `## The Rise of Autonomous Coding Agents

AI is no longer just autocomplete. Modern agents can analyze full folders, edit codebases across multiple files, maintain local documentation in markdown, and compile scripts synchronously. 

But with this massive influx of machine-authored code, **human product design and user interfaces are becoming the real differentiator**.

### The Value Shift

When writing code becomes cheap, the premium shifts towards:
1. **System Design & Integration**: Ensuring modules are reliable, component architectures are reusable, and performance is optimized.
2. **Exquisite UI/UX**: Providing users with emotional satisfaction, intuitive workflows, glassmorphic visual cues, and beautiful micro-animations.

We must build tools that make human-AI collaboration fluid and pleasant. On BlogSphere, we've designed an AI recommendation section that calculates similar content using tag matching vector approximations right in the browser!`,
    coverImage: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=800&q=80',
    category: 'ai',
    tags: ['AI', 'Tech Ethics', 'Software Engineering'],
    authorId: 'user-2',
    publishedAt: '2026-05-24T09:00:00Z',
    status: 'published',
    likes: 275,
    bookmarks: 41,
    views: 1100,
    readTime: '5 min read',
    featured: false,
    isAIRecommended: true
  },
  {
    id: 'post-4',
    title: 'SaaS Platform Monetization Strategies for Solo Developers in 2026',
    slug: 'saas-monetization-strategies',
    summary: 'A look at micro-transactions, token-based credits, dynamic paywalls, and building engaging developer newsletters.',
    content: `Building software is easier than ever, but building a sustainable business around it remains a massive challenge. 

In 2026, solo developers are ditching heavy enterprise subscription setups in favor of **hyper-focused micro-SaaS offerings** with dynamic pricing models. Let's analyze the most successful routes.

### 1. Token-Based API Usage
Charge users strictly for what they use. It aligns value directly with cost, lowering friction for trial signups.

### 2. Newsletter Premium Tiers
High-quality, niche technical content is highly valuable. Integration with platforms like Substack or direct stripe webhooks allows developers to gate premium deep-dives behind a simple paywall.

### 3. Glassmorphic Micro-Ads
Instead of ugly banner ads, modern micro-SaaS displays sleek, non-intrusive, custom-styled native sponsor panels that fit the platform's exact design guidelines.`,
    coverImage: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80',
    category: 'career',
    tags: ['SaaS', 'Monetization', 'Startup', 'Solopreneur'],
    authorId: 'user-1',
    publishedAt: '2026-05-20T16:45:00Z',
    status: 'published',
    likes: 120,
    bookmarks: 15,
    views: 450,
    readTime: '3 min read',
    featured: false,
    isAIRecommended: false
  },
  {
    id: 'post-5',
    title: 'Draft: Unleashing Tailwind CSS v4 in Large Enterprise Projects',
    slug: 'unleashing-tailwind-v4',
    summary: 'A secret look into the performance gains of Tailwind CSS v4, including lightning fast build compiles and CSS-first configuration engines.',
    content: `This is a private draft content. Let's discuss Tailwind CSS v4's CSS-first theme configuration. 

Instead of heavy JS config parsing, Tailwind v4 runs completely on CSS variables under the new \`@theme\` syntax. This allows for instant compile speeds and lets browser runtimers read design variables directly from stylesheet definitions.

We will expand on migration pathways in this draft before publishing!`,
    coverImage: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
    category: 'programming',
    tags: ['CSS', 'Tailwind', 'Frontend'],
    authorId: 'user-1',
    publishedAt: '2026-05-28T18:00:00Z',
    status: 'draft',
    likes: 0,
    bookmarks: 0,
    views: 0,
    readTime: '2 min read',
    featured: false,
    isAIRecommended: false
  }
];

export const INITIAL_COMMENTS = {
  'post-1': [
    {
      id: 'comment-1',
      authorName: 'Alex Rivera',
      authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
      content: 'This is brilliant, Sarah! I\'ve been implementing glassmorphism in my latest project and the key really is the semi-transparent border. It adds that perfect 3D depth.',
      publishedAt: '2026-05-27T11:45:00Z',
      likes: 24,
      replies: [
        {
          id: 'comment-1-1',
          authorName: 'Sarah Jenkins',
          authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
          content: 'Absolutely, Alex! A lot of developers forget that borders play an active role in simulating refraction. Glad you liked the breakdown!',
          publishedAt: '2026-05-27T12:05:00Z',
          likes: 12,
          replies: []
        }
      ]
    },
    {
      id: 'comment-2',
      authorName: 'Marcus Chen',
      authorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
      content: 'Wow, as a junior, this article explains UI details in a way that actually connects with how code works. Can we get an article on doing glassmorphic inputs and form buttons next?',
      publishedAt: '2026-05-27T14:30:00Z',
      likes: 8,
      replies: []
    }
  ],
  'post-2': [
    {
      id: 'comment-3',
      authorName: 'Sarah Jenkins',
      authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
      content: 'Really interesting structure, Alex. React 19 dynamic forms and transitions make async actions incredibly smooth. Have you run into any quirks with the experimental compiler?',
      publishedAt: '2026-05-26T08:15:00Z',
      likes: 15,
      replies: []
    }
  ]
};

// Database CRUD engine using localStorage sync

export const initializeDatabase = () => {
  if (!localStorage.getItem('blogsphere_users')) {
    localStorage.setItem('blogsphere_users', JSON.stringify(INITIAL_USERS));
  }
  if (!localStorage.getItem('blogsphere_posts')) {
    localStorage.setItem('blogsphere_posts', JSON.stringify(INITIAL_POSTS));
  }
  if (!localStorage.getItem('blogsphere_comments')) {
    localStorage.setItem('blogsphere_comments', JSON.stringify(INITIAL_COMMENTS));
  }
  if (!localStorage.getItem('blogsphere_bookmarks')) {
    localStorage.setItem('blogsphere_bookmarks', JSON.stringify(['post-2']));
  }
  if (!localStorage.getItem('blogsphere_notifications')) {
    const defaultNotifs = [
      { id: 'n1', type: 'like', fromUser: 'Alex Rivera', postTitle: 'The Future of UI Design...', read: false, time: '10 mins ago' },
      { id: 'n2', type: 'comment', fromUser: 'Marcus Chen', postTitle: 'The Future of UI Design...', read: false, time: '2 hours ago' },
      { id: 'n3', type: 'system', text: 'Welcome to BlogSphere! Your account role is set to Author.', read: true, time: '1 day ago' }
    ];
    localStorage.setItem('blogsphere_notifications', JSON.stringify(defaultNotifs));
  }
};

export const getDBData = (key) => {
  initializeDatabase();
  return JSON.parse(localStorage.getItem(key));
};

export const saveDBData = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};
