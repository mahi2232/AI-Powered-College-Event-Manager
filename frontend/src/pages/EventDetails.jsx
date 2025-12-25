import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function EventDetails() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/api/events/${id}`);
        setEvent(res.data);
      } catch (error) {
        console.error("Error loading event details:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id]);

  if (loading) return <p className="text-center mt-4">Events loading...</p>;
  if (!event) return <p className="text-center mt-4">Event not found.</p>;

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6 pt-28 flex items-center justify-center">
      <div className="max-w-2xl w-full bg-(--seven) shadow-md shadow-black rounded-lg p-4 sm:p-6 space-y-4">

        <img
          src={event.image}
          alt={event.title}
          className="w-full h-48 sm:h-64 md:h-72 object-cover rounded-lg"
        />

        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
          {event.title}
        </h1>

        <p className="text-gray-700 leading-relaxed">
          {event.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {event.tags?.map((tag, index) => (
            <span key={index} className="bg-blue-100 px-2 py-1 text-xs rounded-md">
              #{tag}
            </span>
          ))}
        </div>

        <div className="space-y-1 text-gray-700">
          <p>📅 {new Date(event.date).toLocaleString()}</p>
          <p>🏛️ {event.society?.name}</p> 
        </div>

        {event.registrationLink && (
          <div className="pt-3">
            <a
              href={event.registrationLink}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center w-full bg-gray-700 hover:bg-gray-800 text-white px-4 py-2 rounded-lg transition-all duration-300 hover:scale-[1.02]"
            >
              Register Now
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

export default EventDetails;
