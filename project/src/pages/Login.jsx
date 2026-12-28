import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const handleLogin = (e) => {
    e.preventDefault();
    if (!username || !password) {
      alert("Enter username and password");
      return;
    }
    navigate("/home");
  };
return (
    <div className="min-h-screen bg-purple-100 flex justify-center items-center p-4">
    <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">
    <h1 className="text-3xl font-bold text-center text-purple-700 mb-2">Welcome Back!</h1>
    <p className="text-center text-gray-500 mb-6">Login to your account</p>
    <form onSubmit={handleLogin}>
    <label className="font-semibold">Username</label>
          <input
            type="text"
            placeholder="Enter username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full border rounded-lg p-3 mt-2 mb-4"
          />
         <label className="font-semibold">Password</label>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border rounded-lg p-3 mt-2 mb-5"
          />
        <button className="w-full bg-purple-600 hover:bg-purple-700 text-white p-3 rounded-lg">Login</button>
    </form>
    <div className="text-center my-5 text-gray-500">OR</div>
    <button
          onClick={() => alert("Google authentication setup required")}
          className="w-full border rounded-lg p-3 flex justify-center gap-3"
        >
          <img
            src="https://www.svgrepo.com/show/475656/google-color.svg"
            className="w-5 h-5"
            alt="Google"
          />
          Continue with Google
        </button>
        <p className="text-center mt-6 text-gray-600">
          Don't have an account?
          <Link to="/signup" className="text-purple-700 font-bold ml-2">
            Sign Up
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Login;