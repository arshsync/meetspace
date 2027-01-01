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
      <aside className="flex min-h-155 flex-col justify-between gap-12 bg-[#F4F3EE] px-6 py-8 pb-12 text-[#f5f7fb] sm:px-12 sm:py-12 sm:pb-12 lg:min-h-screen lg:w-130 lg:shrink-0">
        <div className="flex items-center gap-3">
          <img src="/logo.svg" alt="" className="h-10 w-10 rounded-lg" />
          <span className="font-['Space_Grotesk'] text-[22px] font-medium text-black">
            Scribe
          </span>
        </div>

        <div className="max-w-105">
          <p className="font-['Space_Grotesk'] text-4xl font-medium leading-[1.15] text-black">
            Your next conversation starts here.
          </p>
          <p className="mt-4 text-base leading-[1.6] text-black/50">
            Create an account to chat with others in real time.
          </p>
        </div>

        <div
          aria-label="Two-user chat preview"
          className="w-full max-w-105 overflow-hidden rounded-xl text-sm"
        >
          <div className="flex items-center gap-3 border-[#40506f] px-4 py-3">
            <div className="h-9 w-9 ring-2 ring-black/10 rounded-full p-0.5">
              <img
                src="https://images.unsplash.com/photo-1659293554631-d7a38642c5e3?q=80&w=1172&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
                className="h-full w-full object-cover rounded-full "
                alt=""
              />
            </div>
            <div>
              <p className="text-black">Stuti Sharma</p>
              <p className="text-xs text-[#C15F3C]">Online</p>
            </div>
          </div>

          <div className="flex h-60 flex-col gap-3 overflow-y-auto px-4 py-4">
            <div className="max-w-[80%] self-end rounded-2xl rounded-br-sm bg-[#FFFFFF] px-3 py-2 text-black">
              Hey! Are you ready for the meeting?
            </div>

            <div className="max-w-[80%] self-start rounded-2xl rounded-bl-sm bg-[#C15F3C] px-3 py-2 text-[#eef2fa]">
              Yes, I’m joining in a minute.
            </div>

            <div className="max-w-[80%] self-end rounded-2xl rounded-br-sm bg-[#FFFFFF] px-3 py-2 text-black">
              Great! See you there.
            </div>
          </div>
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
              className="h-10 rounded-xl bg-[#eeeeee] px-3.5 text-[15px] outline-0 hover:bg-[#eaeaea] transition-all"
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
              className="h-10 rounded-xl bg-[#eeeeee] px-3.5 text-[15px] outline-0 hover:bg-[#eaeaea] transition-all"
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
              className="h-10 rounded-xl bg-[#eeeeee] px-3.5 text-[15px] outline-0 hover:bg-[#eaeaea] transition-all"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </label>

          <button
            disabled={loading}
            type="submit"
            className={`mt-1 h-10 cursor-pointer bg-[#C15F3C] rounded-xl text-[15px] text-white disabled:opacity-80 disabled:cursor-not-allowed hover:bg-[#ab5131] transition-all`}
          >
            {loading ? "Creating..." : "Create Account"}
          </button>

          <p className="text-sm text-[#566074]">
            Already have an account?{" "}
            <Link
              to="/login"
              className="inline-block px-1 py-3 font-semibold text-[#C15F3C] hover:text-[#ab5131]"
            >
              Log in
            </Link>
          </p>
        </form>
      </main>
    </div>
  );
}
