import { Router } from "express";
import expensesController from "../controllers/expenses.controller.js";
import protect from "../middlewares/auth.middleware.js";

const router = Router();

router.use(protect);

router
    .route("/")
    .post(expensesController.addExpense)
    .get(expensesController.listExpenses);
router.get("/aggregate", expensesController.summarizeExpensesByMonth);

export default router;
