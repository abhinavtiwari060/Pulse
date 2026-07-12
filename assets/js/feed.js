import { getStore, addPost, toggleLike, toggleBookmark, toggleFollow, addComment, toggleShare, toggleRepost, incrementViews, deletePost, updatePost } from './store.js';
import { renderRichText, showToast } from './utils.js';
import { extraPosts } from './mockData.js';

const PAGE_SIZE = 4;
let visibleCount = PAGE_SIZE;

function getFeedPool(store) {
  const livePosts = store.posts || [];
  const unseenExtras = extraPosts.filter((item) => !livePosts.some((post) => post.id === item.id));
  return [...livePosts, ...unseenExtras];
}

function getVisiblePosts(store) {
  return getFeedPool(store).slice(0, visibleCount);
}

function renderImagePreview(root, images, onRemove) {
  const previewList = root.querySelector('#image-preview-list');
  if (!previewList) return;
  previewList.innerHTML = images.map((image, index) => `
    <div class="preview-chip">
      <img src="${image}" alt="Preview ${index + 1}" />
      <button type="button" class="remove-image-btn" data-remove-image="${index}" aria-label="Remove image">×</button>
    </div>
  `).join('');

  previewList.querySelectorAll('[data-remove-image]').forEach((button) => {
    button.addEventListener('click', () => {
      const index = Number(button.dataset.removeImage);
      onRemove(index);
    });
  });
}

function buildPostCard(post, isOwner) {
  const comments = Array.isArray(post.commentsList) ? post.commentsList : [];
  const images = Array.isArray(post.images) && post.images.length ? post.images : [];
  return `
    <article class="post-card feed-card animate-in" data-post-id="${post.id}">
      <div class="d-flex justify-content-between gap-2 position-relative">
        <div class="d-flex align-items-center gap-2">
          <div class="avatar">${post.author.charAt(0)}</div>
          <div>
            <div class="fw-semibold">${post.author}${post.verified ? '<span class="badge-verified" title="Verified">●</span>' : ''}</div>
            <div class="small text-muted">${post.handle} · ${post.time}</div>
          </div>
        </div>
        ${isOwner ? `
          <div>
            <button class="btn btn-sm btn-light" type="button" data-action="edit-post" data-id="${post.id}">Edit</button>
            <button class="btn btn-sm btn-light text-danger" type="button" data-action="delete-post" data-id="${post.id}">🗑️</button>
          </div>
        ` : `
          <button class="btn btn-sm btn-light" type="button" aria-label="More options">•••</button>
        `}
      </div>
      <p class="mt-3 mb-3 post-caption" id="caption-${post.id}">${renderRichText(post.caption)}</p>
      
      <form class="d-none edit-post-form mb-3 mt-3" data-id="${post.id}">
        <textarea class="form-control mb-2" rows="3">${post.caption}</textarea>
        <div class="d-flex gap-2">
          <button type="submit" class="btn btn-sm btn-primary-gradient">Save</button>
          <button type="button" class="btn btn-sm btn-outline-secondary" data-action="cancel-edit" data-id="${post.id}">Cancel</button>
        </div>
      </form>

      ${images.length ? `
        <div class="post-media-grid mb-3">
          ${images.map((image) => `<img src="${image}" alt="Post media" />`).join('')}
        </div>
      ` : ''}
      <div class="post-actions d-flex flex-wrap gap-2 mt-3">
        <button type="button" class="btn btn-sm ${post.likedByMe ? 'btn-outline-danger' : 'btn-outline-secondary'}" data-action="like" data-id="${post.id}">❤️ ${post.likes}</button>
        <button type="button" class="btn btn-sm btn-outline-secondary" data-action="comment" data-id="${post.id}">💬 ${comments.length}</button>
        <button type="button" class="btn btn-sm btn-outline-secondary" data-action="share" data-id="${post.id}">↗ ${post.shares}</button>
        <button type="button" class="btn btn-sm btn-outline-secondary" data-action="repost" data-id="${post.id}">🔁 ${post.reposts}</button>
        <button type="button" class="btn btn-sm ${post.bookmarked ? 'btn-outline-primary' : 'btn-outline-secondary'}" data-action="bookmark" data-id="${post.id}">🔖</button>
        <button type="button" class="btn btn-sm btn-outline-secondary" data-action="view" data-id="${post.id}">👁️ ${post.views}</button>
      </div>
      <div class="comment-section mt-3">
        ${comments.length ? `
          <div class="comment-list">
            ${comments.map((comment) => `
              <div class="comment-item">
                <div class="fw-semibold small">${comment.author}</div>
                <div class="small text-muted">${renderRichText(comment.text)}</div>
              </div>
            `).join('')}
          </div>
        ` : ''}
        <form class="comment-form d-flex gap-2 mt-2" data-post-id="${post.id}">
          <input class="form-control form-control-sm" type="text" maxlength="140" placeholder="Write a comment" />
          <button class="btn btn-sm btn-primary-gradient" type="submit">Reply</button>
        </form>
      </div>
    </article>
  `;
}

