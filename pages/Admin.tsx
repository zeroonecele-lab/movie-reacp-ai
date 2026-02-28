
import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const Admin: React.FC = () => {
  const { user, allUsers, isAdmin, upgradeToPro, downgradeToFree, deleteUser } = useAuth();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="text-center space-y-4">
          <div className="text-6xl">🔒</div>
          <h1 className="text-2xl font-black uppercase tracking-widest text-gray-900">Access Denied</h1>
          <p className="text-gray-500 myanmar-text">ဤစာမျက်နှာကို ဝင်ရောက်ရန် ခွင့်ပြုချက်မရှိပါ။</p>
          <button 
            onClick={() => navigate('/')}
            className="px-8 py-3 bg-black text-white rounded-full font-bold text-sm"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const filteredUsers = allUsers.filter(u => 
    u.name.toLowerCase().includes(search.toLowerCase()) || 
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  const stats = {
    total: allUsers.length,
    pro: allUsers.filter(u => u.plan === 'pro').length,
    free: allUsers.filter(u => u.plan === 'free').length,
  };

  return (
    <div className="bg-[#fafafa] min-h-screen pb-20">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
          <div className="space-y-1">
            <h1 className="text-3xl font-black text-gray-900 uppercase tracking-tight">Admin Console</h1>
            <p className="text-gray-500 font-medium myanmar-text">အသုံးပြုသူများကို စီမံခန့်ခွဲရန် နေရာ</p>
          </div>
          <div className="flex gap-4">
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
              <input 
                type="text" 
                placeholder="Search users..." 
                className="pl-12 pr-6 py-3 bg-white border border-gray-100 rounded-2xl shadow-sm outline-none focus:ring-2 focus:ring-blue-100 transition-all w-64 text-sm"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-2">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Total Users</p>
            <p className="text-4xl font-black text-gray-900">{stats.total}</p>
          </div>
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-2">
            <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Pro Members</p>
            <p className="text-4xl font-black text-blue-600">{stats.pro}</p>
          </div>
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-2">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Free/Trial Users</p>
            <p className="text-4xl font-black text-gray-900">{stats.free}</p>
          </div>
        </div>

        {/* Users Table */}
        <div className="bg-white rounded-[3rem] border border-gray-100 shadow-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50/50 border-b border-gray-100">
                  <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">User Details</th>
                  <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Joined Date</th>
                  <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Status</th>
                  <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredUsers.map((u) => (
                  <tr key={u.id} className="hover:bg-gray-50/30 transition-colors group">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-white ${u.plan === 'pro' ? 'bg-blue-600' : 'bg-gray-300'}`}>
                          {u.name[0].toUpperCase()}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-gray-900">{u.name}</p>
                          <p className="text-[11px] text-gray-400 font-medium">{u.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-xs font-bold text-gray-500 italic">
                      {u.joinedDate}
                    </td>
                    <td className="px-8 py-6">
                      <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ${
                        u.plan === 'pro' 
                          ? 'bg-blue-50 text-blue-600 border-blue-100' 
                          : 'bg-gray-50 text-gray-400 border-gray-200'
                      }`}>
                        {u.plan}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-right space-x-2">
                      {u.plan === 'free' ? (
                        <button 
                          onClick={() => upgradeToPro(u.id)}
                          className="bg-blue-600 text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-700 shadow-lg shadow-blue-100 transition-all active:scale-95"
                        >
                          Make Pro
                        </button>
                      ) : (
                        <button 
                          onClick={() => downgradeToFree(u.id)}
                          className="bg-white border border-gray-200 text-gray-500 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-gray-50 transition-all active:scale-95"
                        >
                          Downgrade
                        </button>
                      )}
                      <button 
                        onClick={() => {
                          if (confirm(`Delete user ${u.name}?`)) deleteUser(u.id);
                        }}
                        className="bg-red-50 text-red-500 p-2 rounded-xl hover:bg-red-500 hover:text-white transition-all active:scale-90"
                      >
                        🗑️
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filteredUsers.length === 0 && (
            <div className="py-20 text-center space-y-3 opacity-20">
              <div className="text-6xl">🔍</div>
              <p className="text-xs font-black uppercase tracking-widest">No users found matching "{search}"</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Admin;
