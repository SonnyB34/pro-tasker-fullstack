const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export async function api(path, { method = 'GET', body } = {}) {
  const token = localStorage.getItem('token');

  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    // convert JS Object to JSON Only if theres a body
    body: body ? JSON.stringify(body) : undefined,
  });
  // parse the reply if its not valid use {} instead of crashing
  const data = await response.json().catch(() => ({}));

  if (!response.ok) throw new Error(data.message || 'Something went wrong!');
  return data;
}
