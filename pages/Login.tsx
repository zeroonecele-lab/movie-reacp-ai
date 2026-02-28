
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !name) return;
    login(email, name);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full bg-white border border-gray-100 rounded-[2.5rem] shadow-2xl p-10 space-y-8">
        <div className="text-center space-y-2">
          <div className="inline-block w-12 h-12 bg-black rounded-xl flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-bold text-2xl">Z</span>
          </div>
          <h1 className="text-3xl font-bold myanmar-text">ပြန်လည်ဝင်ရောက်ပါ</h1>
          <p className="text-gray-500 myanmar-text text-sm">ZatLan AI အကောင့်ထဲသို့ ဝင်ရောက်ပါ</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 myanmar-text">အမည်</label>
            <input
              type="text"
              required
              className="w-full p-4 border border-gray-100 bg-gray-50 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:bg-white transition-all outline-none"
              placeholder="သင့်အမည်..."
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 myanmar-text">အီးမေးလ်</label>
            <input
              type="email"
              required
              className="w-full p-4 border border-gray-100 bg-gray-50 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:bg-white transition-all outline-none"
              placeholder="example@mail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <button
            type="submit"
            className="w-full bg-black text-white py-4 rounded-2xl font-bold hover:bg-gray-800 transition-all shadow-xl shadow-black/10 active:scale-[0.98]"
          >
            Login ➔
          </button>
        </form>

        <div className="text-center">
          <p className="text-sm text-gray-500 myanmar-text">
            အကောင့်မရှိသေးပါက <Link to="/signup" className="text-blue-600 font-bold hover:underline">Register လုပ်ပါ</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
