import { prisma } from "../../lib/prisma.js";
import { ConflictError, NotFoundError } from "../../utils/errors.js";
export async function listVehicles({ status, type, region, search, sortBy, sortOrder }) {
  const where = {
    ...(status && { status }),
    ...(type && { type }),
    ...(region && { region }),
    ...(search && {
      OR: [
        { regNumber: { contains: search, mode: "insensitive" } },
        { name: { contains: search, mode: "insensitive" } },
        { type: { contains: search, mode: "insensitive" } },
      ],
    }),
  };
  return prisma.vehicle.findMany({
    where,
    orderBy: { [sortBy]: sortOrder },
  });
}
export async function listAvailableVehicles() {
  return prisma.vehicle.findMany({
    where: { status: "AVAILABLE" },
    orderBy: { regNumber: "asc" },
  });
}
export async function getVehicle(id) {
  const vehicle = await prisma.vehicle.findUnique({ where: { id } });
  if (!vehicle) throw new NotFoundError("Vehicle not found");
  return vehicle;
}
export async function createVehicle(data) {
  return prisma.vehicle.create({ data });
}
export async function updateVehicle(id, data) {
  await getVehicle(id);
  return prisma.vehicle.update({ where: { id }, data });
}
export async function retireVehicle(id) {
  const vehicle = await getVehicle(id);
  if (vehicle.status === "ON_TRIP") {
    throw new ConflictError("Cannot retire a vehicle that is currently on a trip");
  }
  return prisma.vehicle.update({ where: { id }, data: { status: "RETIRED" } });
}
export async function deleteVehicle(id) {
  await getVehicle(id);
  // Using a transaction to delete dependent records if they exist (or relying on Prisma to throw if not cascaded)
  // We'll just delete the vehicle. If there are dependent trips, Prisma will throw a constraint error.
  return prisma.vehicle.delete({ where: { id } });
}