function attachFeedActions(root, store) {
  const form = root.querySelector('#post-form');
  const textarea = root.querySelector('#post-text');
  const charCount = root.querySelector('#char-count');
  const fileInput = root.querySelector('#post-images');
  const toggleCompose = root.querySelector('#toggle-compose');
  const feedViewport = root.querySelector('.feed-scroll-area');

  if (toggleCompose && form) {
    toggleCompose.addEventListener('click', () => {
      form.classList.toggle('d-none');
      if (!form.classList.contains('d-none')) {
        textarea.focus();
      }
    });
  }

  if (textarea && charCount) {
    const updateCount = () => {
      const count = 220 - textarea.value.length;
      charCount.textContent = `${Math.max(count, 0)} characters left`;
    };
    textarea.addEventListener('input', updateCount);
    updateCount();
  }

  if (form) {
    let draftImages = [];
    const renderPreview = () => renderImagePreview(root, draftImages, (index) => {
      draftImages.splice(index, 1);
      renderPreview();
    });

    fileInput?.addEventListener('change', async (event) => {
      const files = Array.from(event.target.files || []).slice(0, 4);
      if (!files.length) return;
      const results = await Promise.all(files.map((file) => new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.readAsDataURL(file);
      })));
      draftImages = [...draftImages, ...results].slice(0, 4);
      renderPreview();
      event.target.value = '';
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const text = textarea.value.trim();
      const hasImages = draftImages.length > 0;
      if (!text && !hasImages) {
        showToast('Add some text or at least one image before posting.', 'warning');
        return;
      }

      addPost(text, draftImages);
      draftImages = [];
      renderPreview();
      textarea.value = '';
      charCount.textContent = '220 characters left';
      form.classList.add('d-none');
      showToast('Your post is live on Pulse.', 'success');
      renderHomePage(root);
    });

    renderPreview();
  }

  root.querySelectorAll('[data-action="like"]').forEach((button) => {
    button.addEventListener('click', (event) => {
      toggleLike(Number(event.currentTarget.dataset.id));
      renderHomePage(root);
    });
  });

  root.querySelectorAll('[data-action="bookmark"]').forEach((button) => {
    button.addEventListener('click', (event) => {
      toggleBookmark(Number(event.currentTarget.dataset.id));
      showToast('Bookmark updated', 'success');
      renderHomePage(root);
    });
  });

  root.querySelectorAll('[data-action="comment"]').forEach((button) => {
    button.addEventListener('click', (event) => {
      const card = event.currentTarget.closest('.post-card');
      const form = card?.querySelector('.comment-form');
      if (form) {
        form.classList.toggle('d-none');
        if (!form.classList.contains('d-none')) {
          form.querySelector('input').focus();
        }
      }
    });
  });

  root.querySelectorAll('.comment-form').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const input = form.querySelector('input');
      const text = input.value.trim();
      if (!text) {
        showToast('Please write a comment first.', 'warning');
        return;
      }
      addComment(Number(form.dataset.postId), text);
      input.value = '';
      renderHomePage(root);
      showToast('Comment posted.', 'success');
    });
  });

  root.querySelectorAll('[data-action="share"]').forEach((button) => {
    button.addEventListener('click', (event) => {
      toggleShare(Number(event.currentTarget.dataset.id));
      showToast('Shared to your audience.', 'info');
      renderHomePage(root);
    });
  });

  root.querySelectorAll('[data-action="repost"]').forEach((button) => {
    button.addEventListener('click', (event) => {
      toggleRepost(Number(event.currentTarget.dataset.id));
      showToast('Reposted to your feed.', 'info');
      renderHomePage(root);
    });
  });

  root.querySelectorAll('[data-action="view"]').forEach((button) => {
    button.addEventListener('click', (event) => {
      incrementViews(Number(event.currentTarget.dataset.id));
      renderHomePage(root);
    });
  });

  root.querySelectorAll('[data-follow]').forEach((button) => {
    button.addEventListener('click', (event) => {
      toggleFollow(event.currentTarget.dataset.follow);
      showToast('Followed successfully', 'success');
      renderHomePage(root);
    });
  });

  root.querySelectorAll('[data-action="delete-post"]').forEach((button) => {
    button.addEventListener('click', (event) => {
      if (confirm('Are you sure you want to delete this post?')) {
        deletePost(Number(event.currentTarget.dataset.id));
        showToast('Post deleted', 'success');
        renderHomePage(root);
      }
    });
  });

  root.querySelectorAll('[data-action="edit-post"]').forEach((button) => {
    button.addEventListener('click', (event) => {
      const postId = event.currentTarget.dataset.id;
      const card = root.querySelector(`article[data-post-id="${postId}"]`);
      if (card) {
        card.querySelector(`#caption-${postId}`).classList.add('d-none');
        card.querySelector(`.edit-post-form`).classList.remove('d-none');
      }
    });
  });

  root.querySelectorAll('[data-action="cancel-edit"]').forEach((button) => {
    button.addEventListener('click', (event) => {
      const postId = event.currentTarget.dataset.id;
      const card = root.querySelector(`article[data-post-id="${postId}"]`);
      if (card) {
        card.querySelector(`#caption-${postId}`).classList.remove('d-none');
        card.querySelector(`.edit-post-form`).classList.add('d-none');
      }
    });
  });

  root.querySelectorAll('.edit-post-form').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const postId = Number(form.dataset.id);
      const textarea = form.querySelector('textarea');
      const text = textarea.value.trim();
      if (!text) {
        showToast('Post cannot be empty', 'warning');
        return;
      }
      updatePost(postId, text);
      showToast('Post updated', 'success');
      renderHomePage(root);
    });
  });

  if (feedViewport) {
    feedViewport.addEventListener('scroll', () => {
      const nearBottom = feedViewport.scrollTop + feedViewport.clientHeight >= feedViewport.scrollHeight - 140;
      if (nearBottom && visibleCount < getFeedPool(store).length) {
        visibleCount += PAGE_SIZE;
        renderHomePage(root);
      }
    });
  }
}

