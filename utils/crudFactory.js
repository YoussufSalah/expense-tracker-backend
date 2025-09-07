import supabase from "../config/supabase.js";
import CreateError from "./createError.js";

const createCrudHandlers = (table, user = {}) => ({
    async getAll(options = {}) {
        let query = supabase.from(table).select("*");

        // Enforce per-user isolation
        if (user && user.id) {
            query = query.eq("user_id", user.id);
        }

        const { page, pageSize, limit, offset, orderBy, filter } = options;

        // Pagination
        if (page && pageSize) {
            const start = Math.max(0, (page - 1) * pageSize);
            const end = start + pageSize - 1;
            query = query.range(start, end);
        } else if (typeof limit === "number") {
            const safeLimit = Math.max(1, limit);
            if (typeof offset === "number") {
                const start = Math.max(0, offset);
                const end = start + safeLimit - 1;
                query = query.range(start, end);
            } else {
                query = query.limit(safeLimit);
            }
        } else if (typeof offset === "number") {
            const start = Math.max(0, offset);
            query = query.range(start, start + 999); // MVP-safe window
        }

        // Ordering
        if (orderBy) {
            if (Array.isArray(orderBy)) {
                orderBy.forEach((order) => {
                    query = query.order(order.column, {
                        ascending: order.ascending ?? true,
                    });
                });
            } else {
                query = query.order(orderBy.column, {
                    ascending: orderBy.ascending ?? true,
                });
            }
        }

        // Filters
        if (filter) {
            const apply = (f) => {
                if (!(f.op && f.column && "value" in f)) {
                    throw new CreateError("Invalid filter object", 400);
                }
                switch (f.op) {
                    case "eq":
                        query = query.eq(f.column, f.value);
                        break;
                    case "neq":
                        query = query.neq(f.column, f.value);
                        break;
                    case "gt":
                        query = query.gt(f.column, f.value);
                        break;
                    case "gte":
                        query = query.gte(f.column, f.value);
                        break;
                    case "lt":
                        query = query.lt(f.column, f.value);
                        break;
                    case "lte":
                        query = query.lte(f.column, f.value);
                        break;
                    case "is":
                        query = query.is(f.column, f.value);
                        break;
                    case "in":
                        query = query.in(f.column, f.value);
                        break;
                    default:
                        throw new CreateError(
                            "Invalid supabase operator.",
                            403
                        );
                }
            };
            Array.isArray(filter) ? filter.forEach(apply) : apply(filter);
        }

        const { data, error } = await query;
        if (error) throw error;
        return data;
    },

    async getOne(id) {
        const { data, error } = await supabase
            .from(table)
            .select("*")
            .eq("id", id)
            .single();
        if (error) throw error;
        return data;
    },

    async create(payload) {
        const { data, error } = await supabase
            .from(table)
            .insert(payload)
            .select()
            .single();
        if (error) throw error;
        return data;
    },

    async update(id, payload) {
        const { data, error } = await supabase
            .from(table)
            .update(payload)
            .eq("id", id)
            .select()
            .maybeSingle();
        if (error) throw error;
        return data;
    },

    async delete(id) {
        const { error } = await supabase.from(table).delete().eq("id", id);
        if (error) throw error;
        return { success: true };
    },
});

export default createCrudHandlers;
