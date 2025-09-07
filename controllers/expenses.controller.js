import asyncWrapper from "../utils/asyncWrapper.js";
import CreateError from "../utils/createError.js";
import createCrudHandlers from "../utils/crudFactory.js";

const addExpense = asyncWrapper(async (req, res, next) => {
    const userId = req?.user?.id;
    if (!userId) return next(new CreateError("User not found.", 404, "fail"));

    const expensesCrud = createCrudHandlers("expenses", { id: userId });

    const { category, amount, date, note = null } = req.body;

    if (amount == null || !category || !date) {
        return next(
            new CreateError(
                "Missing data: amount, category, date are required.",
                400
            )
        );
    }

    const numAmount = Number(amount);
    if (!Number.isFinite(numAmount) || numAmount <= 0) {
        return next(new CreateError("Invalid amount.", 400));
    }

    const isoDate = String(date);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) {
        return next(new CreateError("Date must be YYYY-MM-DD.", 400));
    }

    const payload = {
        category,
        amount: numAmount,
        spent_at: isoDate,
        user_id: userId,
    };
    if (note) payload.note = note;

    const expenseRecord = await expensesCrud.create(payload);

    res.status(201).json({
        status: "success",
        data: {
            msg: "Expense record created successfully.",
            expense: expenseRecord,
        },
    });
});

const listExpenses = asyncWrapper(async (req, res, _) => {
    const userId = req?.user?.id;
    if (!userId) return next(new CreateError("User not found.", 404, "fail"));

    const expensesCrud = createCrudHandlers("expenses", { id: userId });

    let options = {};
    const raw = req?.query?.options;
    if (raw) {
        try {
            options = JSON.parse(decodeURIComponent(raw));
        } catch {
            options = {};
        }
    }

    const expenses = await expensesCrud.getAll(options);
    res.status(200).json({
        status: "success",
        data: {
            msg: "All expenses retrieved successfully.",
            expenses,
            filtersApplies: options,
        },
    });
});

const summarizeExpenses = asyncWrapper(async (req, res, next) => {
    const userId = req?.user?.id;
    if (!userId) return next(new CreateError("User not found.", 404, "fail"));

    const expensesCrud = createCrudHandlers("expenses", { id: userId });

    // Parse options from query
    let options = {};
    const raw = req?.query?.options;
    if (raw) {
        try {
            options = JSON.parse(decodeURIComponent(raw));
        } catch {
            return next(new CreateError("Invalid options format", 400));
        }
    }

    // Force at least a date filter (if user doesn’t provide, you could default to "this month")
    const hasDateFilter = options?.filter?.some((f) => f.column === "spent_at");
    if (!hasDateFilter) {
        return next(
            new CreateError("You must provide a date filter on spent_at", 400)
        );
    }

    // Fetch with unified options
    const allExpenses = await expensesCrud.getAll({
        ...options,
        orderBy: options?.orderBy ?? { column: "spent_at", ascending: false },
    });

    // Aggregate
    const byCategory = {};
    const overall = { min: null, max: null, total: 0, count: 0 };

    for (const e of allExpenses) {
        const amt = Number(e.amount) || 0;
        overall.total += amt;
        overall.count += 1;
        overall.min = overall.min == null ? amt : Math.min(overall.min, amt);
        overall.max = overall.max == null ? amt : Math.max(overall.max, amt);

        if (!byCategory[e.category]) {
            byCategory[e.category] = {
                min: amt,
                max: amt,
                total: amt,
                count: 1,
            };
        } else {
            const ref = byCategory[e.category];
            ref.min = Math.min(ref.min, amt);
            ref.max = Math.max(ref.max, amt);
            ref.total += amt;
            ref.count += 1;
        }
    }

    res.status(200).json({
        status: "success",
        data: {
            msg: `Expenses aggregated.`,
            overall,
            byCategory,
            appliedOptions: options, // helpful for debugging
        },
    });
});

const expensesController = {
    addExpense,
    listExpenses,
    summarizeExpenses,
};
export default expensesController;
