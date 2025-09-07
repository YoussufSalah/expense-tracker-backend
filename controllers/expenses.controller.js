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

const summarizeExpensesByMonth = asyncWrapper(async (req, res, next) => {
    const userId = req?.user?.id;
    if (!userId) return next(new CreateError("User not found.", 404, "fail"));

    const expensesCrud = createCrudHandlers("expenses", { id: userId });

    const month = req.query.month; // expect 'YYYY-MM'
    if (!/^\d{4}-\d{2}$/.test(month)) {
        return next(new CreateError("month must be 'YYYY-MM'", 400));
    }

    const [yearStr, monthStr] = month.split("-");
    const year = Number(yearStr);
    const m = Number(monthStr); // 1..12

    // Build date strings to avoid TZ issues
    const start = `${year}-${String(m).padStart(2, "0")}-01`;
    const nextMonth = m === 12 ? 1 : m + 1;
    const nextMonthYear = m === 12 ? year + 1 : year;
    const endExclusive = `${nextMonthYear}-${String(nextMonth).padStart(
        2,
        "0"
    )}-01`;

    const allExpenses = await expensesCrud.getAll({
        filter: [
            { op: "gte", column: "spent_at", value: start },
            { op: "lt", column: "spent_at", value: endExclusive },
        ],
        orderBy: { column: "spent_at", ascending: false },
    });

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
            msg: `Expenses aggregated for ${month}.`,
            overall,
            byCategory,
        },
    });
});

const expensesController = {
    addExpense,
    listExpenses,
    summarizeExpensesByMonth,
};
export default expensesController;
