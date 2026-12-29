import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function LoginPage() {
  const { login } = useAuth();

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
            Meet face to face, from anywhere.
          </p>
          <p className="mt-4 text-base leading-[1.6] text-[#bcc7dc]">
            Live video and audio calls, right in your browser.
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
        <form className="flex w-full max-w-90 flex-col gap-5">
          <div>
            <h1 className="font-['Space_Grotesk'] text-[32px] font-medium">
              Log in
            </h1>
            <p className="mt-2 text-[15px] text-[#566074]">
              Log in to start or join a call.
            </p>
          </div>

          <label
            className="flex flex-col gap-2 text-sm font-medium"
            htmlFor="login-email"
          >
            Email
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              className="h-11.5 rounded-md border border-[#858d9e] bg-white px-3.5 text-[15px] font-normal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2450b8]"
            />
          </label>

          <label
            className="flex flex-col gap-2 text-sm font-medium"
            htmlFor="login-password"
          >
            Password
            <input
              id="login-password"
              type="password"
              autoComplete="current-password"
              placeholder="Enter your password"
              className="h-11.5 rounded-md border border-[#858d9e] bg-white px-3.5 text-[15px] font-normal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2450b8]"
            />
          </label>

          <button
            type="button"
            className="mt-1 h-11.5 cursor-pointer rounded-md bg-[#2450b8] text-[15px] font-semibold text-white"
          >
            Log in
          </button>

          <p className="text-sm text-[#566074]">
            New to MeetSpace?{" "}
            <Link
              to="/register"
              className="inline-block px-1 py-3 font-semibold text-[#2450b8] hover:text-[#173a8c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2450b8]"
            >
              Create an account
            </Link>
          </p>
        </form>
      </main>
    </div>
  );
}
