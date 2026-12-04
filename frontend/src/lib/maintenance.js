export async function getMaintenanceLogs(search) {
  const query = search ? `?search=${encodeURIComponent(search)}` : "";
  const response = await fetch(`/api/maintenance${query}`, {
    credentials: "include",
  });
  if (!response.ok) {
    throw new Error(`Error: ${response.statusText}`);
  }
  return response.json();
}
export async function createMaintenanceLog(data) {
  const response = await fetch("/api/maintenance", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
    credentials: "include",
  });
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || `Error: ${response.statusText}`);
  }
  return response.json();
}
export async function updateMaintenanceLog(id, data) {
  const response = await fetch(`/api/maintenance/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
    credentials: "include",
  });
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || `Error: ${response.statusText}`);
  }
  return response.json();
}
export async function completeMaintenanceLog(id) {
  const response = await fetch(`/api/maintenance/${id}/complete`, {
    method: "POST",
    credentials: "include",
  });
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || `Error: ${response.statusText}`);
  }
  return response.json();
}
export async function getMaintenanceAlerts() {
  const response = await fetch("/api/maintenance/alerts", { credentials: "include" });
  if (!response.ok) throw new Error("Could not load maintenance alerts.");
  return response.json();
}
