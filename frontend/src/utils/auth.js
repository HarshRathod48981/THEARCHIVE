const AUTH_STORAGE_KEY = 'archive_auth';

export const getApiBaseUrl = () => import.meta.env.VITE_API_URL || 'http://localhost:5001';

export const saveAuth = (payload) => {
  if (!payload?.token) return;
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(payload));
};

export const getAuth = () => {
  const raw = localStorage.getItem(AUTH_STORAGE_KEY);
  if (!raw) return null;

  try {
    return JSON.parse(raw);
  } catch (_error) {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    return null;
  }
};

export const clearAuth = () => {
  localStorage.removeItem(AUTH_STORAGE_KEY);
};

export const isAuthenticated = () => Boolean(getAuth()?.token);

export const authHeader = () => {
  const token = getAuth()?.token;
  if (!token) return {};
  return { Authorization: `Bearer ${token}` };
};
