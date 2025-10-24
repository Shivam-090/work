import { useState } from "react";
import API from "../../services/api";

export default function TrackShipment() {
  const [trackingId, setTrackingId] = useState("");
  const [shipment, setShipment] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    setShipment(null);
    setError("");
    setLoading(true);

    try {
      const res = await API.get(`/shipments/${trackingId}`);
      setShipment(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Shipment not found");
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setTrackingId("");
    setShipment(null);
    setError("");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <h1 className="text-3xl font-bold text-blue-600 mb-6">Track Shipment 🚚</h1>

      <form
        onSubmit={handleSearch}
        className="flex flex-col items-center gap-3 w-full max-w-md bg-white p-6 rounded shadow"
      >
        <input
          type="text"
          placeholder="Enter Tracking ID"
          value={trackingId}
          onChange={(e) => setTrackingId(e.target.value)}
          className="border p-2 w-full rounded"
          required
        />
        <div className="flex gap-3 w-full">
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 flex-1"
          >
            {loading ? "Searching..." : "Track"}
          </button>
          <button
            type="button"
            onClick={handleClear}
            className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500 flex-1"
          >
            Clear
          </button>
        </div>
      </form>

      {/* Shipment Details */}
      {shipment && (
        <div className="mt-6 bg-white p-6 rounded shadow w-full max-w-md">
          <h2 className="text-xl font-semibold mb-3">Shipment Details</h2>
          <p><strong>Shipment ID:</strong> {shipment.trackingId}</p>
          <p><strong>Sender:</strong> {shipment.senderName}</p>
          <p><strong>Receiver:</strong> {shipment.receiverName}</p>
          <p><strong>Origin:</strong> {shipment.origin}</p>
          <p><strong>Destination:</strong> {shipment.destination}</p>
          <p><strong>Status:</strong> {shipment.status}</p>
        </div>
      )}

      {error && <p className="text-red-500 mt-4">{error}</p>}
    </div>
  );
}
