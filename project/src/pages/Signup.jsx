
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Signup() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();

    const passwordPattern =
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[!@#$%^&*]).{8,}$/;

    if (!passwordPattern.test(password)) {
      alert("Invalid Password!");
      return;
    }

    if (password !== confirmPassword) {
      alert("Password does not match!");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:3000/user/signup",
        {
          username,
          email,
          password,
          confirmPassword
        }
      );

      alert(response.data.message);

      navigate("/");

    } catch (error) {
      alert(
        error.response?.data?.message || "Signup Failed"
      );
    }
  };

  return (
    <div className="min-h-screen bg-purple-100 flex justify-center items-center p-4">

      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">

        <h1 className="text-center text-3xl font-bold tracking-wide text-purple-600 mb-1">
          NexVision AI
        </h1>

        <h1 className="text-1xl font-bold text-center text-purple-700 mb-2">
          Create Account
        </h1>

        <p className="text-center text-gray-500 mb-6">
          Sign up to get started
        </p>

        <form onSubmit={handleSignup}>

          <label className="font-semibold">
            Username
          </label>

          <input
            type="text"
            placeholder="Enter username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            className="w-full border rounded-lg p-3 mt-2 mb-4"
          />

          <label className="font-semibold">
            Email
          </label>

          <input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full border rounded-lg p-3 mt-2 mb-4"
          />

          <label className="font-semibold">
            Password
          </label>

          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full border rounded-lg p-3 mt-2 mb-4"
          />

          <label className="font-semibold">
            Confirm Password
          </label>

          <input
            type="password"
            placeholder="Confirm password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            className="w-full border rounded-lg p-3 mt-2 mb-5"
          />

          <button
            type="submit"
            className="w-full bg-purple-600 hover:bg-purple-700 text-white p-3 rounded-lg"
          >
            Sign Up
          </button>

        </form>

        <p className="text-center mt-6 text-gray-600">
          Already have an account?

          <Link to="/" className="text-purple-700 font-bold ml-2">
            Login
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Signup;

// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import axios from "axios";
// function Signup() {
//   const [username, setUsername] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");

//   const navigate = useNavigate();

//   const handleSignup = (e) => {
//     e.preventDefault();
//     const passwordPattern =
//     /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[!@#$%^&*]).{8,}$/;
//     if (!passwordPattern.test(password)) {
//     alert("Invalid Password!");
//     return;
//   }
//    if (password !== confirmPassword) {
//       alert("Password does not match!");
//       return;
//     }
//    try {
//       const response = await axios.post(
//         "http://localhost:3000/user/signup",
//         {
//           username,
//           email,
//           password,
//           confirmPassword
//         }
//       );

//       alert(response.data.message);
//       navigate("/");

//     } catch (error) {
//       alert(
//         error.response?.data?.message || "Signup Failed"
//       );
//     }
//   };
//  return (
//     <div className="min-h-screen bg-purple-100 flex justify-center items-center p-4">
//     <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">
//     <h1 className="text-3xl font-bold text-center text-purple-700 mb-2">Create Account</h1>
//     <p className="text-center text-gray-500 mb-6">Sign up to get started</p>
//     <form onSubmit={handleSignup}>
//     <label className="font-semibold">Username</label>
//          <input
//             type="text"
//             placeholder="Enter username"
//             value={username}
//             onChange={(e) => setUsername(e.target.value)}
//             required
//             className="w-full border rounded-lg p-3 mt-2 mb-4"
//           />
//          <label className="font-semibold">Email</label>
//           <input
//             type="email"
//             placeholder="Enter email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             required
//             className="w-full border rounded-lg p-3 mt-2 mb-4"
//           />
//          <label className="font-semibold">Password</label>
//           <input
//             type="password"
//             placeholder="Enter password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//             className="w-full border rounded-lg p-3 mt-2 mb-4"
//           />
//          <label className="font-semibold">Confirm Password</label>
//           <input
//             type="password"
//             placeholder="Confirm password"
//             value={confirmPassword}
//             onChange={(e) => setConfirmPassword(e.target.value)}
//             required
//             className="w-full border rounded-lg p-3 mt-2 mb-5"
//           />
//           <button className="w-full bg-purple-600 hover:bg-purple-700 text-white p-3 rounded-lg">
//             Sign Up
//           </button>
//        </form>
//        <p className="text-center mt-6 text-gray-600">
//           Already have an account?
//           <Link to="/" className="text-purple-700 font-bold ml-2">
//             Login
//           </Link>
//         </p>
//       </div>
//     </div>
//   );
// }

// export default Signup;