export function renderHomePage(root) {
  const store = getStore();
  const { stories } = store;
  const visiblePosts = getVisiblePosts(store);
  const hasMore = visiblePosts.length < getFeedPool(store).length;

  root.innerHTML = `
    <div class="page-shell">
      <div class="main-column">
        <section class="stories-shell glass-card rounded-4 animate-in">
          <div class="d-flex gap-2 overflow-auto pb-1">
            ${stories.map((story) => `
              <div class="story-chip hover-lift">
                <div class="avatar avatar-sm" style="background:${story.accent}">${story.initials}</div>
              </div>
            `).join('')}
          </div>
        </section>

        <div class="compose-box animate-in">
          <div class="compose-entry-card" id="toggle-compose">
            <div class="d-flex align-items-center gap-2">
              <div class="avatar avatar-sm">${store.profile.name.charAt(0)}</div>
              <div>
                <div class="fw-semibold">What’s on your mind?</div>
                <div class="small text-muted">Create a new post</div>
              </div>
            </div>
            <button class="btn btn-sm btn-primary-gradient" type="button">Create</button>
          </div>
          <form id="post-form" class="d-none mt-3">
            <textarea id="post-text" class="form-control mb-2" rows="4" maxlength="220" placeholder="Share your next moment..."></textarea>
            <input id="post-images" class="form-control form-control-sm mb-2" type="file" accept="image/*" multiple />
            <div id="image-preview-list" class="d-flex flex-wrap gap-2 mt-2"></div>
            <div class="d-flex justify-content-between align-items-center mt-3">
              <small class="text-muted" id="char-count">220 characters left</small>
              <button class="btn btn-primary-gradient" type="submit">Publish</button>
            </div>
          </form>
        </div>

        <section class="feed-scroll-area">
          <div class="feed-list">
            ${visiblePosts.map((post) => buildPostCard(post, post.author === store.profile.name)).join('')}
          </div>
          ${hasMore ? '<div class="text-center text-muted small py-3">Scroll for more posts…</div>' : '<div class="text-center text-muted small py-3">You’re all caught up.</div>'}
        </section>
      </div>
    </div>
  `;

  attachFeedActions(root, store);
}
