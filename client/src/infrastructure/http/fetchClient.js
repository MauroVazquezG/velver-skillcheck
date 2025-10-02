// Rutas relativas + proxy de Vite en dev.

const API_BASE = import.meta.env.VITE_API_BASE || "/api";

export async function http(path, { method = "GET", body, headers } = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers: { "Content-Type": "application/json", ...headers },
    body: body ? JSON.stringify(body) : undefined,
    credentials: "include",
  });

  const json = await res.json().catch(() => null);

  if (!res.ok) {
    const msg =
      json?.message || json?.error || res.statusText || `HTTP ${res.status}`;
    throw new Error(msg);
  }

  return json?.data ?? json;
}
