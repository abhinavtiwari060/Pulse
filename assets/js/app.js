import { initTheme, toggleTheme } from './theme.js';
import { renderHomePage } from './feed.js';
import { renderProfilePage } from './profile.js';
import { renderNotificationsPage } from './notification.js';
import { renderMessagesPage } from './message.js';
import { renderBookmarksPage } from './bookmark.js';
import { showToast } from './utils.js';
import { getStore } from './store.js';

const page = document.body.dataset.page || 'home';
const baseHref = window.location.pathname.includes('/pages/') ? '../' : './';

function attachThemeToggle(root) {
  const toggleButtons = root.querySelectorAll('[data-theme-toggle]');
  toggleButtons.forEach((button) => {
    if (button.dataset.themeToggleBound === 'true') return;
    button.dataset.themeToggleBound = 'true';
    
    // Set initial icon
    button.innerHTML = document.body.getAttribute('data-theme') === 'dark' ? '☀️' : '🌙';
    
    button.addEventListener('click', () => {
      toggleTheme();
      const newIcon = document.body.getAttribute('data-theme') === 'dark' ? '☀️' : '🌙';
      toggleButtons.forEach(btn => btn.innerHTML = newIcon);
      showToast('Theme updated.', 'info');
    });
  });
}

function renderShell(root, content) {
  root.innerHTML = `
    <div class="topbar">
      <div class="container-fluid">
        <div class="d-flex align-items-center justify-content-between gap-2">
          <a href="${baseHref}index.html" class="d-flex align-items-center gap-2 text-decoration-none fw-bold text-gradient fs-4">
            <span class="avatar avatar-sm">P</span> Pulse
          </a>
          <div class="search-pill flex-grow-1 mx-4">
            <input class="form-control" placeholder="Search Pulse" aria-label="Search Pulse" />
          </div>
          <div class="d-flex align-items-center gap-2">
            <button class="btn btn-outline-secondary d-lg-none" id="mobile-menu-toggle" aria-label="Toggle navigation" aria-expanded="false">☰</button>
            <button class="btn btn-outline-secondary" data-theme-toggle aria-label="Toggle theme"></button>
            <a href="${baseHref}pages/premium.html" class="btn btn-primary-gradient d-none d-sm-inline-flex">Upgrade</a>
          </div>
        </div>
        <div class="mobile-nav-panel mt-3 p-3" id="mobile-nav" aria-hidden="true">
          <div class="d-grid gap-2">
            <a class="nav-link ${page === 'home' ? 'active' : ''}" href="${baseHref}pages/home.html">🏠 Home</a>
            <a class="nav-link ${page === 'explore' ? 'active' : ''}" href="${baseHref}pages/explore.html">🔎 Explore</a>
            <a class="nav-link ${page === 'notifications' ? 'active' : ''}" href="${baseHref}pages/notifications.html">🔔 Notifications</a>
            <a class="nav-link ${page === 'messages' ? 'active' : ''}" href="${baseHref}pages/messages.html">✉️ Messages</a>
            <a class="nav-link ${page === 'bookmarks' ? 'active' : ''}" href="${baseHref}pages/bookmarks.html">🔖 Bookmarks</a>
            <a class="nav-link ${page === 'profile' ? 'active' : ''}" href="${baseHref}pages/profile.html">👤 Profile</a>
            <a class="nav-link ${page === 'settings' ? 'active' : ''}" href="${baseHref}pages/settings.html">⚙️ Settings</a>
          </div>
        </div>
      </div>
    </div>
    <div class="container-fluid">
      <div class="app-shell">
        <aside class="sidebar">
          <div class="d-grid gap-2">
            <a class="nav-link ${page === 'home' ? 'active' : ''}" href="${baseHref}pages/home.html">🏠 Home</a>
            <a class="nav-link ${page === 'explore' ? 'active' : ''}" href="${baseHref}pages/explore.html">🔎 Explore</a>
            <a class="nav-link ${page === 'notifications' ? 'active' : ''}" href="${baseHref}pages/notifications.html">🔔 Notifications</a>
            <a class="nav-link ${page === 'messages' ? 'active' : ''}" href="${baseHref}pages/messages.html">✉️ Messages</a>
            <a class="nav-link ${page === 'bookmarks' ? 'active' : ''}" href="${baseHref}pages/bookmarks.html">🔖 Bookmarks</a>
            <a class="nav-link ${page === 'profile' ? 'active' : ''}" href="${baseHref}pages/profile.html">👤 Profile</a>
            <a class="nav-link ${page === 'settings' ? 'active' : ''}" href="${baseHref}pages/settings.html">⚙️ Settings</a>
            <a class="nav-link ${page === 'creator-dashboard' ? 'active' : ''}" href="${baseHref}pages/creator-dashboard.html">📈 Creator</a>
          </div>
          <div class="mt-4 p-3 rounded-4 bg-primary-subtle text-primary">
            <h6 class="fw-bold">Pulse Premium</h6>
            <p class="small mb-3">Unlock advanced creator analytics and live co-working spaces.</p>
            <a href="${baseHref}pages/premium.html" class="btn btn-primary-gradient w-100">Explore Premium</a>
          </div>
        </aside>
        <main class="main-column">
          ${content}
        </main>
      </div>
    </div>
  `;

  attachThemeToggle(root);

  const mobileToggle = root.querySelector('#mobile-menu-toggle');
  const mobileNav = root.querySelector('#mobile-nav');
  if (mobileToggle && mobileNav) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('show');
      mobileNav.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
      mobileToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('show');
        mobileNav.setAttribute('aria-hidden', 'true');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
}

