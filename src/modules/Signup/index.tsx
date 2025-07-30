import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import spotifyLogo from "assets/images/spotify-placeholder.png";

import { useDispatch, useSelector } from "react-redux";
import { signup } from "actions/auth.actions";
import { AppDispatch } from "store/index";
import { Link } from "react-router-dom";

export default function SignUpPage() {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const { loading, error, isAuthUser } = useSelector(
    (state: any) => state.auth,
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log("Input changed:", e);
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(signup(form.name, form.email, form.password));
  };

  useEffect(() => {
    if (isAuthUser) {
      navigate("/");
    }
  }, [isAuthUser, navigate]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-black text-white">
      <div className="bg-zinc-900 p-8 rounded-lg shadow-lg w-full max-w-sm space-y-6">
        <div className="flex items-center justify-center gap-2 mb-4">
          <img src={spotifyLogo} alt="Spotify Logo" className="w-8 h-8" />
          <h1 className="text-2xl font-bold">Spotify</h1>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            value={form.name}
            name="name"
            onChange={(e) => handleChange(e)}
            className="w-full p-3 rounded bg-zinc-800 text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-green-500"
            required
          />
          <input
            type="text"
            placeholder="Username"
            value={form.email}
            name="email"
            onChange={handleChange}
            className="w-full p-3 rounded bg-zinc-800 text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-green-500"
            required
          />
          <input
            type="password"
            placeholder="Password"
            name="password"
            value={form.password}
            onChange={handleChange}
            className="w-full p-3 rounded bg-zinc-800 text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-green-500"
            required
          />
          <button
            type="submit"
            className="w-full bg-green-500 hover:bg-green-600 transition p-3 rounded-full font-semibold text-black"
          >
            {loading ? "Signing Up..." : "Sign Up"}
          </button>
          {error && <p className="text-red-400">{error}</p>}
        </form>
        <div className="text-center text-sm text-gray-400">
          Have an account?{" "}
          <Link to="/login" className="text-green-500 hover:underline">
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}
