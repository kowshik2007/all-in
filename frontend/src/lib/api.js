const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';

export async function api(path, options = {}) {
  const token = localStorage.getItem('all-in-token');
  const isFormData = typeof FormData !== 'undefined' && options.body instanceof FormData;
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      ...(options.body && !isFormData ? { 'content-type': 'application/json' } : {}),
      ...(token ? { authorization: `Bearer ${token}` } : {}),
      ...options.headers
    }
  });
  if (!response.ok) {
    const result = await response.json().catch(() => ({}));
    throw new Error(result.error || `Request failed (${response.status}).`);
  }
  if (response.status === 204) return null;
  return response.json();
}
