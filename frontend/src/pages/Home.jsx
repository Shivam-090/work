import { useNavigate } from "react-router-dom";
import Login from "./logistics/Login";
import { Routes, Route } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-8 bg-blue-50">
      <h1 className="text-4xl font-bold text-blue-600">Welcome!</h1>
      <p className="text-gray-700 text-lg">Choose where you want to go:</p>

      <div className="flex flex-col md:flex-row gap-6">
        <button
          onClick={() => navigate("/login")}
          className="bg-blue-600 text-white px-6 py-4 rounded hover:bg-blue-700"
        >
          Go to Logistics Dashboard
        </button>

        <button
          onClick={() => navigate("/info")}
          className="bg-green-600 text-white px-6 py-4 rounded hover:bg-green-700"
        >
          Go to Informative Site
        </button>
      </div>
    </div>
  );
}
