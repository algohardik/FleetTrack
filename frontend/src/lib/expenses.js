async function parseError(response) {
  try {
    const body = await response.json();
    return body.error ?? "Request failed";
  } catch {
    return "Request failed";
  }
}
export async function getExpenses() {
  const response = await fetch("/api/expenses", { credentials: "include" });
  if (!response.ok) throw new Error(await parseError(response));
  return response.json();
}
export async function createExpense(data) {
  const response = await fetch("/api/expenses", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error(await parseError(response));
  return response.json();
}
