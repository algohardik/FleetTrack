import { prisma } from "../../lib/prisma.js";
import { NotFoundError } from "../../utils/errors.js";
export async function listExpenses() {
  return prisma.expense.findMany({ include: { vehicle: true }, orderBy: { date: "desc" } });
}
export async function getExpense(id) {
  const expense = await prisma.expense.findUnique({ where: { id } });
  if (!expense) throw new NotFoundError("Expense not found");
  return expense;
}
export async function createExpense(data) {
  return prisma.expense.create({ data });
}
export async function updateExpense(id, data) {
  await getExpense(id);
  return prisma.expense.update({ where: { id }, data });
}
export async function deleteExpense(id) {
  await getExpense(id);
  await prisma.expense.delete({ where: { id } });
}
