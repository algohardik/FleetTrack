import { Router } from "express";
import { asyncHandler } from "../../utils/asyncHandler.js";
import { requireAuth, requireRole } from "../../middleware/auth.js";
import * as maintenanceService from "./service.js";
import { createMaintenanceSchema, updateMaintenanceSchema } from "./validation.js";
const router = Router();
router.use(requireAuth);
router.use(requireRole("FLEET_MANAGER"));
router.get(
  "/",
  asyncHandler(async (req, res) => {
    const search = req.query.search;
    res.json(await maintenanceService.listMaintenance(search));
  }),
);
router.get(
  "/alerts",
  asyncHandler(async (_req, res) => {
    res.json(await maintenanceService.listMaintenanceAlerts());
  }),
);
router.get(
  "/:id",
  asyncHandler(async (req, res) => {
    res.json(await maintenanceService.getMaintenance(req.params.id));
  }),
);
router.post(
  "/",
  asyncHandler(async (req, res) => {
    const data = createMaintenanceSchema.parse(req.body);
    res.status(201).json(await maintenanceService.createMaintenance(data));
  }),
);
router.put(
  "/:id",
  asyncHandler(async (req, res) => {
    const data = updateMaintenanceSchema.parse(req.body);
    res.json(await maintenanceService.updateMaintenance(req.params.id, data));
  }),
);
router.post(
  "/:id/complete",
  asyncHandler(async (req, res) => {
    res.json(await maintenanceService.completeMaintenance(req.params.id));
  }),
);
export default router;
