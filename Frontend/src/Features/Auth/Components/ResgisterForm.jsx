import React, { useState } from 'react';
import useAuthStore from '../../../Common/Store/useAuthStore';
import { registerUser } from '../api/authApi';
import Button from '../../../Common/Components/Buttons/Button';
import { useNavigate } from 'react-router-dom';

const RegisterForm = ({ onSwitch }) => {
  const register = useAuthStore((state) => state.login);
  const [role, setRole] = useState("3");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    registerUser(name, email, password, role)
      .then((response) => {
        register(response.data);
        setName(""); setEmail(""); setPassword("");
        navigate("/library");
      })
      .catch((error) => {
        const data = error.response?.data;
        setError(typeof data === "object" ? data.error || "An error occurred." : data || "An error occurred.");
      })
      .finally(() => setLoading(false));
  };

  return (
    <div className="animate-in fade-in duration-500">
      <h2 className="text-3xl font-bold text-zinc-900 mb-2">Join us</h2>
      <p className="text-zinc-500 mb-8">Start your reading journey today.</p>

      {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label className="block text-xs font-bold text-zinc-500 uppercase mb-1">Full Name</label>
          <input type="text" placeholder="Mohamed Talal" className="w-full p-3 bg-zinc-50 border border-zinc-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div>
          <label className="block text-xs font-bold text-zinc-500 uppercase mb-1">Email Address</label>
          <input type="email" placeholder="name@example.com" className="w-full p-3 bg-zinc-50 border border-zinc-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div>
          <label className="block text-xs font-bold text-zinc-500 uppercase mb-1">Password</label>
          <input type="password" placeholder="••••••••" className="w-full p-3 bg-zinc-50 border border-zinc-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <div>
          <label className="block text-xs font-bold text-zinc-500 uppercase mb-1">Role</label>
          <select value={role} onChange={(e) => setRole(e.target.value)} className="w-full p-3 bg-zinc-50 border border-zinc-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500">
            <option value="3">Student</option>
            <option value="2">Teacher</option>
            <option value="1">Librarian</option>
          </select>
        </div>
        <Button variant='primary' type="submit" className="w-full" disabled={loading}>
          {loading ? "Setting everything up..." : "Create new account"}
        </Button>
        <Button type="button" variant='link' onClick={onSwitch}>Back to Login</Button>
      </form>
    </div>
  );
};

export default RegisterForm;
