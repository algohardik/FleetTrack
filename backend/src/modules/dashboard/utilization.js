import { prisma } from "../../lib/prisma.js";
export const DAY_MS = 86_400_000;
function coveredTime(intervals) {
  let covered = 0;
  let previousEnd = -Infinity;
  for (const { start, end } of intervals.sort((a, b) => a.start - b.start)) {
    covered += Math.max(0, end - Math.max(start, previousEnd));
    previousEnd = Math.max(previousEnd, end);
  }
  return covered;
}
export async function getVehicleUtilization(days, region) {
  const end = new Date();
  const start = new Date(end.getTime() - days * DAY_MS);
  const vehicles = await prisma.vehicle.findMany({
    where: { status: { not: "RETIRED" } },
    select: {
      id: true,
      name: true,
      regNumber: true,
      region: true,
      trips: {
        where: {
          dispatchedAt: { lt: end },
          OR: [{ status: "DISPATCHED" }, { status: "COMPLETED", completedAt: { gt: start } }],
        },
        select: { dispatchedAt: true, completedAt: true },
      },
    },
  });
  const rows = vehicles
    .filter((vehicle) => !region || vehicle.region === region)
    .map(({ trips, ...vehicle }) => {
      const intervals = trips.flatMap((trip) => {
        if (!trip.dispatchedAt) return [];
        const from = Math.max(start.getTime(), trip.dispatchedAt.getTime());
        const to = Math.min(end.getTime(), (trip.completedAt ?? end).getTime());
        return to > from ? [{ start: from, end: to }] : [];
      });
      const time = coveredTime(intervals);
      return {
        ...vehicle,
        trips: intervals.length,
        hours: Math.round(time / 36_000) / 100,
        utilization: Math.round((time / (days * DAY_MS)) * 1000) / 10,
      };
    });
  rows.sort((a, b) => b.hours - a.hours || a.regNumber.localeCompare(b.regNumber));
  return {
    start,
    end,
    regions: [...new Set(vehicles.map(({ region }) => region))].sort(),
    rows,
  };
}
