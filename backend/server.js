import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config({ quiet: true });

import connectDB from "./config/db.js";
import ShipmentRoutes from "./routes/ShipmentRoutes.js";
import AuthRoutes from "./routes/AuthRoutes.js"
import AiChatRoutes from "./routes/AiChatRoutes.js"

connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// Root test route
app.get("/", (req, res) => {
  res.send("Logistics API is running...");
});

// Shipment routes
app.use("/api/shipments", ShipmentRoutes);
app.use("/api/auth", AuthRoutes);
app.use("/api/chat", AiChatRoutes);

const PORT = process.env.PORT;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
