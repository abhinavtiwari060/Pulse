import { getStore } from './store.js';

export function renderBookmarksPage(root) {
  const store = getStore();
  const { bookmarks, posts } = store;

  // Filter posts that are bookmarked
  const bookmarkedPosts = posts.filter(p => p.bookmarked);

  root.innerHTML = `
    <div class="page-shell">
      <div class="glass-card rounded-4 p-4 animate-in">
        <h2 class="fw-bold mb-4">Bookmarks</h2>
        <div class="d-flex gap-3 mb-4">
          <button class="btn btn-primary-gradient">Saved posts</button>
          <button class="btn btn-outline-secondary">Collections</button>
        </div>
        
        <h5 class="fw-semibold mb-3">Your Bookmarked Posts</h5>
        <div class="list-stack mb-5">
          ${bookmarkedPosts.length > 0 ? bookmarkedPosts.map(post => `
            <div class="border rounded-3 p-3 mb-3 hover-lift">
              <div class="d-flex align-items-center gap-2 mb-2">
                <div class="fw-semibold">${post.author}</div>
                <div class="small text-muted">${post.time}</div>
              </div>
              <p class="mb-0 text-truncate">${post.caption}</p>
            </div>
          `).join('') : '<p class="text-muted">No bookmarked posts yet.</p>'}
        </div>

        <h5 class="fw-semibold mb-3">Saved Articles & Links</h5>
        <div class="grid-2">
          ${bookmarks.map((item) => `
            <div class="border rounded-3 p-3 hover-lift cursor-pointer">
              <div class="small text-uppercase text-muted">${item.tag}</div>
              <div class="fw-semibold mt-2">${item.title}</div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}
