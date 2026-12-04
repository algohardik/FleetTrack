export async function getDashboardSummary(filters) {
  const params = new URLSearchParams();
  if (filters?.type && filters.type !== "All") params.append("type", filters.type);
  if (filters?.status && filters.status !== "All") params.append("status", filters.status);
  if (filters?.region && filters.region !== "All") params.append("region", filters.region);
  if (filters?.search) params.append("search", filters.search);
  const query = params.toString() ? `?${params.toString()}` : "";
  const response = await fetch(`/api/dashboard/summary${query}`, {
    credentials: "include",
  });
  if (!response.ok) {
    throw new Error("Failed to fetch dashboard summary");
  }
  return response.json();
}
export async function getVehicleUtilization(days, region, signal) {
  const params = new URLSearchParams({ days });
  if (region) params.set("region", region);
  const response = await fetch(`/api/dashboard/utilization?${params}`, { credentials: "include", signal });
  if (!response.ok) throw new Error("Could not load vehicle utilization.");
  return response.json();
}
