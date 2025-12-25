import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

function CreateEventForm() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [eventData, setEventData] = useState({
    title: "",
    description: "",
    date: "",
    location: "",
    tags: "",
    image: "",
    registrationLink: "",
  });

  const handleChange = (e) => {
    setEventData({ ...eventData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const formattedEvent = {
        ...eventData,
        tags: eventData.tags
          ? eventData.tags.split(",").map((tag) => tag.trim())
          : [],
      };

      await axios.post(
        "http://localhost:3000/api/events/create",
        formattedEvent,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success("Event created successfully!");
      navigate("/society");
    } catch (error) {
      console.error("Error creating event:", error.response?.data || error);
      toast.error(error.response?.data?.message || "Failed to create event");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-6 pt-28">
      <div className="w-full max-w-2xl bg-(--seven) shadow-md shadow-black rounded-lg p-6">
        <h1 className="text-2xl font-semibold text-center mb-6">
          Create New Event
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            name="title"
            placeholder="Event Title"
            value={eventData.title}
            onChange={handleChange}
            required
            className="p-2 border rounded-md"
          />

          <input
            type="datetime-local"
            name="date"
            value={eventData.date}
            onChange={handleChange}
            required
            className="p-2 border rounded-md"
          />

          <textarea
            name="description"
            placeholder="Event Description"
            value={eventData.description}
            onChange={handleChange}
            required
            className="p-2 border rounded-md"
          />

          <input
            type="text"
            name="location"
            placeholder="Location"
            value={eventData.location}
            onChange={handleChange}
            required
            className="p-2 border rounded-md"
          />

          <input
            type="text"
            name="tags"
            placeholder="Tags (comma separated)"
            value={eventData.tags}
            onChange={handleChange}
            className="p-2 border rounded-md"
          />

          <input
            type="url"
            name="image"
            placeholder="Banner Image URL"
            value={eventData.image}
            onChange={handleChange}
            className="p-2 border rounded-md"
          />

          <input
            type="url"
            name="registrationLink"
            placeholder="Registration Link"
            value={eventData.registrationLink}
            onChange={handleChange}
            className="p-2 border rounded-md"
          />

          <button
            type="submit"
            className="bg-gray-700 text-white py-2 rounded-md hover:bg-gray-800 transition-all duration-300 hover:scale-[1.02]"
          >
            Create Event
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreateEventForm;
