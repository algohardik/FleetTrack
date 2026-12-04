import { prisma } from "../../lib/prisma.js";
import { NotFoundError } from "../../utils/errors.js";
export async function listFuelLogs() {
  return prisma.fuelLog.findMany({ include: { vehicle: true }, orderBy: { date: "desc" } });
}
export async function getFuelLog(id) {
  const log = await prisma.fuelLog.findUnique({ where: { id } });
  if (!log) throw new NotFoundError("Fuel log not found");
  return log;
}
export async function createFuelLog(data) {
  return prisma.fuelLog.create({ data });
}
export async function updateFuelLog(id, data) {
  await getFuelLog(id);
  return prisma.fuelLog.update({ where: { id }, data });
}
export async function deleteFuelLog(id) {
  await getFuelLog(id);
  await prisma.fuelLog.delete({ where: { id } });
}
