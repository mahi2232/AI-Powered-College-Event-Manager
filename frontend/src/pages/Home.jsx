import React, { useEffect, useState } from "react";
import EventCard from "../components/EventCard";
import axios from "axios";
import heroBg from "../assets/five.jpg";

function Home() {
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);

  const [recommendedEvents, setRecommendedEvents] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTag, setSelectedTag] = useState("");
  const [selectedOrganizer, setSelectedOrganizer] = useState("");

  const [allTags, setAllTags] = useState([]);
  const [allOrganizers, setAllOrganizers] = useState([]);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/events/all");
        setEvents(res.data);

        const tags = new Set();
        res.data.forEach((event) => {
          event.tags?.forEach((t) => tags.add(t));
        });
        setAllTags([...tags]);

        const organizers = [...new Set(res.data.map((e) => e.society?.name).filter(Boolean))];
        setAllOrganizers(organizers);

        setFilteredEvents(res.data);
      } catch (error) {
        console.error("Failed to fetch events", error);
      }
    };

    fetchEvents();
  }, []);

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) return;

        const res = await axios.get(
          "http://localhost:3000/api/recommendations",
          { headers: { Authorization: `Bearer ${token}` } }
        );

        setRecommendedEvents(res.data);
      } catch {}
    };

    fetchRecommendations();
  }, []);

  useEffect(() => {
    let filtered = [...events];

    if (searchTerm.trim() !== "") {
      filtered = filtered.filter((event) =>
        event.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedTag !== "") {
      filtered = filtered.filter((event) =>
        event.tags?.includes(selectedTag)
      );
    }

    if (selectedOrganizer !== "") {
      filtered = filtered.filter(
        (event) => event.society?.name === selectedOrganizer
      );
    }

    setFilteredEvents(filtered);
  }, [searchTerm, selectedTag, selectedOrganizer, events]);

  return (
    <div className="min-h-screen bg-(--four)">

      {/* upper part */}
      <div className="relative h-[70vh] bg-cover bg-center" style={{backgroundImage: `url(${heroBg})`}}>
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative max-w-7xl mx-auto h-full px-6 pt-24">

          {/* search and filter part */}
          <div className="absolute top-30 right-6 flex flex-col sm:flex-row gap-3 w-[320px] sm:w-auto">
            <input
              type="text"
              placeholder="Search events..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="p-2 text-sm rounded-lg backdrop-blur-md bg-(--seven) shadow-sm shadow-black w-full sm:w-60"
            />

            <select
              value={selectedTag}
              onChange={(e) => setSelectedTag(e.target.value)}
              className="p-2 text-sm rounded-lg backdrop-blur-md bg-(--seven) shadow-sm shadow-black w-full sm:w-36"
            >
              <option value="">Tag</option>
              {allTags.map((tag, idx) => (
                <option key={idx} value={tag}>{tag}</option>
              ))}
            </select>

            <select
              value={selectedOrganizer}
              onChange={(e) => setSelectedOrganizer(e.target.value)}
              className="p-2 text-sm rounded-lg backdrop-blur-md bg-(--seven) shadow-sm shadow-black w-full sm:w-44"
            >
              <option value="">Organizer</option>
              {allOrganizers.map((org, idx) => (
                <option key={idx} value={org}>{org}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center h-full">
            <h1 className="text-7xl font-serif sm:text-6xl md:text-5xl font-bold text-white max-w-xl">
              Upcoming Events...
            </h1>
          </div>

        </div>
      </div>

      {/* main body */}
      <div className="max-w-7xl mx-auto px-6 py-10">
        {recommendedEvents.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Recommended for You
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommendedEvents.map((event) => (
                <EventCard key={event._id} event={event} />
              ))}
            </div>
          </div>
        )}

        <hr className="my-10 border-gray-400" />

        {filteredEvents.length === 0 ? (
          <p className="text-center text-gray-500 mt-10">
            No events found.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map((event) => (
              <EventCard key={event._id} event={event} />
            ))}
          </div>
        )}

      </div>
    </div>
  );

}

export default Home;
