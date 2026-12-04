import { prisma } from "../../lib/prisma.js";
import { NotFoundError, ConflictError } from "../../utils/errors.js";
export async function listDrivers({ search, sortBy, sortOrder }) {
  const where = search
    ? {
        OR: [
          { name: { contains: search, mode: "insensitive" } },
          { licenseNumber: { contains: search, mode: "insensitive" } },
          { licenseCategory: { contains: search, mode: "insensitive" } },
          { contact: { contains: search, mode: "insensitive" } },
        ],
      }
    : {};
  return prisma.driverProfile.findMany({
    where,
    orderBy: { [sortBy]: sortOrder },
  });
}
export async function listAvailableDrivers() {
  return prisma.driverProfile.findMany({
    where: { status: "AVAILABLE", licenseExpiry: { gt: new Date() } },
    select: { id: true, name: true, licenseCategory: true },
    orderBy: { name: "asc" },
  });
}
export async function getDriver(id) {
  const driver = await prisma.driverProfile.findUnique({ where: { id } });
  if (!driver) throw new NotFoundError("Driver not found");
  return driver;
}
export async function createDriver(data) {
  return prisma.driverProfile.create({ data });
}
export async function updateDriver(id, data) {
  await getDriver(id);
  return prisma.driverProfile.update({ where: { id }, data });
}
export async function updateDriverStatus(id, status) {
  const driver = await getDriver(id);
  if (driver.status === "ON_TRIP") {
    throw new ConflictError("Cannot manually change status of a driver currently on a trip");
  }
  return prisma.driverProfile.update({ where: { id }, data: { status } });
}
