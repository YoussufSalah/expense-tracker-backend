import CreateError from "../utils/createError.js";
import supabase from "../config/supabase.js";
import asyncWrapper from "../utils/asyncWrapper.js";

const protect = asyncWrapper(async (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith("Bearer "))
        return next(new CreateError("No token provided", 401));

    const token = authHeader.split(" ")[1];

    const {
        data: { user },
        error,
    } = await supabase.auth.getUser(token);
    if (error || !user)
        return next(new CreateError("Invalid or expired token", 401));

    console.log(user);

    const { data: fullUser, error: fetchError } = await supabase
        .from("users")
        .select("*")
        .eq("id", user.id)
        .single();

    if (fetchError)
        return next(
            new CreateError(`Can not find user with id ${user.id}`, 404, "fail")
        );

    if (!fullUser)
        return next(new CreateError("User not found in local DB", 404));
    req.user = fullUser;
    next();
});

export default protect;
