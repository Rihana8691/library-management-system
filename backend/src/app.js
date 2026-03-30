import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import { CLIENT_URL } from "./config/env.js";
import authRoutes from "./routes/auth.routes.js";

console.log("í³¦ Before importing librarian routes...");
import librarianRoutes from "./routes/librarian.routes.js";
console.log("âœ… After importing librarian routes");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(cors({ origin: CLIENT_URL, credentials: true }));

app.use("/api/auth", authRoutes);
app.use("/api/librarians", librarianRoutes);

app.get("/health", (req, res) => {
    res.status(200).json({ status: "OK", message: "Server is running" });
});

export default app;
