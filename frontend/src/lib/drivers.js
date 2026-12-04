export const DriverStatus = {
  AVAILABLE: "AVAILABLE",
  ON_TRIP: "ON_TRIP",
  OFF_DUTY: "OFF_DUTY",
  SUSPENDED: "SUSPENDED",
};
async function parseError(response) {
  try {
    const body = await response.json();
    return body.error ?? "Request failed";
  } catch {
    return "Request failed";
  }
}
export async function getDrivers(filters) {
  const params = new URLSearchParams();
  if (filters?.search) params.append("search", filters.search);
  if (filters?.sortBy) params.append("sortBy", filters.sortBy);
  if (filters?.sortOrder) params.append("sortOrder", filters.sortOrder);
  const query = params.toString() ? `?${params.toString()}` : "";
  const response = await fetch(`/api/drivers${query}`, {
    credentials: "include",
  });
  if (!response.ok) throw new Error(await parseError(response));
  return response.json();
}
export async function getAvailableDrivers() {
  const response = await fetch("/api/drivers/available", {
    credentials: "include",
  });
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || `Error: ${response.statusText}`);
  }
  return response.json();
}
export async function createDriver(data) {
  const response = await fetch("/api/drivers", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error(await parseError(response));
  return response.json();
}
export async function updateDriver(id, data) {
  const response = await fetch(`/api/drivers/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error(await parseError(response));
  return response.json();
}
export const LOW_SAFETY_SCORE_THRESHOLD = 70;
export const LICENSE_EXPIRY_WARNING_DAYS = 30;
export const SAFETY_SCORE_MIN = 0;
export const SAFETY_SCORE_MAX = 100;
export const INDIAN_MOBILE_DIGITS = 10;
export const INDIAN_MOBILE_PATTERN = "[6-9][0-9]{9}";
export const INDIAN_MOBILE_COUNTRY_CODE = "+91";
export function isLicenseExpired(driver) {
  return new Date(driver.licenseExpiry).getTime() < Date.now();
}
export function isLicenseExpiringSoon(driver) {
  const msUntilExpiry = new Date(driver.licenseExpiry).getTime() - Date.now();
  const daysUntilExpiry = msUntilExpiry / (1000 * 60 * 60 * 24);
  return daysUntilExpiry >= 0 && daysUntilExpiry <= LICENSE_EXPIRY_WARNING_DAYS;
}
export function isLowSafetyScore(driver) {
  return driver.safetyScore < LOW_SAFETY_SCORE_THRESHOLD;
}
export async function updateDriverStatus(id, status) {
  const response = await fetch(`/api/drivers/${id}/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ status }),
  });
  if (!response.ok) throw new Error(await parseError(response));
  return response.json();
}
