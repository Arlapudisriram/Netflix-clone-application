import { useState } from "react";
import {useAuth} from "../context/AuthContext"

export default function Login() {
  const { loginWithGoogle, loginWithEmail, registerWithEmail } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="flex flex-col justify-center items-center h-screen bg-black text-white">
      <h1 className="text-3xl font-bold text-red-600 mb-6">Netflix Login</h1>
      <div className="flex flex-col space-y-4 w-80">
        <input
          className="bg-gray-800 p-3 rounded"
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          className="bg-gray-800 p-3 rounded"
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          onClick={() => loginWithEmail(email, password)}
          className="bg-red-600 py-2 rounded font-semibold"
        >
          Login
        </button>
        <button
          onClick={() => registerWithEmail(email, password)}
          className="bg-gray-700 py-2 rounded"
        >
          Register
        </button>
        <button
          onClick={loginWithGoogle}
          className="bg-blue-600 py-2 rounded"
        >
          Sign in with Google
        </button>
      </div>
    </div>
  );
}
