import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import axios from "axios";

function EventCard({ event, isSocietyView = false }) {
  const navigate = useNavigate();
  const { userRole } = useAuth();

  const handleEdit = () => {
    try {
      navigate(`/society/edit-event/${event._id}`);
    } catch (error) {
      console.error("Navigation error:", error);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this event?")) return;
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://localhost:3000/api/events/delete/${event._id}`, {headers: { Authorization: `Bearer ${token}`}});
      alert("Event deleted!");
      window.location.reload();
    } catch {
      alert("Failed to delete event");
    }
  };

  return (
    <div className="bg-(--six) shadow-xl shadow-black rounded-xl overflow-hidden w-full sm:w-[320px] h-[480px] flex flex-col">

      <img
        src={event.image}
        alt={event.title}
        className="w-full h-[45%] object-cover rounded-t-lg"
      />

      <div className="p-4 flex flex-col gap-3 min-h-[260px]">
        <h2 className="text-lg font-semibold line-clamp-2 text-black sm:text-xl">
          {event.title}
        </h2>

        <p className="text-black line-clamp-3 text-sm sm:text-base">
          {event.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {event.tags?.map((tag, index) => (
            <span
              key={index}
              className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded-md sm:text-sm"
            >
              #{tag}
            </span>
          ))}
        </div>

        <div className="flex justify-between text-xs sm:text-sm text-black">
          <span>📅 {event.date}</span>
          <span>🏛️ {event.society?.name}</span>
        </div>

        {isSocietyView && userRole === "society" ? (
          <div className="flex justify-between gap-2">
            <button
              onClick={handleEdit}
              className="flex-1 bg-blue-950 transition-all duration-300 hover:bg-blue-800 hover:shadow-lg hover:shadow-black hover:scale-[1.02] text-white py-2 rounded-lg text-sm shadow-sm shadow-black"
            >
              Edit
            </button>
            <button
              onClick={handleDelete}
              className="flex-1 bg-gray-800 transition-all duration-300 hover:bg-gray-800 hover:shadow-lg hover:shadow-black hover:scale-[1.02] text-white py-2 rounded-lg text-sm shadow-sm shadow-black"
            >
              Delete
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-2 mt-auto">

            <Link
              to={`/event/${event._id}`}
              className="block bg-gray-900 transition-all duration-300 hover:bg-gray-800 hover:shadow-lg hover:shadow-black hover:scale-[1.02] text-white py-2 rounded-lg text-center  text-sm sm:text-base"
            >
              View Details
            </Link>
          </div>
        )}

      </div>
    </div>
  );
}

export default EventCard;
