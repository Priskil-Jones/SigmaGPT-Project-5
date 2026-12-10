import express from "express";
import "dotenv/config";
import cors from "cors";
import mongoose from "mongoose";
import chatRoutes from "./routes/ChatRouter.js";
import authRoutes from "./routes/AuthRouter.js";

const app = express();
const PORT = 8080;

app.use(express.json());
app.use(cors());

app.use("/api", chatRoutes);
app.use("/auth", authRoutes);

const connectDB = async()=> {
    try {
        await mongoose.connect(process.env.MONGODB_URL);
        console.log("Connected with database");
    } catch(err) {
        console.log("Failed to connect with DB:", err);
    }
}

app.listen(PORT, ()=> {
    console.log(`server running on ${PORT}`);
    connectDB();
});