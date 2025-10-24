import { body, validationResult } from "express-validator";

// Validation rules for creating/updating shipment
export const shipmentValidationRules = [
  body("trackingId").notEmpty().withMessage("Tracking ID is required"),
  body("senderName").notEmpty().withMessage("Sender name is required"),
  body("receiverName").notEmpty().withMessage("Receiver name is required"),
  body("origin").notEmpty().withMessage("Origin is required"),
  body("destination").notEmpty().withMessage("Destination is required"),
  body("status").optional().isIn(["Pending", "In Transit", "Delivered"]).withMessage("Invalid status"),
  body("expectedDelivery").optional().isISO8601().withMessage("Invalid date format")
];

// Middleware to handle validation errors
export const validateShipment = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};
