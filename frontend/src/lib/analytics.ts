const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

const VISITOR_KEY = 'safco-visitor-id';
const SESSION_KEY = 'safco-session-id';

const createId = () => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;
};

const getVisitorId = () => {
  if (typeof window === 'undefined') return '';
  let visitorId = localStorage.getItem(VISITOR_KEY);
  if (!visitorId) {
    visitorId = createId();
    localStorage.setItem(VISITOR_KEY, visitorId);
  }
  return visitorId;
};

const getSessionId = () => {
  if (typeof window === 'undefined') return '';
  let sessionId = sessionStorage.getItem(SESSION_KEY);
  if (!sessionId) {
    sessionId = createId();
    sessionStorage.setItem(SESSION_KEY, sessionId);
  }
  return sessionId;
};

export const trackPageView = (path: string) => {
  if (typeof window === 'undefined') return;

  const payload = {
    eventType: 'page_view',
    path,
    visitorId: getVisitorId(),
    sessionId: getSessionId(),
    referrer: document.referrer || '',
    source: 'Direct',
  };

  fetch(`${API_URL}/analytics/track`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    keepalive: true,
  }).catch(() => {
    // Analytics should never block UX
  });
};
