async function parseError(response) {
  try {
    const body = await response.json();
    return body.error ?? "Request failed";
  } catch {
    return "Request failed";
  }
}
export async function login(email, password) {
  const response = await fetch("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ email, password }),
  });
  if (!response.ok) throw new Error(await parseError(response));
  return await response.json();
}
export async function signup(email, password, name, role) {
  const response = await fetch("/api/auth/signup", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ email, password, name, role }),
  });
  if (!response.ok) throw new Error(await parseError(response));
  return await response.json();
}
export async function getCurrentUser() {
  const response = await fetch("/api/auth/me", {
    credentials: "include",
  });
  if (response.status === 401) return null;
  if (!response.ok) throw new Error(await parseError(response));
  return await response.json();
}
export async function logout() {
  const response = await fetch("/api/auth/logout", {
    method: "POST",
    credentials: "include",
  });
  if (!response.ok && response.status !== 401) {
    throw new Error(await parseError(response));
  }
}
