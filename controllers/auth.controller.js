import supabase from "../config/supabase.js";
import CreateError from "../utils/createError.js";
import asyncWrapper from "../utils/asyncWrapper.js";
import createCrudHandlers from "../utils/crudFactory.js";

const usersCrud = createCrudHandlers("users");

const register = asyncWrapper(async (req, res, next) => {
    const { email, password, name = null } = req.body;

    if (!email || !password) {
        return next(new CreateError("Email & password are required", 400));
    }

    if (!supabase) {
        return next(new CreateError("Database connection not available", 500));
    }

    const { data, error } = await supabase.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
    });
    if (error) return next(new CreateError(error.message, 400));

    const record = { email };
    if (name) record.name = name;
    const userRecord = await usersCrud.create(record);

    res.status(201).json({
        status: "success",
        data: {
            msg: "User registered successfully.",
            registeredUser: data.user,
            userRecord,
        },
    });
});

const login = asyncWrapper(async (req, res, next) => {
    const { email, password } = req.body;
    if (!supabase) {
        return next(new CreateError("Database connection not available", 500));
    }
    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
    });
    if (error) return next(new CreateError(error.message, 401));
    res.status(200).json({
        status: "success",
        session: data.session,
        user: data.user,
    });
});

const authController = {
    register,
    login,
};
export default authController;
