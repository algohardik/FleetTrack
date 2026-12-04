async function parseError(response) {
  try {
    const body = await response.json();
    return body.error ?? "Request failed";
  } catch {
    return "Request failed";
  }
}
export async function getFuelLogs() {
  const response = await fetch("/api/fuel", { credentials: "include" });
  if (!response.ok) throw new Error(await parseError(response));
  return response.json();
}
export async function createFuelLog(data) {
  const response = await fetch("/api/fuel", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error(await parseError(response));
  return response.json();
}
