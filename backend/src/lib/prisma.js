import { PrismaClient } from "../../generated/prisma/index.js";
export const prisma = global.__prisma ?? new PrismaClient();
if (process.env.NODE_ENV !== "production") {
  global.__prisma = prisma;
}
