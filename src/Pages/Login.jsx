import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, User, Lock, Mail } from 'lucide-react';
import { useAuth } from '../Context/AuthContext';

export default function Login() {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (isRegister) {
      if (!name.trim()) return setError('আপনার নাম লিখুন');
      const res = register(name, email, password);
      if (!res.success) return setError(res.message);
      navigate('/');
    } else {
      const res = login(email, password);
      if (!res.success) return setError(res.message);

      // Admin হলে Admin Dashboard-এ যাবে, নরমাল ইউজার হলে Home-এ যাবে
      if (res.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/');
      }
    }
  };

  return (
    <div className="max-w-md mx-auto my-12 bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
      <div className="text-center space-y-2">
        <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto">
          <Shield className="w-7 h-7" />
        </div>
        <h1 className="text-2xl font-extrabold text-gray-900">
          {isRegister ? 'Create User Account' : 'Welcome Back'}
        </h1>
        <p className="text-sm text-gray-500">
          {isRegister ? 'নতুন কাস্টমার অ্যাকাউন্ট খুলুন' : 'Admin বা User অ্যাকাউন্টে লগইন করুন'}
        </p>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 text-xs font-semibold p-3 rounded-xl border border-red-100">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {isRegister && (
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">Full Name</label>
            <div className="relative">
              <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="আপনার নাম"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1">Email Address</label>
          <div className="relative">
            <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@gmail.com"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1">Password</label>
          <div className="relative">
            <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl shadow-sm transition cursor-pointer"
        >
          {isRegister ? 'Register as User' : 'Login'}
        </button>
      </form>

      {!isRegister && (
        <div className="bg-slate-50 p-3 rounded-xl text-xs text-gray-600 border border-gray-200">
          <p className="font-bold text-gray-800 mb-1">Demo Admin Login:</p>
          <p>Email: <span className="font-mono text-indigo-600">admin@shopease.com</span></p>
          <p>Password: <span className="font-mono text-indigo-600">admin123</span></p>
        </div>
      )}

      <div className="text-center text-sm text-gray-500">
        {isRegister ? 'আগে থেকেই অ্যাকাউন্ট আছে?' : 'নতুন ইউজার?'}{' '}
        <button
          type="button"
          onClick={() => {
            setIsRegister(!isRegister);
            setError('');
          }}
          className="text-indigo-600 font-bold hover:underline cursor-pointer"
        >
          {isRegister ? 'Login করুন' : 'Account খুলুন'}
        </button>
      </div>
    </div>
  );
}