
import React from 'react';
import { Link } from 'react-router-dom';
import { TOOLS } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative pt-20 pb-16 px-4 text-center overflow-hidden">
        <div className="max-w-4xl mx-auto space-y-8 relative z-10">
          <div className="inline-block px-4 py-1.5 bg-green-50 border border-green-100 rounded-full text-[10px] font-black uppercase tracking-widest text-green-700 mb-4 animate-bounce">
            Now 100% Free For Everyone
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900 leading-tight">
            <span className="myanmar-text">မြန်မာ Creator များအတွက်</span> <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-green-600 to-blue-600">
              အဆင့်မြင့် AI အခမဲ့
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto myanmar-text leading-relaxed">
            ရုပ်ရှင်အကျဉ်းချုပ်များ၊ ဇာတ်ညွှန်းများ နှင့် သဘာဝကျသော AI အသံများကို
            ယခုပဲ အခမဲ့ စတင်ဖန်တီးလိုက်ပါ။
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/signup"
              className="w-full sm:w-auto bg-black text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-800 transition-all shadow-xl shadow-black/10"
            >
              အခုပဲ စတင်အသုံးပြုပါ (Free)
            </Link>
            <Link
              to="/tools"
              className="w-full sm:w-auto bg-white text-gray-900 border border-gray-200 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-50 transition-all"
            >
              Tools များကြည့်မည်
            </Link>
          </div>
        </div>
        
        {/* Background blobs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 pointer-events-none">
          <div className="absolute top-20 left-1/4 w-72 h-72 bg-green-100 rounded-full blur-[100px] opacity-40"></div>
          <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-blue-100 rounded-full blur-[120px] opacity-40"></div>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold myanmar-text">ကျွန်ုပ်တို့၏ AI ကိရိယာများ</h2>
          <p className="text-gray-500 mt-2">လုပ်ငန်းဆောင်တာများကို AI ဖြင့် အလွယ်တကူ (အခမဲ့) လုပ်ဆောင်ပါ</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TOOLS.map((tool) => (
            <Link
              key={tool.id}
              to={tool.path}
              className="group p-8 bg-white border border-gray-100 rounded-3xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">{tool.icon}</div>
              <h3 className="text-xl font-bold mb-2 myanmar-text">{tool.titleMy}</h3>
              <p className="text-gray-500 text-sm leading-relaxed myanmar-text">{tool.descriptionMy}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Stats/Social Proof */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="space-y-1">
              <div className="text-4xl font-bold">10K+</div>
              <div className="text-gray-500 text-sm myanmar-text">အသုံးပြုသူများ</div>
            </div>
            <div className="space-y-1">
              <div className="text-4xl font-bold">50K+</div>
              <div className="text-gray-500 text-sm myanmar-text">ထုတ်လုပ်ပြီး ဇာတ်လမ်းများ</div>
            </div>
            <div className="space-y-1">
              <div className="text-4xl font-bold">Free</div>
              <div className="text-gray-500 text-sm myanmar-text">ဝန်ဆောင်မှု စရိတ်</div>
            </div>
            <div className="space-y-1">
              <div className="text-4xl font-bold">24/7</div>
              <div className="text-gray-500 text-sm myanmar-text">ဝန်ဆောင်မှု</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <section className="max-w-5xl mx-auto px-4">
        <div className="bg-black rounded-[3rem] p-12 text-center text-white relative overflow-hidden">
          <div className="relative z-10 space-y-6">
            <h2 className="text-4xl font-bold myanmar-text">Creators များအတွက် အကောင်းဆုံးလက်တွဲဖော်</h2>
            <p className="text-gray-400 text-lg myanmar-text">အကောင့်တစ်ခုပြုလုပ်ပြီး အခမဲ့ စတင်လိုက်ပါ။</p>
            <Link
              to="/signup"
              className="inline-block bg-white text-black px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors"
            >
              Create Account (Free)
            </Link>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-green-600/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-600/10 rounded-full -ml-20 -mb-20 blur-3xl"></div>
        </div>
      </section>
    </div>
  );
};

export default Home;
