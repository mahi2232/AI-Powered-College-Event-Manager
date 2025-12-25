import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

function EditEventForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [eventData, setEventData] = useState(null);
  const [loading, setLoading] = useState(true);

  // to Fetch event data
  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/api/events/${id}`);
        setEventData(res.data);
      } catch (error) {
        console.error("Fetching error:", error);
        alert("Failed to load event details");
      } finally {
        setLoading(false);
      }
    };
    fetchEvent();
  }, [id]);

  if (loading) return <p className="text-center mt-4">Loading...</p>;
  if (!eventData) return <p className="text-center mt-4">Event not found.</p>;

  // to Handle form input
  const handleChange = (e) => {
    setEventData({ ...eventData, [e.target.name]: e.target.value });
  };

  // to Correct tags handling
  const handleTagsChange = (e) => {
    setEventData({
      ...eventData,
      tags: e.target.value.split(",").map((tag) => tag.trim()),
    });
  };

  // to Submit updated data
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");

      const response = await axios.put(
        `http://localhost:3000/api/events/edit/${id}`,
        eventData,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      toast.success("Changes saved successfully!");
      navigate("/society");
    } catch (error) {
      toast.error("Failed to update event");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-6 pt-28">
      <div className="w-full max-w-2xl bg-(--seven) shadow-md shadow-black rounded-lg p-6">
        <h2 className="text-2xl font-semibold mb-4">Edit Event</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            name="title"
            value={eventData.title}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          />
          <textarea
            name="description"
            value={eventData.description}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          />
          <input
            name="date"
            value={eventData.date}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          />
          <input
            name="tags"
            value={eventData.tags?.join(", ")}
            onChange={handleTagsChange}
            className="border p-2 rounded"
            required
          />
          <input
            name="image"
            value={eventData.image}
            onChange={handleChange}
            className="border p-2 rounded"
          />
          <input
            name="registrationLink"
            placeholder="Google Form Link (optional)"
            value={eventData.registrationLink}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          />
          <button
            type="submit"
            className="bg-gray-700 text-white py-2 rounded-md hover:bg-gray-800 transition-all duration-300 hover:scale-[1.02]"
          >
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
}

export default EditEventForm;
