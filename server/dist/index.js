import express from "express";
import dotenv from "dotenv";
import cors from 'cors';
import { toNodeHandler } from "better-auth/node";
import { auth } from "./lib/auth.js";
import { registerRoutes } from "./routes/index.js";
import { errorHandler } from "./middleware/error-handler.middleware.js";
dotenv.config();
const app = express();
const PORT = process.env.PORT || 8081;
const clientUrl = process.env.CLIENT_URL || "http://localhost:3000";
app.use(cors({
    origin: clientUrl,
    credentials: true,
}));
app.all('/api/auth/{*any}', toNodeHandler(auth));
app.use(express.json());
registerRoutes(app);
app.get('/', (req, res) => {
    res.send("hello amana");
});
app.get('/health', (req, res) => {
    res.json({ status: "ok" });
});
app.use(errorHandler);
app.listen(PORT, () => {
    console.log(`server started on port ${PORT}`);
});
