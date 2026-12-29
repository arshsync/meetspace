import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../api/axios.jsx";

export default function RegisterPage() {
  const { login } = useAuth();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    setLoading(true);
    setError("");
    e.preventDefault();
    try {
      const response = await api.post("/users/register", formData);
      console.log(response);

      login(response.data.user);
      navigate("/");
    } catch (error) {
      setError(error.response.data.message);
    } finally {
      setLoading(false);
    }

    setFormData({
      name: "",
      email: "",
      password: "",
    });
  };

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-[#fbfbfc] font-['Inter',sans-serif] text-[#172033] lg:flex-row">
      <aside className="flex min-h-155 flex-col justify-between gap-12 bg-[#142038] px-6 py-8 pb-12 text-[#f5f7fb] sm:px-12 sm:py-12 sm:pb-12 lg:min-h-screen lg:w-130 lg:shrink-0">
        <div className="flex items-center gap-3">
          <img src="/logo.svg" alt="" className="h-10 w-10 rounded-lg" />
          <span className="font-['Space_Grotesk'] text-[22px] font-medium">
            MeetSpace
          </span>
        </div>

        <div className="max-w-105">
          <p className="font-['Space_Grotesk'] text-4xl font-medium leading-[1.15]">
            Your next call starts here.
          </p>
          <p className="mt-4 text-base leading-[1.6] text-[#bcc7dc]">
            Create an account to talk with others on live audio and video.
          </p>
        </div>

        <div
          aria-hidden="true"
          className="grid w-full max-w-105 grid-cols-2 gap-2 text-xs"
        >
          <div className="flex h-28 items-end rounded-md border-2 border-[#f0b35a] bg-[#2b3b5e] p-2.5">
            You
          </div>
          {["Guest 1", "Guest 2", "Guest 3"].map((guest) => (
            <div
              key={guest}
              className="flex h-28 items-end rounded-md bg-[#243250] p-3"
            >
              {guest}
            </div>
          ))}
        </div>
      </aside>

      <main className="flex flex-1 items-center justify-center px-6 py-16 pb-20 sm:px-12 lg:min-h-screen lg:py-12">
        <form
          className="flex w-full max-w-90 flex-col gap-5"
          onSubmit={handleSubmit}
        >
          <div>
            <h1 className="font-['Space_Grotesk'] text-[32px] font-medium">
              Create account
            </h1>
            <p className="mt-2 text-[15px] text-[#566074]">
              All fields are required.
            </p>
            {error && (
              <p className="text-sm text-red-500 bg-red-100 p-2 mt-3 rounded-md border border-red-400">
                {error}
              </p>
            )}
          </div>

          <label
            className="flex flex-col gap-2 text-sm font-medium"
            htmlFor="name"
          >
            Full name
            <input
              id="name"
              type="text"
              autoComplete="name"
              placeholder="Your full name"
              className="h-11.5 rounded-md border border-[#858d9e] bg-white px-3.5 text-[15px] font-normal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2450b8]"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </label>

          <label
            className="flex flex-col gap-2 text-sm font-medium"
            htmlFor="register-email"
          >
            Email
            <input
              id="register-email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              className="h-11.5 rounded-md border border-[#858d9e] bg-white px-3.5 text-[15px] font-normal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2450b8]"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </label>

          <label
            className="flex flex-col gap-2 text-sm font-medium"
            htmlFor="register-password"
          >
            Password
            <input
              id="register-password"
              type="password"
              autoComplete="new-password"
              placeholder="Create a password"
              className="h-11.5 rounded-md border border-[#858d9e] bg-white px-3.5 text-[15px] font-normal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2450b8]"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </label>

          <button
            disabled={loading}
            type="submit"
            className={`mt-1 h-11.5 cursor-pointer bg-[#2450b8] rounded-md text-[15px] font-semibold text-white disabled:opacity-80 disabled:cursor-not-allowed`}
          >
            {loading ? "Creating..." : "Create Account"}
          </button>

          <p className="text-sm text-[#566074]">
            Already have an account?{" "}
            <Link
              to="/login"
              className="inline-block px-1 py-3 font-semibold text-[#2450b8] hover:text-[#173a8c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2450b8]"
            >
              Log in
            </Link>
          </p>
        </form>
      </main>
    </div>
  );
}
