import React, { useState } from "react";
import useAuthStore from "../../../Common/Store/useAuthStore";
import { loginUser } from "../api/authApi";
import Button from "../../../Common/Components/Buttons/Button";
import { useNavigate } from "react-router-dom";

const LoginForm = ({ onSwitch }) => {
  const login = useAuthStore((state) => state.login);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();
    const userData = { email, password };
    setLoading(true);
    loginUser(email, password)
      .then((response) => {
        login(response.data);
        setEmail("");
        setPassword("");
        navigate("/library");
      })
      .catch((error) => {
        setError(
          error.response?.data?.message ||
            error.response?.data?.error ||
            "An error occurred. Please try again.",
        );
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div className="animate-in fade-in duration-500">
      <h2 className="text-3xl font-bold text-zinc-900 mb-2">Welcome back</h2>
      <p className="text-zinc-500 mb-8">
        Sign in to your library account to continue.
      </p>

      {error && <p className="text-red-500 text-sm">{error}</p>}

      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label className="block text-xs font-bold text-zinc-500 uppercase mb-1">
            Email Address
          </label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="name@example.com"
            className="w-full p-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>
        <div>
          <div className="flex justify-between mb-1">
            <label className="text-xs font-bold text-zinc-500 uppercase">
              Password
            </label>
            <a href="#" className="text-xs font-bold text-blue-600">
              Forgot?
            </a>
          </div>
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="••••••••"
            className="w-full p-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <Button
          variant="primary"
          size="lg"
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-xl font-bold"
        >
          {loading ? "Logging in..." : "Log In"}
        </Button>
        <Button type="button" onClick={onSwitch} variant="link">
          Create Account
        </Button>
      </form>
    </div>
  );
};

export default LoginForm;
