import { useEffect, useState } from "react";
import API from "../../services/api";
import Navbar from "../../components/logistics/Navbar";

export default function Dashboard() {
  const [shipments, setShipments] = useState([]);
  const [formData, setFormData] = useState({
    trackingId: "",          // <-- changed from shipmentId
    senderName: "",
    receiverName: "",
    origin: "",
    currentLocation: "",
    destination: "",
    status: "Pending",
    expectedDelivery: "",     // optional, can add input later
  });
  const [editMode, setEditMode] = useState(false);
  const [editId, setEditId] = useState(null);

  // 🧭 Fetch all shipments
  const fetchShipments = async () => {
    try {
      const res = await API.get("/shipments");
      setShipments(res.data);
    } catch (err) {
      console.error("Error fetching shipments", err);
    }
  };

  useEffect(() => {
    fetchShipments();
  }, []);

  // 📨 Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ➕ Add or Update shipment
  const handleSubmit = async (e) => {
    e.preventDefault();
      console.log("Submitting shipment:", formData);  
    try {
      if (editMode) {
        await API.put(`/shipments/${editId}`, formData);
        setEditMode(false);
        setEditId(null);
      } else {
        await API.post("/shipments", formData);
      }
      setFormData({
        trackingId: "",
        senderName: "",
        receiverName: "",
        origin: "",
        currentLocation: "",
        destination: "",
        status: "Pending",
        expectedDelivery: "",
      });
      fetchShipments();
    } catch (err) {
      console.error("Error saving shipment", err);
    }
  };

  // ✏️ Edit shipment
  const handleEdit = (shipment) => {
  setFormData({
    trackingId: shipment.trackingId,
    senderName: shipment.senderName,
    receiverName: shipment.receiverName,
    origin: shipment.origin,
    currentLocation: shipment.currentLocation,
    destination: shipment.destination,
    status: shipment.status,
    expectedDelivery: shipment.expectedDelivery || "",
  });
  setEditMode(true);
  setEditId(shipment._id);
  window.scrollTo({ top: 0, behavior: "smooth" });
};

  // ❌ Delete shipment
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this shipment?")) return;
    try {
      await API.delete(`/shipments/${id}`);
      fetchShipments();
    } catch (err) {
      console.error("Error deleting shipment", err);
    }
  };


  

  return (
    <>

     <Navbar />
    
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-blue-600 mb-6 text-center">
        Logistics Dashboard 🚚
      </h1>

      {/* Add / Edit Shipment Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 shadow-md rounded-lg max-w-3xl mx-auto mb-8"
      >
        <h2 className="text-xl font-semibold mb-4">
          {editMode ? "Edit Shipment" : "Add New Shipment"}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            name="trackingId"
            placeholder="Tracking ID"
            value={formData.trackingId}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          />
          <input
            type="text"
            name="senderName"
            placeholder="Sender"
            value={formData.senderName}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          />
          <input
            type="text"
            name="receiverName"
            placeholder="Receiver"
            value={formData.receiverName}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          />
          <input
            type="text"
            name="origin"
            placeholder="Origin"
            value={formData.origin}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          />
          <input
            type="text"
            name="currentLocation"
            placeholder="Current Location"
            value={formData.currentLocation}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          />
          <input
            type="text"
            name="destination"
            placeholder="Destination"
            value={formData.destination}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          />
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="border p-2 rounded"
          >
            <option>Pending</option>
            <option>In Transit</option>
            <option>Delivered</option>
          </select>
        </div>
        <div className="flex justify-between mt-4">
          <button
            className={`${
              editMode ? "bg-yellow-500 hover:bg-yellow-600" : "bg-blue-600 hover:bg-blue-700"
            } text-white px-6 py-2 rounded`}
          >
            {editMode ? "Update Shipment" : "Add Shipment"}
          </button>

          {editMode && (
            <button
              type="button"
              onClick={() => {
                setEditMode(false);
                setFormData({
                    trackingId: "",
                    senderName: "",
                    receiverName: "",
                    origin: "",
                    currentLocation: "",
                    destination: "",
                    status: "Pending",
                    expectedDelivery: "",
                });
              }}
              className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* Shipment List */}
      <div className="max-w-5xl mx-auto bg-white shadow-md rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">All Shipments</h2>
        <table className="w-full  text-left border-collapse">
          <thead>
            <tr className="border-b">
              <th className="p-2">Shipment ID</th>
              <th className="p-2">Sender</th>
              <th className="p-2">Receiver</th>
              <th className="p-2">Origin</th>
              <th className="p-2">Current Location</th>
              <th className="p-2">Destination</th>
              <th className="p-2">Status</th>
              <th className="p-2 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {shipments.length > 0 ? (
              shipments.map((ship) => (
                <tr key={ship._id} className="border-b hover:bg-gray-50">
                  <td className="p-2">{ship.trackingId}</td>
                  <td className="p-2">{ship.senderName}</td>
                  <td className="p-2">{ship.receiverName}</td>
                  <td className="p-2">{ship.origin}</td>
                  <td className="p-2">{ship.currentLocation}</td>
                  <td className="p-2">{ship.destination}</td>
                  <td className="p-2 font-medium">{ship.status}</td>
                  <td className="p-2 text-center flex gap-2 justify-center">
                    <button
                      onClick={() => handleEdit(ship)}
                      className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(ship._id)}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center p-4 text-gray-500">
                  No shipments found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
 </>
  );
}