function renderLandingPage(root) {
  root.innerHTML = `
    <div class="topbar border-bottom-0 shadow-none bg-transparent">
      <div class="container-fluid d-flex justify-content-between align-items-center">
        <div class="fw-bold text-gradient fs-4 d-flex align-items-center gap-2">
          <span class="avatar avatar-sm">P</span> Pulse
        </div>
        <button class="btn btn-outline-secondary" data-theme-toggle aria-label="Toggle theme"></button>
      </div>
    </div>
    <div class="page-shell pt-0">
      <div class="container py-5">
        <div class="hero-grid">
          <div class="animate-in">
            <div class="hero-badge mb-3">✨ Where Every Moment Goes Live</div>
            <h1 class="display-4 fw-bold mb-3">A premium social layer for creators, teams, and global communities.</h1>
            <p class="lead text-muted mb-4">Pulse blends the energy of social media with the clarity of modern SaaS—designed for real-time connection and polished storytelling.</p>
            <div class="d-flex gap-2 flex-wrap">
              <a href="${baseHref}pages/signup.html" class="btn btn-primary-gradient btn-lg">Create account</a>
              <a href="${baseHref}pages/login.html" class="btn btn-outline-primary btn-lg">Sign in</a>
            </div>
            <div class="d-flex gap-4 mt-4 flex-wrap">
              <span class="user-pill">⚡ Live updates</span>
              <span class="user-pill">🎯 Premium spaces</span>
              <span class="user-pill">💬 Creator tools</span>
            </div>
          </div>
          <div class="hero-visual p-4 animate-in">
            <div class="glass-card p-3 rounded-4 mb-3">
              <div class="d-flex justify-content-between align-items-center">
                <div>
                  <div class="fw-semibold">Pulse Studio</div>
                  <div class="small text-muted">Realtime social workspace</div>
                </div>
                <span class="badge bg-success">Live</span>
              </div>
            </div>
            <div class="glass-card p-3 rounded-4">
              <div class="d-flex align-items-center gap-2 mb-2">
                <div class="avatar">P</div>
                <div>
                  <div class="fw-semibold">Parker Lane</div>
                  <div class="small text-muted">@parker</div>
                </div>
              </div>
              <div class="small text-muted">Launching a calmer social feed with richer creator tools and immersive community spaces.</div>
              <div class="mt-3 d-flex gap-2">
                <span class="stat-pill">🔥 1.4k reactions</span>
                <span class="stat-pill">📈 +18% reach</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderAuthPage(root, mode) {
  root.innerHTML = `
    <div class="topbar border-bottom-0 shadow-none bg-transparent">
      <div class="container-fluid d-flex justify-content-between align-items-center">
        <a href="${baseHref}index.html" class="fw-bold text-gradient fs-4 d-flex align-items-center gap-2 text-decoration-none">
          <span class="avatar avatar-sm">P</span> Pulse
        </a>
        <button class="btn btn-outline-secondary" data-theme-toggle aria-label="Toggle theme"></button>
      </div>
    </div>
    <div class="page-shell pt-0">
      <div class="auth-card glass-card rounded-4 animate-in">
        <div class="text-center mb-4">
          <div class="fw-bold text-gradient fs-3">Pulse</div>
          <p class="text-muted mb-0">${mode === 'login' ? 'Welcome back' : mode === 'signup' ? 'Begin your next chapter' : 'Reset your access'}</p>
        </div>
        <form id="auth-form">
          ${mode === 'signup' ? '<div class="mb-3"><label class="form-label">Full name</label><input class="form-control" /></div>' : ''}
          <div class="mb-3"><label class="form-label">Email</label><input class="form-control" type="email" /></div>
          ${mode === 'login' || mode === 'signup' ? '<div class="mb-3"><label class="form-label">Password</label><input class="form-control" type="password" /></div>' : ''}
          ${mode === 'signup' ? '<div class="mb-3 form-check"><input class="form-check-input" type="checkbox" /><label class="form-check-label">I agree to the terms.</label></div>' : ''}
          <button class="btn btn-primary-gradient w-100" type="submit">${mode === 'login' ? 'Sign in' : mode === 'signup' ? 'Create account' : 'Send reset link'}</button>
        </form>
        <div class="mt-3 small text-center">
          ${mode === 'login' ? `<a href="${baseHref}pages/forgot-password.html">Forgot password?</a>` : mode === 'signup' ? `<a href="${baseHref}pages/login.html">Already have an account?</a>` : `<a href="${baseHref}pages/login.html">Back to sign in</a>`}
        </div>
      </div>
    </div>
  `;
}

function attachAuthHandler(root, mode) {
  const form = root.querySelector('#auth-form');
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    localStorage.setItem('pulse-auth', 'true');
    showToast(mode === 'signup' ? 'Account created — welcome to Pulse.' : 'Welcome back to Pulse.', 'success');
    window.setTimeout(() => {
      window.location.href = `${baseHref}pages/home.html`;
    }, 250);
  });
}

function renderSettingsPage(root) {
  const store = getStore();
  root.innerHTML = `
    <div class="page-shell">
      <div class="glass-card rounded-4 p-4 animate-in">
        <h2 class="fw-bold mb-4">Settings</h2>
        <div class="list-stack">
          ${store.settings.map(s => `
            <div class="border rounded-3 p-3 d-flex justify-content-between align-items-center hover-lift">
              <span>${s.label}</span><span class="fw-semibold">${s.value}</span>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function renderCreatorPage(root) {
  root.innerHTML = `
    <div class="page-shell">
      <div class="glass-card rounded-4 p-4 animate-in">
        <h2 class="fw-bold mb-4">Creator dashboard</h2>
        <div class="grid-2">
          <div class="border rounded-3 p-3"><div class="section-title">Followers</div><div class="display-6 fw-bold">18.4k</div></div>
          <div class="border rounded-3 p-3"><div class="section-title">Engagement</div><div class="display-6 fw-bold">7.8%</div></div>
          <div class="border rounded-3 p-3"><div class="section-title">Reach</div><div class="display-6 fw-bold">56k</div></div>
          <div class="border rounded-3 p-3"><div class="section-title">Revenue</div><div class="display-6 fw-bold">Placeholder</div></div>
        </div>
      </div>
    </div>
  `;
}

function renderPremiumPage(root) {
  root.innerHTML = `
    <div class="page-shell">
      <div class="premium-card p-5 animate-in">
        <div class="hero-badge mb-3">💎 Pulse Premium</div>
        <h1 class="display-5 fw-bold mb-3">Unlock the most polished social experience for ambitious creators.</h1>
        <p class="text-muted mb-4">Advanced analytics, live rooms, and priority distribution tools are coming soon.</p>
        <button class="btn btn-primary-gradient">Join waitlist</button>
      </div>
    </div>
  `;
}

function render404Page(root) {
  root.innerHTML = `
    <div class="page-shell">
      <div class="empty-state glass-card rounded-4 p-5 animate-in">
        <h1 class="display-1 fw-bold text-gradient">404</h1>
        <p class="lead">The page you are looking for has not landed yet.</p>
        <a href="${baseHref}pages/home.html" class="btn btn-primary-gradient">Back home</a>
      </div>
    </div>
  `;
}

function renderExplorePage(root) {
  const store = getStore();
  root.innerHTML = `
    <div class="page-shell">
      <div class="glass-card rounded-4 p-4 animate-in">
        <h2 class="fw-bold mb-4">Explore</h2>
        <input class="form-control mb-4" placeholder="Search creators, topics, and places" />
        <div class="grid-2">
          <div class="border rounded-3 p-3 hover-lift">
            <div class="section-title">Trending posts</div>
            ${store.trends.map(t => `<div class="fw-semibold mt-2">${t.label} <span class="small text-muted fw-normal">(${t.posts})</span></div>`).join('')}
          </div>
          <div class="border rounded-3 p-3 hover-lift">
            <div class="section-title">Popular users</div>
            ${store.suggestions.map(s => `<div class="fw-semibold mt-2">${s.name} <span class="small text-muted fw-normal">(${s.handle})</span></div>`).join('')}
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderFollowersPage(root) {
  const store = getStore();
  root.innerHTML = `
    <div class="page-shell">
      <div class="glass-card rounded-4 p-4 animate-in">
        <h2 class="fw-bold mb-4">Followers</h2>
        <div class="list-stack">
          ${store.followers.map(f => `
            <div class="d-flex justify-content-between align-items-center border rounded-3 p-3 hover-lift">
              <div>
                <div class="fw-semibold">${f.name}</div>
                <div class="small text-muted">${f.handle}</div>
              </div>
              <button class="btn btn-sm btn-outline-secondary">Remove</button>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function renderFollowingPage(root) {
  const store = getStore();
  root.innerHTML = `
    <div class="page-shell">
      <div class="glass-card rounded-4 p-4 animate-in">
        <h2 class="fw-bold mb-4">Following</h2>
        <div class="list-stack">
          ${store.following.map(f => `
            <div class="d-flex justify-content-between align-items-center border rounded-3 p-3 hover-lift">
              <div>
                <div class="fw-semibold">${f.name}</div>
                <div class="small text-muted">${f.handle}</div>
              </div>
              <button class="btn btn-sm btn-outline-danger">Unfollow</button>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function renderEditProfilePage(root) {
  root.innerHTML = `
    <div class="page-shell">
      <div class="glass-card rounded-4 p-4 animate-in">
        <h2 class="fw-bold mb-4">Edit profile</h2>
        <div class="mb-3"><label class="form-label">Display name</label><input class="form-control" value="Parker Lane" /></div>
        <div class="mb-3"><label class="form-label">Bio</label><textarea class="form-control" rows="3">Building creator-first social tools for modern teams.</textarea></div>
        <button class="btn btn-primary-gradient">Save changes</button>
      </div>
    </div>
  `;
}

function renderPage(root) {
  if (page === 'home') {
    renderShell(root, '');
    renderHomePage(root.querySelector('.main-column'));
    return;
  }
  if (page === 'profile') {
    renderShell(root, '');
    renderProfilePage(root.querySelector('.main-column'));
    return;
  }
  if (page === 'notifications') {
    renderShell(root, '');
    renderNotificationsPage(root.querySelector('.main-column'));
    return;
  }
  if (page === 'messages') {
    renderShell(root, '');
    renderMessagesPage(root.querySelector('.main-column'));
    return;
  }
  if (page === 'bookmarks') {
    renderShell(root, '');
    renderBookmarksPage(root.querySelector('.main-column'));
    return;
  }
  if (page === 'settings') {
    renderShell(root, '');
    renderSettingsPage(root.querySelector('.main-column'));
    return;
  }
  if (page === 'creator-dashboard') {
    renderShell(root, '');
    renderCreatorPage(root.querySelector('.main-column'));
    return;
  }
  if (page === 'premium') {
    renderShell(root, '');
    renderPremiumPage(root.querySelector('.main-column'));
    return;
  }
  if (page === '404') {
    renderShell(root, '');
    render404Page(root.querySelector('.main-column'));
    return;
  }
  if (page === 'explore' || page === 'search') {
    renderShell(root, '');
    renderExplorePage(root.querySelector('.main-column'));
    return;
  }
  if (page === 'edit-profile') {
    renderShell(root, '');
    renderEditProfilePage(root.querySelector('.main-column'));
    return;
  }
  if (page === 'followers') {
    renderShell(root, '');
    renderFollowersPage(root.querySelector('.main-column'));
    return;
  }
  if (page === 'following') {
    renderShell(root, '');
    renderFollowingPage(root.querySelector('.main-column'));
    return;
  }
  renderShell(root, '');
  render404Page(root.querySelector('.main-column'));
}

window.addEventListener('DOMContentLoaded', () => {
  initTheme();
  const root = document.getElementById('app-root');
  if (page === 'landing') {
    renderLandingPage(root);
  } else if (['login', 'signup', 'forgot-password', 'reset-password'].includes(page)) {
    const authMode = page === 'login' ? 'login' : page === 'signup' ? 'signup' : 'forgot';
    renderAuthPage(root, authMode);
    attachAuthHandler(root, authMode);
  } else {
    renderPage(root);
  }
  attachThemeToggle(root);
});
