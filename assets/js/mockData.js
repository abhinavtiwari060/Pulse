export const stories = [
  { name: 'Aarav', initials: 'A', accent: 'linear-gradient(135deg, #2563EB, #7C3AED)' },
  { name: 'Priya', initials: 'P', accent: 'linear-gradient(135deg, #06B6D4, #2563EB)' },
  { name: 'Rohan', initials: 'R', accent: 'linear-gradient(135deg, #22C55E, #06B6D4)' },
  { name: 'Ananya', initials: 'A', accent: 'linear-gradient(135deg, #F59E0B, #EF4444)' },
  { name: 'Mira', initials: 'M', accent: 'linear-gradient(135deg, #F43F5E, #FB923C)' }
];

export const posts = [
  {
    id: 1,
    author: 'Aarav Sharma',
    handle: '@aarav',
    verified: true,
    time: '12m',
    caption: 'Sometimes the best ideas come when you stop thinking and start feeling the quiet around you. #peace #thoughts',
    images: ['https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80'],
    likes: 128,
    commentsList: [{ id: 11, author: 'Nina', text: 'This feels calm and polished.' }],
    shares: 7,
    reposts: 2,
    views: 2200,
    bookmarked: false
  },
  {
    id: 2,
    author: 'Priya Patel',
    handle: '@priya',
    verified: false,
    time: '1h',
    caption: 'True strength is not about being unbreakable, but about picking up the pieces and building something better. @rohan',
    images: ['https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80'],
    likes: 96,
    commentsList: [{ id: 12, author: 'Rohan', text: 'Exactly what I needed to hear.' }],
    shares: 4,
    reposts: 1,
    views: 1800,
    bookmarked: true
  }
];

export const extraPosts = [
  {
    id: 3,
    author: 'Mira Chen',
    handle: '@mira',
    verified: false,
    time: '3h',
    caption: 'Small rituals can change the rhythm of a whole week. #mindfulwork',
    images: ['https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80'],
    likes: 74,
    commentsList: [{ id: 13, author: 'Aarav', text: 'Love the energy here.' }],
    shares: 5,
    reposts: 2,
    views: 1100,
    bookmarked: false
  },
  {
    id: 4,
    author: 'Karan Shah',
    handle: '@karan',
    verified: true,
    time: '5h',
    caption: 'Good products feel effortless because every detail has a reason. #productdesign',
    images: ['https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80'],
    likes: 142,
    commentsList: [{ id: 14, author: 'Sneha', text: 'So true.' }],
    shares: 8,
    reposts: 3,
    views: 2100,
    bookmarked: false
  },
  {
    id: 5,
    author: 'Ananya Rao',
    handle: '@ananya',
    verified: false,
    time: '7h',
    caption: 'The best communities grow when people feel seen. @priya',
    images: ['https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=900&q=80'],
    likes: 61,
    commentsList: [{ id: 15, author: 'Priya', text: 'This should be framed.' }],
    shares: 3,
    reposts: 1,
    views: 940,
    bookmarked: false
  },
  {
    id: 6,
    author: 'Rohan Das',
    handle: '@rohan',
    verified: true,
    time: '9h',
    caption: 'Momentum matters more than perfection when you are building something new. #founders',
    images: ['https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80'],
    likes: 118,
    commentsList: [{ id: 16, author: 'Mira', text: 'That line is staying with me.' }],
    shares: 6,
    reposts: 2,
    views: 1450,
    bookmarked: false
  }
];

export const trends = [
  { label: '#IndianTech', posts: '24k posts' },
  { label: '#Mindfulness', posts: '16k posts' },
  { label: '#DesiFounders', posts: '10k posts' },
  { label: '#StartupIndia', posts: '8k posts' }
];

export const suggestions = [
  { name: 'Karan', handle: '@karan', role: 'Product Designer', followers: '24k' },
  { name: 'Sneha', handle: '@sneha', role: 'Founder @ Northstar', followers: '18k' },
  { name: 'Vikram', handle: '@vikram', role: 'Creator Growth', followers: '11k' }
];

export const notifications = [
  { type: 'like', title: 'Aarav liked your launch post', time: '8m ago' },
  { type: 'comment', title: 'Priya commented: “love this direction”', time: '24m ago' },
  { type: 'follow', title: 'Rohan started following you', time: '1h ago' },
  { type: 'system', title: 'Your premium insights are ready', time: '2h ago' }
];

export const conversations = [
  { id: 1, name: 'Ananya', preview: 'Can we review the new onboarding flow?', active: true },
  { id: 2, name: 'Karan', preview: 'Shared the analytics snapshot.', active: false },
  { id: 3, name: 'Sneha', preview: 'Weekend sprint planning is live.', active: false }
];

export const bookmarks = [
  { title: 'How to craft better product narratives', tag: 'Insight' },
  { title: 'Creator dashboard ideas for Q4', tag: 'Dashboard' },
  { title: 'The social product loop', tag: 'Reading List' }
];

export const settings = [
  { label: 'Dark mode', value: 'Enabled' },
  { label: 'Notifications', value: 'Balanced' },
  { label: 'Privacy', value: 'Friends only' },
  { label: 'Language', value: 'English' }
];

export const followers = [
  { name: 'Neha', handle: '@neha', role: 'Community Lead' },
  { name: 'Kabir', handle: '@kabir', role: 'Design Systems' }
];

export const following = [
  { name: 'Aarav', handle: '@aarav', role: 'Visual Designer' },
  { name: 'Rohan', handle: '@rohan', role: 'Growth Lead' }
];
