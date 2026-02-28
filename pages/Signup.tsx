
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Signup: React.FC = () => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !name) return;
    signup(email, name);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full bg-white border border-gray-100 rounded-[2.5rem] shadow-2xl p-10 space-y-8">
        <div className="text-center space-y-2">
          <div className="inline-block w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-bold text-2xl">Z</span>
          </div>
          <h1 className="text-3xl font-bold myanmar-text">အကောင့်သစ်ပြုလုပ်ပါ</h1>
          <p className="text-gray-500 myanmar-text text-sm">ယခုပဲ စတင်ပြီး AI ကိရိယာများကို အသုံးပြုလိုက်ပါ</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 myanmar-text">အမည်အပြည့်အစုံ</label>
            <input
              type="text"
              required
              className="w-full p-4 border border-gray-100 bg-gray-50 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:bg-white transition-all outline-none"
              placeholder="သင်၏အမည်..."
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
          <div className="flex items-center gap-2 px-1">
            <input type="checkbox" required id="terms" className="w-4 h-4 rounded text-blue-600" />
            <label htmlFor="terms" className="text-xs text-gray-500 myanmar-text">
              စည်းကမ်းချက်များကို သဘောတူညီပါသည်။
            </label>
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-100 active:scale-[0.98]"
          >
            Register Now
          </button>
        </form>

        <div className="text-center">
          <p className="text-sm text-gray-500 myanmar-text">
            အကောင့်ရှိပြီးသားလား? <Link to="/login" className="text-blue-600 font-bold hover:underline">Login ဝင်ပါ</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
