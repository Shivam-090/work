import mongoose from "mongoose";

const shipmentSchema = new mongoose.Schema({
  trackingId: { type: String, required: true, unique: true },
  senderName: String,
  receiverName: String,
  origin: String,
  destination: String,
  currentLocation: String,
  status: { type: String, default: "Pending" },
  expectedDelivery: Date,
});

const Shipment = mongoose.model("Shipment", shipmentSchema);

export default Shipment;
