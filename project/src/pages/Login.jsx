
// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import axios from "axios";

// function Login() {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");

//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();

//     if (!username || !password) {
//       alert("Enter username and password");
//       return;
//     }

//     try {
//       const response = await axios.post(
//     "http://localhost:3000/user/login",
//     {
//         email: username,
//         password: password
//     }
// );

//       alert(response.data.message);

//       localStorage.setItem(
//         "user",
//         JSON.stringify(response.data.data)
//       );

//       navigate("/home");

//     } catch (error) {
//       alert(
//         error.response?.data?.message || "Login Failed"
//       );
//     }
//   };

//   return (
//     <div className="min-h-screen bg-purple-100 flex justify-center items-center p-4">

//       <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">

//         <h1 className="text-3xl font-bold text-center text-purple-700 mb-2">
//           Welcome Back!
//         </h1>

//         <p className="text-center text-gray-500 mb-6">
//           Login to your account
//         </p>

//         <form onSubmit={handleLogin}>

//           <label className="font-semibold">Username</label>

//           <input
//             type="text"
//             placeholder="Enter username"
//             value={username}
//             onChange={(e) => setUsername(e.target.value)}
//             required
//             className="w-full border rounded-lg p-3 mt-2 mb-4"
//           />

//           <label className="font-semibold">Password</label>

//           <input
//             type="password"
//             placeholder="Enter password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//             className="w-full border rounded-lg p-3 mt-2 mb-5"
//           />

//           <button
//             type="submit"
//             className="w-full bg-purple-600 hover:bg-purple-700 text-white p-3 rounded-lg"
//           >
//             Login
//           </button>

//         </form>

//         <div className="text-center my-5 text-gray-500">
//           OR
//         </div>

//         <button
//           onClick={() => alert("Google authentication setup required")}
//           className="w-full border rounded-lg p-3 flex justify-center gap-3"
//         >
//           <img
//             src="https://www.svgrepo.com/show/475656/google-color.svg"
//             className="w-5 h-5"
//             alt="Google"
//           />

//           Continue with Google
//         </button>

//         <p className="text-center mt-6 text-gray-600">
//           Don't have an account?

//           <Link to="/signup" className="text-purple-700 font-bold ml-2">
//             Sign Up
//           </Link>
//         </p>

//       </div>
//     </div>
//   );
// }

// export default Login;


import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { GoogleLogin } from "@react-oauth/google";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  // Normal Login
  const handleLogin = async (e) => {
    e.preventDefault();

    if (!username || !password) {
      alert("Enter username and password");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:3000/user/login",
        {
          email: username,
          password: password
        }
      );

      alert(response.data.message);

      localStorage.setItem(
        "user",
        JSON.stringify(response.data.data)
      );

      navigate("/home");

    } catch (error) {
      alert(
        error.response?.data?.message || "Login Failed"
      );
    }
  };

  // Google Login
  const handleGoogleSuccess = async (response) => {
    try {
      console.log("Google Token:", response.credential);

      const result = await axios.post(
        "http://localhost:3000/user/google-login",
        {
          credential: response.credential
        }
      );

      alert(result.data.message);

      localStorage.setItem(
        "user",
        JSON.stringify(result.data.data)
      );

      navigate("/home");

    } catch (error) {
      console.log("Google Error:", error.response?.data);

      alert(
        error.response?.data?.message ||
        "Google Login Failed"
      );
    }
  };

  return (
    <div className="min-h-screen bg-purple-100 flex justify-center items-center p-4">

      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">

        <h1 className="text-3xl font-bold text-center text-purple-700 mb-2">
          Welcome Back!
        </h1>

        <p className="text-center text-gray-500 mb-6">
          Login to your account
        </p>

        <form onSubmit={handleLogin}>

          <label className="font-semibold">Username</label>

          <input
            type="text"
            placeholder="Enter username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            className="w-full border rounded-lg p-3 mt-2 mb-4"
          />

          <label className="font-semibold">Password</label>

          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full border rounded-lg p-3 mt-2 mb-5"
          />

          <button
            type="submit"
            className="w-full bg-purple-600 hover:bg-purple-700 text-white p-3 rounded-lg"
          >
            Login
          </button>

        </form>

        <div className="text-center my-5 text-gray-500">
          OR
        </div>

        {/* Continue with Google */}

        <div className="flex justify-center">

          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={() => alert("Google Login Failed")}
            text="continue_with"
            shape="rectangular"
            width="300"
          />

        </div>

        <p className="text-center mt-6 text-gray-600">
          Don't have an account?

          <Link
            to="/signup"
            className="text-purple-700 font-bold ml-2"
          >
            Sign Up
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Login;
