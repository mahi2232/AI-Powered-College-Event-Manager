import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import bgImage from "../assets/hcst.jpg";

function Signup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "student",
  });

  const [societies, setSocieties] = useState([]);
  const [selectedSociety, setSelectedSociety] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSocieties = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/societies");
        setSocieties(res.data);
      } catch (err) {
        console.error("Failed to load societies");
      }
    };
    fetchSocieties();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      await axios.post("http://localhost:3000/api/auth/signup", {
        ...formData,
        societyId: formData.role === "society" ? selectedSociety : null,
      });

      toast.success("Account created! Please log in");
      navigate("/login");
    } catch (err) {
      const msg =
        err.response?.data?.message || "Signup failed. Please try again.";
      toast.error(msg);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-cover bg-center relative" style={{backgroundImage: `url(${bgImage})`}}>
      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 w-full max-w-md bg-white/90 backdrop-blur-sm shadow-xl shadow-black rounded-lg p-6">
        <h1 className="text-2xl sm:text-3xl font-semibold mb-4 text-center text-black">
          Create Account
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
            required
            className="p-2 border border-black focus:ring-2 focus:ring-green-400 rounded-md"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="p-2 border border-black focus:ring-2 focus:ring-green-400 rounded-md"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
            className="p-2 border border-black focus:ring-2 focus:ring-green-400 rounded-md"
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
            className="p-2 border border-black focus:ring-2 focus:ring-green-400 rounded-md"
          />

          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="p-2 border border-black focus:ring-2 focus:ring-green-400 rounded-md"
          >
            <option value="student" className="text-black">Student</option>
            <option value="society" className="text-black">Society</option>
          </select>

          {formData.role === "society" && (
            <select
              value={selectedSociety}
              onChange={(e) => setSelectedSociety(e.target.value)}
              required
              className="p-2 border border-black focus:ring-2 focus:ring-green-400 rounded-md"
            >
              <option value="">Select Society</option>
              {societies.map((soc) => (
                <option key={soc._id} value={soc._id}>
                  {soc.name}
                </option>
              ))}
            </select>
          )}

          <button
            type="submit"
            className="w-full bg-green-800 hover:bg-green-600 shadow-sm hover:shadow-lg shadow-black text-white py-2 rounded-md"
          >
            Sign Up
          </button>
        </form>

        <div className="text-sm text-center mt-4">
          Already have an account?{" "}
          <Link to="/login" className="text-black hover:underline">
            Login
          </Link>
        </div>
      </div>
    </div>
  );

}

export default Signup;
