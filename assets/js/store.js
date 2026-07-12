import * as mockData from './mockData.js';

const STORE_KEY = 'pulse_data_v1';

function normalizePost(post) {
  const commentsList = Array.isArray(post.commentsList) ? post.commentsList : [];
  return {
    ...post,
    commentsList,
    comments: commentsList.length,
    images: Array.isArray(post.images) ? post.images : (post.image ? [post.image] : []),
    likes: Number(post.likes) || 0,
    shares: Number(post.shares) || 0,
    reposts: Number(post.reposts) || 0,
    views: Number(post.views) || 0,
    bookmarked: Boolean(post.bookmarked),
    likedByMe: Boolean(post.likedByMe)
  };
}

export function initializeStore() {
  if (!localStorage.getItem(STORE_KEY)) {
    const initialData = {
      profile: {
        name: 'Aarav Sharma',
        handle: '@aarav',
        bio: 'Building creator-first social tools for modern teams.',
        followers: 3200,
        following: 184
      },
      posts: mockData.posts.map(normalizePost),
      bookmarks: mockData.bookmarks,
      stories: mockData.stories,
      trends: mockData.trends,
      suggestions: mockData.suggestions,
      notifications: mockData.notifications,
      conversations: mockData.conversations,
      followers: mockData.followers,
      following: mockData.following
    };
    localStorage.setItem(STORE_KEY, JSON.stringify(initialData));
  }
}

export function getStore() {
  initializeStore();
  const store = JSON.parse(localStorage.getItem(STORE_KEY));
  store.posts = (store.posts || []).map(normalizePost);
  return store;
}

export function saveStore(data) {
  localStorage.setItem(STORE_KEY, JSON.stringify(data));
}

export function addPost(caption, images = []) {
  const store = getStore();
  const newPost = {
    id: Date.now(),
    author: store.profile.name,
    handle: store.profile.handle,
    verified: false,
    time: 'Just now',
    caption,
    images,
    likes: 0,
    commentsList: [],
    comments: 0,
    shares: 0,
    reposts: 0,
    views: 0,
    bookmarked: false,
    likedByMe: false
  };
  store.posts.unshift(normalizePost(newPost));
  saveStore(store);
}

export function toggleLike(postId) {
  const store = getStore();
  const post = store.posts.find((p) => p.id === postId);
  if (post) {
    if (post.likedByMe) {
      post.likes = Math.max(0, post.likes - 1);
      post.likedByMe = false;
    } else {
      post.likes += 1;
      post.likedByMe = true;
    }
    saveStore(store);
  }
}

export function toggleBookmark(postId) {
  const store = getStore();
  const post = store.posts.find((p) => p.id === postId);
  if (post) {
    post.bookmarked = !post.bookmarked;
    if (post.bookmarked) {
      store.bookmarks.unshift({ title: post.caption.substring(0, 40) + '...', tag: 'Saved Post' });
    }
    saveStore(store);
  }
}

export function addComment(postId, text) {
  const store = getStore();
  const post = store.posts.find((p) => p.id === postId);
  if (post) {
    post.commentsList = post.commentsList || [];
    post.commentsList.unshift({ id: Date.now(), author: store.profile.name, text });
    post.comments = post.commentsList.length;
    saveStore(store);
  }
}

export function toggleShare(postId) {
  const store = getStore();
  const post = store.posts.find((p) => p.id === postId);
  if (post) {
    post.shares += 1;
    saveStore(store);
  }
}

export function toggleRepost(postId) {
  const store = getStore();
  const post = store.posts.find((p) => p.id === postId);
  if (post) {
    post.reposts += 1;
    saveStore(store);
  }
}

export function incrementViews(postId) {
  const store = getStore();
  const post = store.posts.find((p) => p.id === postId);
  if (post) {
    post.views += 1;
    saveStore(store);
  }
}

export function updateProfile(name, bio) {
  const store = getStore();
  store.profile.name = name;
  store.profile.bio = bio;
  saveStore(store);
}

export function toggleFollow(handle) {
  const store = getStore();
  const suggestionIndex = store.suggestions.findIndex((s) => s.handle === handle);
  if (suggestionIndex > -1) {
    const user = store.suggestions[suggestionIndex];
    store.following.push({ name: user.name, handle: user.handle, role: user.role });
    store.suggestions.splice(suggestionIndex, 1);
    store.profile.following++;
    saveStore(store);
  }
}

export function deletePost(postId) {
  const store = getStore();
  store.posts = store.posts.filter((p) => p.id !== postId);
  saveStore(store);
}

export function updatePost(postId, newCaption) {
  const store = getStore();
  const post = store.posts.find((p) => p.id === postId);
  if (post) {
    post.caption = newCaption;
    saveStore(store);
  }
}
