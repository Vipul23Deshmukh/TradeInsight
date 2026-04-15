import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { Mail, Lock } from "lucide-react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post("http://localhost:5000/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
    } catch {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-800">
      <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl w-96 shadow-2xl border border-white/20">
        
        <h2 className="text-3xl font-bold text-white text-center mb-6">
          Welcome Back
        </h2>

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
          onClick={handleLogin}
          className="w-full bg-blue-600 hover:bg-blue-700 transition p-3 rounded-lg text-white font-semibold"
        >
          Login
        </button>

        <p className="text-gray-300 text-center mt-4">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-blue-400">
            Signup
          </Link>
        </p>
      </div>
    </div>
  );
}