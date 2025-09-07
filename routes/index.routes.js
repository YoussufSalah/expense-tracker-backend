import { Router } from "express";

const router = Router();

import authRoutes from "./auth.routes.js";
router.use("/auth", authRoutes);

import expensesRoutes from "./expenses.routes.js";
router.use("/expenses", expensesRoutes);

export default router;
