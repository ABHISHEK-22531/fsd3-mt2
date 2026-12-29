const rawBaseUrl = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace(/\/+$/, '');
const API_BASE_URL = rawBaseUrl.endsWith('/api') ? rawBaseUrl : `${rawBaseUrl}/api`;

const handleResponse = async (response) => {
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const details = Array.isArray(payload.errors) ? payload.errors.join(', ') : '';
    throw new Error(details || payload.message || `Request failed (${response.status})`);
  }
  return payload;
};

export const getItems = async (params = {}) => {
  const query = new URLSearchParams();

  if (params.search && params.search.trim()) {
    query.set('search', params.search.trim());
  }
  if (params.reportType && params.reportType !== 'All') {
    query.set('reportType', params.reportType);
  }
  if (params.category && params.category !== 'All') {
    query.set('category', params.category);
  }
  if (params.status && params.status !== 'All') {
    query.set('status', params.status);
  }

  const queryString = query.toString();
  const url = `${API_BASE_URL}/items${queryString ? `?${queryString}` : ''}`;
  const response = await fetch(url);
  return handleResponse(response);
};

export const getItemById = async (id) => {
  const response = await fetch(`${API_BASE_URL}/items/${id}`);
  return handleResponse(response);
};

export const createItem = async (itemData) => {
  const response = await fetch(`${API_BASE_URL}/items`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(itemData),
  });
  return handleResponse(response);
};

export const updateItem = async (id, updateData) => {
  const response = await fetch(`${API_BASE_URL}/items/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updateData),
  });
  return handleResponse(response);
};

export const deleteItem = async (id) => {
  const response = await fetch(`${API_BASE_URL}/items/${id}`, {
    method: 'DELETE',
  });
  return handleResponse(response);
};
