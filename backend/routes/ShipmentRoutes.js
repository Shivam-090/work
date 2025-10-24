import express from "express";

import {
  createShipment,
  getAllShipments,
  getShipmentByTrackingId,
  updateShipment,
  deleteShipment
} from "../controllers/ShipmentController.js";

const router = express.Router();

// Routes
router.post("/", createShipment); // Add shipment
router.get("/", getAllShipments); // Get all shipments
router.get("/:trackingId", getShipmentByTrackingId); // Get by tracking ID
router.put("/:id", updateShipment); // Update shipment
router.delete("/:id",  deleteShipment); // Delete shipment by ID


export default router;
