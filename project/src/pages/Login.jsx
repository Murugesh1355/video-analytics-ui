import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { GoogleLogin } from "@react-oauth/google";
import AuthLayout from "../components/AuthLayout";

function Login() {
  const [email, setEmail] = useState(
    () => localStorage.getItem("nv_remembered_email") || ""
  );
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberDevice, setRememberDevice] = useState(
    () => Boolean(localStorage.getItem("nv_remembered_email"))
  );
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [infoMsg, setInfoMsg] = useState("");
  const [googleBtnWidth, setGoogleBtnWidth] = useState(380);
  const googleContainerRef = useRef(null);

  const navigate = useNavigate();

  // Keep Google Sign-In button width responsive to container
  useEffect(() => {
    const el = googleContainerRef.current;
    if (!el) return;

    const updateWidth = () => {
      const next = Math.min(400, Math.max(240, Math.floor(el.offsetWidth)));
      setGoogleBtnWidth(next);
    };

    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Normal Login
  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setInfoMsg("");

    if (!email || !password) {
      setErrorMsg("Please enter your email address and password.");
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post("http://localhost:3000/user/login", {
        email,
        password,
      });

      if (rememberDevice) {
        localStorage.setItem("nv_remembered_email", email);
      } else {
        localStorage.removeItem("nv_remembered_email");
      }

      localStorage.setItem("user", JSON.stringify(response.data.data));
      setInfoMsg(response.data.message || "Login Successful");
      navigate("/home");
    } catch (error) {
      setErrorMsg(error.response?.data?.message || "Login Failed");
    } finally {
      setLoading(false);
    }
  };

  // Google Login
  const handleGoogleSuccess = async (response) => {
    setErrorMsg("");
    setInfoMsg("");
    setLoading(true);

    try {
      const result = await axios.post(
        "http://localhost:3000/user/google-login",
        {
          credential: response.credential,
        }
      );

      localStorage.setItem("user", JSON.stringify(result.data.data));
      setInfoMsg(result.data.message || "Google Login Successful");
      navigate("/home");
    } catch (error) {
      console.log("Google Error:", error.response?.data);
      setErrorMsg(error.response?.data?.message || "Google Login Failed");
    } finally {
      setLoading(false);
    }
  };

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
        Welcome Back
      </h1>
      <p className="mt-2 text-center text-[14px] text-slate-400">
        Sign in to access your autonomous analytics dashboard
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

      {infoMsg && (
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
          <span>{infoMsg}</span>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleLogin} className="mt-7 space-y-5">
        {/* Email Address */}
        <div>
          <label
            htmlFor="login-email"
            className="mb-2 block text-[13px] font-medium text-slate-200"
          >
            Email Address
          </label>
          <div className="nv-input-glow flex items-center gap-3 rounded-lg border border-slate-700/80 bg-[#131d30] px-3.5 py-3 transition-all duration-200">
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
              id="login-email"
              type="text"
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
            htmlFor="login-password"
            className="mb-2 block text-[13px] font-medium text-slate-200"
          >
            Password
          </label>
          <div className="nv-input-glow flex items-center gap-3 rounded-lg border border-slate-700/80 bg-[#131d30] px-3.5 py-3 transition-all duration-200">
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
              id="login-password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="••••••••••••"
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
              {showPassword ? (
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
              )}
            </button>
          </div>
        </div>

        {/* Remember & Forgot */}
        <div className="flex items-center justify-between pt-0.5 text-[13px]">
          <label className="flex cursor-pointer items-center gap-2.5 select-none text-slate-300">
            <input
              type="checkbox"
              checked={rememberDevice}
              onChange={(e) => setRememberDevice(e.target.checked)}
              className="peer sr-only"
            />
            <span className="flex h-4 w-4 items-center justify-center rounded border border-slate-600 bg-[#131d30] transition-colors peer-checked:border-sky-400 peer-checked:bg-sky-500">
              {rememberDevice && (
                <svg
                  className="h-3 w-3 text-white"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              )}
            </span>
            <span>Remember this device</span>
          </label>

          <button
            type="button"
            onClick={() => {
              setErrorMsg("");
              setInfoMsg(
                "Please contact your NexVision administrator to reset your password."
              );
            }}
            className="font-medium text-sky-400 transition-colors hover:text-cyan-300"
          >
            Forgot password?
          </button>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="nv-cta-btn flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg px-5 py-3 text-[14px] font-semibold text-white transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span>{loading ? "Signing In..." : "Sign In to Dashboard"}</span>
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

      {/* Divider */}
      <div className="my-6 flex items-center gap-3">
        <div className="h-px flex-1 bg-slate-800" />
        <span className="text-[11px] font-medium tracking-[0.12em] text-slate-500 uppercase">
          Or continue with
        </span>
        <div className="h-px flex-1 bg-slate-800" />
      </div>

      {/* Continue with Google (uses official ID token button compatible with backend) */}
      <div
        ref={googleContainerRef}
        className="flex w-full justify-center overflow-hidden rounded-lg"
      >
        <GoogleLogin
          onSuccess={handleGoogleSuccess}
          onError={() => setErrorMsg("Google Login Failed")}
          theme="filled_black"
          size="large"
          text="continue_with"
          shape="rectangular"
          width={String(googleBtnWidth)}
        />
      </div>

      {/* Sign up link */}
      <p className="mt-6 text-center text-[13px] text-slate-400">
        Don&apos;t have an account?{" "}
        <Link
          to="/signup"
          className="font-semibold text-sky-400 transition-colors hover:text-cyan-300"
        >
          Sign up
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

export default Login;
