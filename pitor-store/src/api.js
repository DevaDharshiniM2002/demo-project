const BASE = import.meta.env.VITE_API_URL || "/api";

export async function request(path, options = {}) {
  const res = await fetch(BASE + path, { headers: { "Content-Type": "application/json" }, ...options });
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const err = new Error(data?.message || `Request failed (${res.status})`);
    err.fieldErrors = data?.errors;
    throw err;
  }
  return data;
}

export const createOrder = (payload) => request("/orders", { method: "POST", body: JSON.stringify(payload) });
