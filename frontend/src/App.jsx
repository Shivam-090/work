import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/logistics/ProtectedRoute";

// Logistics pages
import Login from "./pages/logistics/Login";
import Dashboard from "./pages/logistics/Dashboard";
import TrackShipment from "./pages/logistics/TrackShipment";

// Informative site
import Home from "./pages/Home";       // Landing page to choose between sites
import InfoSite from "./pages/info/InfoSite"; // Informative site main page
import Article from "./pages/info/Article";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Landing page for choosing site */}
        <Route path="/" element={<Home />} />

        {/* Logistics */}
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />
        <Route path="/track" element={<TrackShipment />} />

        {/* Informative site */}
        <Route path="/info" element={<InfoSite />} />
        <Route path="/info/article/:id" element={<Article />} />
      </Routes>
    </BrowserRouter>
  );
}
