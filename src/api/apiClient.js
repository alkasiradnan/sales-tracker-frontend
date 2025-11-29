const API = import.meta.env.VITE_API_URL;

export const api = async (path, options = {}) => {
  const token = localStorage.getItem("token");

  const response = await fetch(API + path, {
    method: options.method || "GET",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {})
    },
    body: options.body ? JSON.stringify(options.body) : undefined
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) throw data;

  return data;
};
