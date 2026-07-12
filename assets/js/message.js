import { getStore } from './store.js';

export function renderMessagesPage(root) {
  const store = getStore();
  const { conversations } = store;

  root.innerHTML = `
    <div class="page-shell">
      <div class="chat-shell animate-in">
        <div class="glass-card rounded-4 p-3">
          <div class="section-title">Messages</div>
          <div class="list-stack">
            ${conversations.map((item) => `
              <div class="conversation-item ${item.active ? 'active' : ''} hover-lift cursor-pointer">
                <div class="fw-semibold">${item.name}</div>
                <div class="small text-muted">${item.preview}</div>
              </div>
            `).join('')}
          </div>
        </div>
        <div class="glass-card rounded-4 p-4 d-flex flex-column h-100">
          <div class="d-flex justify-content-between align-items-center mb-3 border-bottom pb-3">
            <div>
              <h4 class="fw-bold mb-1">Ananya</h4>
              <div class="small text-muted">Typing…</div>
            </div>
            <button class="btn btn-sm btn-outline-primary">Media</button>
          </div>
          <div class="chat-history flex-grow-1 overflow-auto mb-3">
            <div class="border rounded-3 p-3 mb-3 bg-light dark-mode-surface">
              <div class="small text-muted mb-2">Ananya</div>
              <div>Can we review the new onboarding flow before launch?</div>
            </div>
            <div class="border rounded-3 p-3 bg-primary text-white ms-4">
              <div class="small text-white-50 mb-2">You</div>
              <div>Absolutely — I will share the updated preview in a few minutes.</div>
            </div>
          </div>
          <div class="mt-auto">
            <textarea class="form-control" rows="3" placeholder="Write a message..."></textarea>
            <div class="text-end mt-2">
              <button class="btn btn-primary-gradient">Send</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}
