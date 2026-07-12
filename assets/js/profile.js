import { getStore, updateProfile, deletePost, updatePost } from './store.js';
import { renderRichText, showToast } from './utils.js';

export function renderProfilePage(root) {
  const store = getStore();
  const { profile, posts } = store;

  const myPosts = posts.filter(p => p.author === profile.name);

  root.innerHTML = `
    <div class="page-shell">
      <div class="glass-card rounded-4 overflow-hidden animate-in">
        <div class="cover-photo" style="height: 150px; background: linear-gradient(135deg, var(--pulse-primary), var(--pulse-secondary));"></div>
        <div class="profile-head d-flex justify-content-between flex-wrap gap-3 px-4 pt-3 pb-2">
          <div class="d-flex align-items-end gap-3" style="margin-top: -60px;">
            <div class="avatar avatar-lg shadow" style="width: 100px; height: 100px; font-size: 2.5rem; background: var(--pulse-surface); color: var(--pulse-text); border: 4px solid var(--pulse-bg);">${profile.name.charAt(0)}</div>
            <div>
              <h2 class="fw-bold mb-1">${profile.name}</h2>
              <p class="text-muted mb-2">${profile.handle}</p>
            </div>
          </div>
          <button class="btn btn-primary-gradient mt-3 mt-sm-0" id="edit-profile-btn">Edit profile</button>
        </div>
        <div class="px-4 pb-4">
          <p class="mb-3">${profile.bio}</p>
          <div class="profile-stats mb-3">
            <span class="stat-pill">📍 India</span>
            <span class="stat-pill">🌐 pulse.app</span>
          </div>
          <div class="d-flex gap-4 mb-3">
            <span><strong>${profile.followers}</strong> Followers</span>
            <span><strong>${profile.following}</strong> Following</span>
            <span><strong>${myPosts.length}</strong> Posts</span>
          </div>
          
          <!-- Edit Form (Hidden by default) -->
          <form id="edit-profile-form" class="d-none mb-4 p-3 border rounded-3 bg-light dark-mode-surface">
            <h5 class="fw-semibold mb-3">Edit Profile</h5>
            <div class="mb-3">
              <label class="form-label">Name</label>
              <input type="text" class="form-control" id="edit-name" value="${profile.name}" required>
            </div>
            <div class="mb-3">
              <label class="form-label">Bio</label>
              <textarea class="form-control" id="edit-bio" rows="3" required>${profile.bio}</textarea>
            </div>
            <div class="d-flex gap-2">
              <button type="submit" class="btn btn-primary-gradient">Save</button>
              <button type="button" class="btn btn-outline-secondary" id="cancel-edit">Cancel</button>
            </div>
          </form>

          <ul class="nav nav-pills mb-3">
            <li class="nav-item"><a class="nav-link active" href="#">Posts</a></li>
            <li class="nav-item"><a class="nav-link" href="#">Media</a></li>
            <li class="nav-item"><a class="nav-link" href="#">Replies</a></li>
            <li class="nav-item"><a class="nav-link" href="#">Likes</a></li>
          </ul>
          <div class="grid-2">
            ${myPosts.map((post) => `
              <div class="post-card feed-card p-3 border rounded-3" data-post-id="${post.id}">
                <div class="d-flex justify-content-between mb-2">
                  <div class="fw-semibold">${post.author}</div>
                  <div>
                    <button class="btn btn-sm btn-light p-1" data-action="edit-post" data-id="${post.id}" title="Edit Post">✏️</button>
                    <button class="btn btn-sm btn-light p-1 text-danger" data-action="delete-post" data-id="${post.id}" title="Delete Post">🗑️</button>
                  </div>
                </div>
                <div class="small text-muted mb-2">${post.time}</div>
                <p class="mb-2 post-caption" id="caption-${post.id}">${renderRichText(post.caption)}</p>
                <form class="d-none edit-post-form mb-3" data-id="${post.id}">
                  <textarea class="form-control mb-2" rows="3">${post.caption}</textarea>
                  <div class="d-flex gap-2">
                    <button type="submit" class="btn btn-sm btn-primary-gradient">Save</button>
                    <button type="button" class="btn btn-sm btn-outline-secondary" data-action="cancel-edit" data-id="${post.id}">Cancel</button>
                  </div>
                </form>
                ${post.image ? `<img src="${post.image}" alt="Profile post" class="rounded-3" style="height:180px; object-fit:cover; width:100%;" />` : ''}
                <div class="mt-3 small text-muted">
                  ❤️ ${post.likes} &nbsp;&nbsp; 💬 ${post.comments}
                </div>
              </div>
            `).join('')}
            ${myPosts.length === 0 ? '<div class="text-muted">No posts yet.</div>' : ''}
          </div>
        </div>
      </div>
    </div>
  `;

  const editBtn = root.querySelector('#edit-profile-btn');
  const form = root.querySelector('#edit-profile-form');
  const cancelBtn = root.querySelector('#cancel-edit');

  editBtn.addEventListener('click', () => {
    form.classList.remove('d-none');
    editBtn.classList.add('d-none');
  });

  cancelBtn.addEventListener('click', () => {
    form.classList.add('d-none');
    editBtn.classList.remove('d-none');
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = root.querySelector('#edit-name').value.trim();
    const bio = root.querySelector('#edit-bio').value.trim();
    if (name && bio) {
      updateProfile(name, bio);
      showToast('Profile updated successfully', 'success');
      renderProfilePage(root);
    }
  });

  root.querySelectorAll('[data-action="delete-post"]').forEach((button) => {
    button.addEventListener('click', (event) => {
      if (confirm('Are you sure you want to delete this post?')) {
        deletePost(Number(event.currentTarget.dataset.id));
        showToast('Post deleted', 'success');
        renderProfilePage(root);
      }
    });
  });

  root.querySelectorAll('[data-action="edit-post"]').forEach((button) => {
    button.addEventListener('click', (event) => {
      const postId = event.currentTarget.dataset.id;
      const card = root.querySelector(`div[data-post-id="${postId}"]`);
      if (card) {
        card.querySelector(`#caption-${postId}`).classList.add('d-none');
        card.querySelector(`.edit-post-form`).classList.remove('d-none');
      }
    });
  });

  root.querySelectorAll('[data-action="cancel-edit"]').forEach((button) => {
    button.addEventListener('click', (event) => {
      const postId = event.currentTarget.dataset.id;
      const card = root.querySelector(`div[data-post-id="${postId}"]`);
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
      renderProfilePage(root);
    });
  });
}
