import React, { useEffect, useState } from "react";
import axios from "axios";
import EventCard from "../components/EventCard";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function SocietyDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const fetchMyEvents = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:3000/api/events/my-society", { headers: { Authorization: `Bearer ${token}` }});
        setEvents(res.data);
      } catch (error) {
        console.error("Error fetching society events:", error);
      }
    };
    fetchMyEvents();
  }, []);

  return (
    <div className="bg-white min-h-screen p-6 pt-28">
      <div className="bg-(--seven) shadow-sm shadow-gray-500 rounded-lg p-6 flex justify-between">
        <h1 className="text-2xl font-semibold">Society Dashboard</h1>
        <button
          onClick={() => navigate("/society/create-event")}
          className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg transition-all duration-300 hover:scale-[1.02]"
        >
          + Create Event
        </button>
      </div>

      <h2 className="mt-4 text-lg font-medium">Your Events</h2>

      {events.length === 0 ? (
        <p className="text-gray-500 mt-2">No events available.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
          {events.map((event) => (
            <EventCard key={event._id} event={event} isSocietyView />
          ))}
        </div>
      )}
    </div>
  );
}

export default SocietyDashboard;
