import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import AuthLayout from "../components/AuthLayout";

function Signup() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    const passwordPattern =
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[!@#$%^&*]).{8,}$/;

    if (!passwordPattern.test(password)) {
      setErrorMsg(
        "Password must be 8+ characters with uppercase, lowercase, number, and symbol (!@#$%^&*)."
      );
      return;
    }

    if (password !== confirmPassword) {
      setErrorMsg("Password does not match.");
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post("http://localhost:3000/user/signup", {
        username,
        email,
        password,
        confirmPassword,
      });

      setSuccessMsg(response.data.message || "Signup Successful");
      setTimeout(() => navigate("/"), 700);
    } catch (error) {
      setErrorMsg(error.response?.data?.message || "Signup Failed");
    } finally {
      setLoading(false);
    }
  };

  const EyeIcon = ({ open }) =>
    open ? (
      <svg
        className="h-[18px] w-[18px]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" />
        <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
        <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />
        <path d="m2 2 20 20" />
      </svg>
    ) : (
      <svg
        className="h-[18px] w-[18px]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    );

  return (
    <AuthLayout>
      {/* Top badge */}
      <div className="mb-5 flex justify-center">
        <span className="inline-flex items-center rounded-full border border-cyan-500/35 bg-cyan-500/10 px-4 py-1 text-[11px] font-semibold tracking-[0.14em] text-cyan-300 uppercase">
          Enterprise Portal
        </span>
      </div>

      {/* Heading */}
      <h1 className="text-center text-[32px] font-bold tracking-tight text-white">
        Create Account
      </h1>
      <p className="mt-2 text-center text-[14px] text-slate-400">
        Provision your access to the NexVision AI platform
      </p>

      {/* Status Messages */}
      {errorMsg && (
        <div
          role="alert"
          className="mt-5 flex items-center gap-2.5 rounded-lg border border-rose-500/35 bg-rose-500/10 px-3.5 py-2.5 text-[13px] text-rose-300"
        >
          <svg
            className="h-4 w-4 shrink-0 text-rose-400"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <span>{errorMsg}</span>
        </div>
      )}

      {successMsg && (
        <div
          role="status"
          className="mt-5 flex items-center gap-2.5 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-2.5 text-[13px] text-emerald-300"
        >
          <svg
            className="h-4 w-4 shrink-0 text-emerald-400"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
          <span>{successMsg}</span>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSignup} className="mt-6 space-y-4">
        {/* Username */}
        <div>
          <label
            htmlFor="signup-username"
            className="mb-1.5 block text-[13px] font-medium text-slate-200"
          >
            Username
          </label>
          <div className="nv-input-glow flex items-center gap-3 rounded-lg border border-slate-700/80 bg-[#131d30] px-3.5 py-2.5 transition-all duration-200">
            <svg
              className="h-[18px] w-[18px] shrink-0 text-slate-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <input
              id="signup-username"
              type="text"
              autoComplete="username"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="w-full bg-transparent text-[14px] text-slate-100 placeholder-slate-500 outline-none"
            />
          </div>
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="signup-email"
            className="mb-1.5 block text-[13px] font-medium text-slate-200"
          >
            Email Address
          </label>
          <div className="nv-input-glow flex items-center gap-3 rounded-lg border border-slate-700/80 bg-[#131d30] px-3.5 py-2.5 transition-all duration-200">
            <svg
              className="h-[18px] w-[18px] shrink-0 text-slate-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect width="20" height="16" x="2" y="4" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
            <input
              id="signup-email"
              type="email"
              autoComplete="email"
              placeholder="name@nexvision.ai"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full bg-transparent text-[14px] text-slate-100 placeholder-slate-500 outline-none"
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <label
            htmlFor="signup-password"
            className="mb-1.5 block text-[13px] font-medium text-slate-200"
          >
            Password
          </label>
          <div className="nv-input-glow flex items-center gap-3 rounded-lg border border-slate-700/80 bg-[#131d30] px-3.5 py-2.5 transition-all duration-200">
            <svg
              className="h-[18px] w-[18px] shrink-0 text-slate-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            <input
              id="signup-password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Create a strong password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full bg-transparent text-[14px] text-slate-100 placeholder-slate-500 outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="shrink-0 text-slate-400 transition-colors hover:text-cyan-300"
            >
              <EyeIcon open={showPassword} />
            </button>
          </div>
        </div>

        {/* Confirm Password */}
        <div>
          <label
            htmlFor="signup-confirm"
            className="mb-1.5 block text-[13px] font-medium text-slate-200"
          >
            Confirm Password
          </label>
          <div className="nv-input-glow flex items-center gap-3 rounded-lg border border-slate-700/80 bg-[#131d30] px-3.5 py-2.5 transition-all duration-200">
            <svg
              className="h-[18px] w-[18px] shrink-0 text-slate-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
              <path d="m9 12 2 2 4-4" />
            </svg>
            <input
              id="signup-confirm"
              type={showConfirmPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              className="w-full bg-transparent text-[14px] text-slate-100 placeholder-slate-500 outline-none"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword((prev) => !prev)}
              aria-label={
                showConfirmPassword
                  ? "Hide confirm password"
                  : "Show confirm password"
              }
              className="shrink-0 text-slate-400 transition-colors hover:text-cyan-300"
            >
              <EyeIcon open={showConfirmPassword} />
            </button>
          </div>
          <p className="mt-1.5 text-[11px] text-slate-500">
            8+ chars with uppercase, lowercase, number, and symbol (!@#$%^&*).
          </p>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="nv-cta-btn mt-1 flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg px-5 py-3 text-[14px] font-semibold text-white transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span>{loading ? "Creating Account..." : "Create Account"}</span>
          {!loading && (
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          )}
        </button>
      </form>

      {/* Login link */}
      <p className="mt-6 text-center text-[13px] text-slate-400">
        Already have an account?{" "}
        <Link
          to="/"
          className="font-semibold text-sky-400 transition-colors hover:text-cyan-300"
        >
          Sign in
        </Link>
      </p>

      {/* Footer note */}
      <p className="mt-7 text-center text-[11px] tracking-wide text-slate-500">
        Authorized Personnel Only • NexVision Encryption v2.4.1 • Privacy &amp;
        Security
      </p>
    </AuthLayout>
  );
}

export default Signup;
