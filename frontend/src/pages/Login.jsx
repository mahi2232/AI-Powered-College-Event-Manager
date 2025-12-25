import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import bgImage from "../assets/hcst.jpg";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: "student",
  });

  const [error, setError] = useState("");
  const message = location.state?.message; // message from signup redirect

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:3000/api/auth/login",
        formData
      );

      // token saved locallaly
      localStorage.setItem("token", response.data.token);

      // AuthContext part from backend
      login({
        token: response.data.token,
        user: response.data.user,
      });

      toast.success("Logged in successfully!");

      // role based redirection 
      if (response.data.user.role === "society") {
        navigate("/society");
      } else {
        navigate("/");
      }
    } catch (err) {
      const msg = err.response?.data?.message || "Invalid credentials";
      setError(msg);
      toast.error(msg);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-cover bg-center relative" style={{backgroundImage: `url(${bgImage})`}}>
      <div className="absolute inset-0 bg-black/50"></div>
      
      <div className="relative z-10 w-full max-w-md bg-white/90 backdrop-blur-sm shadow-xl shadow-black rounded-lg p-6">
        <h1 className="text-2xl text-black sm:text-3xl font-semibold text-center mb-4">
          Login
        </h1>

        {message && (
          <p className="text-green-600 text-sm text-center mb-3">{message}</p>
        )}

        {error && (
          <p className="text-red-500 text-sm text-center mb-2">{error}</p>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="p-2 border border-black rounded-md focus:ring-2 focus:ring-green-400"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
            className="p-2 border border-black rounded-md focus:ring-2 focus:ring-green-400"
          />

          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="p-2 border border-black rounded-md focus:ring-2 focus:ring-green-400"
          >
            <option value="student" className="text-black">Student</option>
            <option value="society" className="text-black">Society</option>
          </select>

          <button
            type="submit"
            className="w-full bg-green-800 hover:bg-green-600 shadow-sm text-white py-2 rounded-md hover:shadow-lg shadow-black"
          >
            Login
          </button>
        </form>

        <div className="text-sm text-center mt-4">
          Don't have an account?{" "}
          <Link to="/signup" className="text-black hover:underline">
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  );

}

export default Login;
