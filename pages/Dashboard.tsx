
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { TOOLS } from '../constants';
import { useAuth } from '../contexts/AuthContext';

const Dashboard: React.FC = () => {
  const { user, usage, checkUsage } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    navigate('/login');
    return null;
  }

  const isPro = true; // Everyone is effectively Pro now
  const { remaining } = checkUsage();
  
  const history = [
    { id: '1', type: 'Movie Recap', title: 'Spider-Man Recap', date: '2 hours ago', status: 'Completed' },
    { id: '2', type: 'Voice Gen', title: 'Horror Story Intro', date: 'Yesterday', status: 'Completed' },
    { id: '3', type: 'Script', title: 'Cooking Show Narration', date: '2 days ago', status: 'Completed' },
  ];

  return (
    <div className="bg-[#fafafa] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div className="space-y-1">
            <h1 className="text-4xl font-extrabold myanmar-text text-gray-900 tracking-tight">
              မင်္ဂလာပါ၊ {user.name}
            </h1>
            <p className="text-gray-500 font-medium">သင်၏ ဖန်တီးမှုများကို ယနေ့ အကန့်အသတ်မဲ့ စတင်လိုက်ပါ။</p>
          </div>
          
          <div className="flex items-center gap-4 bg-white p-2 pr-6 rounded-full border border-gray-100 shadow-sm">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-black text-xl shadow-lg bg-green-600`}>
              {user.name[0].toUpperCase()}
            </div>
            <div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Status</p>
              <p className="text-sm font-bold text-gray-900">
                Unlimited Free Access
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          <div className="lg:col-span-2 space-y-12">
            <section>
              <div className="flex items-center justify-between mb-6 px-2">
                <h2 className="text-sm font-black text-gray-400 myanmar-text uppercase tracking-widest">AI ကိရိယာများ</h2>
                <Link to="/tools" className="text-xs font-bold text-blue-600 hover:underline">View all tools</Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {TOOLS.slice(0, 4).map((tool) => (
                  <Link
                    key={tool.id}
                    to={tool.path}
                    className="group bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all flex items-center gap-5"
                  >
                    <div className="text-4xl bg-gray-50 w-16 h-16 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-inner">
                      {tool.icon}
                    </div>
                    <div>
                      <h3 className="text-sm font-black myanmar-text text-gray-800 mb-1">{tool.titleMy}</h3>
                      <p className="text-[11px] text-gray-400 line-clamp-1">{tool.descriptionMy}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            <section>
              <div className="flex items-center justify-between mb-6 px-2">
                <h2 className="text-sm font-black text-gray-400 myanmar-text uppercase tracking-widest">လတ်တလော လုပ်ဆောင်မှုများ</h2>
              </div>
              <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-gray-50/50 border-b border-gray-50">
                      <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Type</th>
                      <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Project Name</th>
                      <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Date</th>
                      <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {history.map((item) => (
                      <tr key={item.id} className="hover:bg-gray-50/50 transition-colors group">
                        <td className="px-8 py-5">
                          <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-[9px] font-black uppercase tracking-widest border border-blue-100">
                            {item.type}
                          </span>
                        </td>
                        <td className="px-8 py-5 text-sm font-bold text-gray-700">{item.title}</td>
                        <td className="px-8 py-5 text-xs font-medium text-gray-400 italic">{item.date}</td>
                        <td className="px-8 py-5 text-right">
                          <button className="opacity-0 group-hover:opacity-100 transition-opacity bg-black text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-md">
                            Open
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>

          <div className="space-y-8">
            <section className="bg-black text-white p-10 rounded-[3rem] shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-40 h-40 bg-green-600/30 blur-[100px] rounded-full -mr-16 -mt-16 transition-transform duration-700"></div>
              
              <div className="relative z-10 space-y-8">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Global Usage Status</p>
                    <h3 className="text-2xl font-bold">Unlimited Access</h3>
                  </div>
                  <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-xl">
                    🌟
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-end">
                    <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Daily Credits</span>
                    <span className="text-sm font-black">∞ / ∞</span>
                  </div>
                  <div className="h-3 w-full bg-white/10 rounded-full overflow-hidden p-0.5">
                    <div className="h-full rounded-full w-full bg-green-500 shadow-[0_0_15px_rgba(34,197,94,0.5)]"></div>
                  </div>
                </div>

                <div className="p-4 bg-white/5 border border-white/10 rounded-2xl text-[10px] text-gray-300 myanmar-text text-center">
                  ယခုအချိန်တွင် ဝန်ဆောင်မှုအားလုံးကို အခမဲ့ အသုံးပြုနိုင်ပါသည်။
                </div>
              </div>
            </section>

            <section className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-4">
              <h4 className="text-[10px] font-black text-blue-600 uppercase tracking-widest flex items-center gap-2">
                <span className="text-lg">💡</span> Free For All
              </h4>
              <p className="text-xs text-gray-500 myanmar-text leading-relaxed font-bold">
                ZatLan AI ကို အခမဲ့ ပေးထားခြင်းဖြစ်သောကြောင့် စိတ်ကြိုက် အသုံးပြုနိုင်ပါသည်။
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
