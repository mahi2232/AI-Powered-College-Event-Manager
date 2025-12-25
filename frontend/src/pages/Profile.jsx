import React, { useEffect, useState } from "react";
import axios from "axios";

const INTEREST_OPTIONS = [
  "AI","ML","Web Development","App Development","Data Science",
  "Debate","GD","Mock Interview","Extempore","Games","Sports",
  "E-Sports","Coding","Quizes","Aptitude","Coding Challenges",
  "Workshop","Seminar","Tech","Cultural","Singing","Dancing",
  "Theatre","Design","Management","Presentation","Ideas",
  "Innovation","Cyber Security","Hackathon",
];

function Profile() {
  const [userInfo, setUserInfo] = useState(null);
  const [interests, setInterests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:3000/api/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });

        setUserInfo(res.data);
        setInterests(res.data.interests || []);
      } catch (err) {
        console.error("Failed to load profile", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const toggleInterest = (interest) => {
    setSaved(false);
    setInterests((prev) =>
      prev.includes(interest)
        ? prev.filter((i) => i !== interest)
        : [...prev, interest]
    );
  };

  const saveInterests = async () => {
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        "http://localhost:3000/api/profile/interests",
        { interests },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setSaved(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      console.error("Failed to save interests", err);
    }
  };

  if (loading) {
    return <p className="text-center mt-10">Loading profile...</p>;
  }

  return (
    <div className="min-h-screen bg-white pt-28">
      <div className="max-w-4xl mx-auto p-6">

        <div className="bg-(--seven) shadow-sm shadow-gray-900 rounded-lg p-4 mb-8">
          <h2 className="text-xl font-semibold">{userInfo.fullName}</h2>
          <p className="text-gray-600">{userInfo.email}</p>
        </div>

        {saved && (
          <div className="mb-4 p-3 bg-green-100 text-gray-700 rounded-md">
            Interests saved successfully ✅
          </div>
        )}

        <h1 className="text-3xl font-semibold font-serif mb-4">Your Interests</h1>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
          {INTEREST_OPTIONS.map((interest) => (
            <button
              key={interest}
              onClick={() => toggleInterest(interest)}
              className={`p-2 rounded-md text-sm shadow-sm shadow-gray-900 ${
                interests.includes(interest)
                  ? "bg-(--eight) text-white"
                  : "bg-(--seven) hover:bg-gray-400"
              }`}
            >
              {interest}
            </button>
          ))}
        </div>

        <button
          onClick={saveInterests}
          className="bg-gray-900 text-white px-7 py-3 rounded-md transition-all duration-300 hover:scale-[1.05] hover:shadow-sm hover:shadow-gray-900"
        >
          Save Interests
        </button>
      </div>
    </div>
  );
}

export default Profile;
