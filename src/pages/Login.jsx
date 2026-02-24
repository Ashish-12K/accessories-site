import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/admin");
    } catch (error) {
      alert("Invalid credentials");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">

      <div className="bg-white w-full max-w-md p-10 shadow-lg rounded-lg">

        <h2 className="text-2xl tracking-[0.3em] text-center mb-8 font-light">
          ADMIN LOGIN
        </h2>

        <form onSubmit={handleLogin} className="space-y-6">

          <div>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border-b border-gray-400 focus:outline-none py-2 text-sm"
            />
          </div>

          <div>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full border-b border-gray-400 focus:outline-none py-2 text-sm"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-black text-white py-3 tracking-widest text-sm hover:opacity-90 transition"
          >
            {loading ? "LOGGING IN..." : "LOGIN"}
          </button>

        </form>

      </div>

    </div>
  );
}