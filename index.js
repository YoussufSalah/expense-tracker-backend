import * as dotenv from "dotenv";
import express from "express";
import cors from "cors";
import routes from "./routes/index.routes.js";

dotenv.config({ quiet: true });

const app = express();

app.use(express.json());
app.use(cors({ origin: process.env.FRONTEND_URL }));

app.use("/api/", routes);

app.use((err, _, res, __) => {
    const statusCode = err.statusCode || 500;
    const status = err.status || "error";
    const message = err.message;
    const stack = err.stack;

    return res.status(statusCode).json({ status, data: { message, stack } });
});

const PORT = process.env.PORT || 3000;
app.listen(3000, () => console.log(`App is listening on port: ${PORT}`));
