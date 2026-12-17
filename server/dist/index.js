import express from "express";
import dotenv from "dotenv";
dotenv.config();
const app = express();
const PORT = process.env.PORT || 8001;
app.get('/', (req, res) => {
    res.send("hello amana");
});
app.get('/health', (req, res) => {
    res.json({ status: "ok" });
});
app.listen(PORT, () => {
    console.log("server start at port 8001");
});
