import { Router } from "express";
import { z } from "zod";
import { getVehicleUtilization } from "./utilization.js";
import { asyncHandler } from "../../utils/asyncHandler.js";
import { requireAuth, requireRole } from "../../middleware/auth.js";
import * as dashboardService from "./service.js";
import { dashboardQuerySchema } from "./validation.js";
const router = Router();
router.use(requireAuth);
router.get(
  "/utilization",
  requireRole("FLEET_MANAGER", "DRIVER"),
  asyncHandler(async (req, res) => {
    const { days, region } = z
      .object({
        days: z.enum(["7", "30", "90"]).default("30"),
        region: z.string().trim().min(1).max(100).optional(),
      })
      .parse(req.query);
    res.json(await getVehicleUtilization(Number(days), region));
  }),
);
router.get(
  "/summary",
  requireRole("DRIVER"), // DRIVER acts as Dispatcher
  asyncHandler(async (req, res) => {
    const filters = dashboardQuerySchema.parse(req.query);
    res.json(await dashboardService.getSummary(filters));
  }),
);
export default router;
