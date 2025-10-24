import { useState } from "react";
import API from "../../services/api";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({ username: "", email: "", password: "", confirmPassword: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Password match validation for registration
    if (isRegister && formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }

    try {
      const endpoint = isRegister ? "/auth/register" : "/auth/login";
      const payload = isRegister
        ? { username: formData.username, email: formData.email, password: formData.password }
        : { username: formData.username, password: formData.password };

      const res = await API.post(endpoint, payload);

      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
    } catch (err) {
      setError(isRegister ? "Registration failed." : "Invalid credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-8 shadow-lg rounded-xl w-96 relative">
        <h2 className="text-2xl font-bold mb-4 text-blue-600 text-center">
          {isRegister ? "Register Admin" : "Admin Login"}
        </h2>

        {error && <p className="text-red-500 mb-3 text-center">{error}</p>}

        {/* Username */}
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
          className="border w-full mb-3 p-2 rounded"
          required
        />

        {/* Email (only for Register) */}
        {isRegister && (
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="border w-full mb-3 p-2 rounded"
            required
          />
        )}

        {/* Password */}
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          className="border w-full mb-3 p-2 rounded"
          required
        />

        {/* Confirm Password (only for Register) */}
        {isRegister && (
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            className="border w-full mb-3 p-2 rounded"
            required
          />
        )}

        {/* Submit Button */}
        <button
          type="submit"
          className="bg-blue-600 text-white w-full py-2 rounded hover:bg-blue-700 flex items-center justify-center gap-2"
          disabled={loading}
        >
          {loading ? (
            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
            </svg>
          ) : null}
          {isRegister ? "Register" : "Login"}
        </button>

        {/* Toggle Login/Register */}
        <p className="text-center text-gray-600 mt-4">
          {isRegister ? "Already have an account?" : "Don't have an account?"}{" "}
          <button
            type="button"
            className="text-blue-600 hover:underline"
            onClick={() => {
              setIsRegister(!isRegister);
              setError("");
              setFormData({ username: "", email: "", password: "", confirmPassword: "" });
            }}
          >
            {isRegister ? "Login" : "Register"}
          </button>
        </p>
        <p className="text-center text-gray-600 mt-4">
            Or you can track a shipment without logging in:{" "}
                <button
                 type="button"
                 className="text-blue-600 hover:underline"
                 onClick={() => navigate("/track")}
                >
                Track Shipment
                </button>
        </p>
      </form>
    </div>    
  );
}
