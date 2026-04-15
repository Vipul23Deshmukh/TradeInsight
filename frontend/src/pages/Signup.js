import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { User, Mail, Lock } from "lucide-react";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignup = async () => {
    try {
      await axios.post("http://localhost:5000/signup", {
        name,
        email,
        password,
      });

      alert("Account created!");
      navigate("/");
    } catch {
      alert("Signup failed");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-gray-800">
      <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl w-96 shadow-2xl border border-white/20">

        <h2 className="text-3xl font-bold text-white text-center mb-6">
          Create Account
        </h2>

        <div className="flex items-center bg-white/10 p-3 rounded mb-4">
          <User className="text-gray-400 mr-2" />
          <input
            type="text"
            placeholder="Name"
            className="bg-transparent outline-none text-white w-full"
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="flex items-center bg-white/10 p-3 rounded mb-4">
          <Mail className="text-gray-400 mr-2" />
          <input
            type="email"
            placeholder="Email"
            className="bg-transparent outline-none text-white w-full"
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="flex items-center bg-white/10 p-3 rounded mb-6">
          <Lock className="text-gray-400 mr-2" />
          <input
            type="password"
            placeholder="Password"
            className="bg-transparent outline-none text-white w-full"
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button
          onClick={handleSignup}
          className="w-full bg-green-600 hover:bg-green-700 transition p-3 rounded-lg text-white font-semibold"
        >
          Sign Up
        </button>

        <p className="text-gray-300 text-center mt-4">
          Already have an account?{" "}
          <Link to="/" className="text-blue-400">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}