import { getStore } from './store.js';

export function renderNotificationsPage(root) {
  const store = getStore();
  const { notifications } = store;

  root.innerHTML = `
    <div class="page-shell">
      <div class="glass-card rounded-4 p-4 animate-in">
        <h2 class="fw-bold mb-4">Notifications</h2>
        <div class="list-stack">
          ${notifications.map((item) => `
            <div class="d-flex justify-content-between align-items-center border rounded-3 p-3 hover-lift">
              <div>
                <div class="fw-semibold">${item.title}</div>
                <div class="small text-muted">${item.time}</div>
              </div>
              <span class="badge bg-primary-subtle text-primary">${item.type}</span>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}
