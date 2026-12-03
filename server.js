import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import helmet from "helmet";

import AdminRoutes from "./routes/adminRoute.js";
import ProductRoutes from "./routes/productRoute.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

const app = express();

app.use(express.json());
app.use(helmet());

app.use(cors({
    origin: "http://localhost:5173",
}));

// Admin Routes
app.use("/api/admins", AdminRoutes);

// Product Routes
app.use("/api/products", ProductRoutes);

mongoose.set("sanitizeFilter", true);

const startServer = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);

        console.log("MongoDB Atlas connected");

        app.listen(5000, () => {
            console.log(`Server is running on http://localhost:5000`);
        });

    } catch (error) {
        console.error("MongoDB Connection Failed", error);
        process.exit(1);
    }
};

startServer();