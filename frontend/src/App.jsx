import React from "react";
import { Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import EventDetails from "./pages/EventDetails";
import Profile from "./pages/Profile";
import SocietyDashboard from "./pages/SocietyDashboard";
import CreateEventForm from "./pages/CreateEventForm";
import EditEventForm from "./pages/EditEventForm";

// Components
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// context
import { useAuth } from "./context/AuthContext";

function App() {
  const { loading } = useAuth(); // restores user automatically

  // loading text
  if (loading) return <p className="text-center mt-10">Loading...</p>;

  return (
    <>
      <Navbar />
      
      <Toaster
        position="top-right"
        toastOptions={{
          style: { fontSize: "0.9rem" },
        }}
      />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/event/:id" element={<EventDetails />} />
        <Route path="/profile" element={<Profile />} />

        <Route
          path="/society"
          element={
            <ProtectedRoute allowedRole="society">
              <SocietyDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/society/create-event"
          element={
            <ProtectedRoute allowedRole="society">
              <CreateEventForm />
            </ProtectedRoute>
          }
        />

        <Route
          path="/society/edit-event/:id"
          element={
            <ProtectedRoute allowedRole="society">
              <EditEventForm />
            </ProtectedRoute>
          }
        />

        <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />
      
      </Routes>

      <Footer />
    </>
  );
}

export default App;
