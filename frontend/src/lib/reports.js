async function parseError(response) {
  try {
    const body = await response.json();
    return body.error ?? "Request failed";
  } catch {
    return "Request failed";
  }
}
export async function getFuelEfficiencyReport() {
  const response = await fetch("/api/reports/fuel-efficiency", { credentials: "include" });
  if (!response.ok) throw new Error(await parseError(response));
  return response.json();
}
export async function getFleetUtilizationReport() {
  const response = await fetch("/api/reports/fleet-utilization", { credentials: "include" });
  if (!response.ok) throw new Error(await parseError(response));
  return response.json();
}
export async function getOperationalCostReport() {
  const response = await fetch("/api/reports/operational-cost", { credentials: "include" });
  if (!response.ok) throw new Error(await parseError(response));
  return response.json();
}
export async function getVehicleRoiReport() {
  const response = await fetch("/api/reports/vehicle-roi", { credentials: "include" });
  if (!response.ok) throw new Error(await parseError(response));
  return response.json();
}
