
import React from 'react';
import { Link } from 'react-router-dom';

const Pricing: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      <div className="text-center mb-16 space-y-4">
        <h1 className="text-5xl font-extrabold myanmar-text text-gray-900">အရာအားလုံး အခမဲ့</h1>
        <p className="text-xl text-gray-500 max-w-2xl mx-auto myanmar-text leading-relaxed">
          ZatLan AI ၏ ဝန်ဆောင်မှုအားလုံးကို <span className="text-green-600 font-bold">၁၀၀% အခမဲ့</span> အသုံးပြုနိုင်ရန် စီစဉ်ပေးလိုက်ပါသည်။
        </p>
      </div>

      <div className="max-w-3xl mx-auto bg-white p-12 rounded-[4rem] border border-gray-100 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 rounded-full -mr-10 -mt-10 blur-2xl"></div>
        <div className="relative z-10 space-y-10">
          <div className="text-center space-y-2">
            <h3 className="text-3xl font-black text-gray-900 uppercase tracking-tight">Open For Everyone</h3>
            <div className="text-6xl font-black text-green-600">FREE</div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-8 border-y border-gray-100">
            <div className="space-y-4">
              <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Included Features</h4>
              <ul className="space-y-3">
                {['Unlimited Voice Generations', 'All Premium HD Voices', 'Unlimited Movie Recaps', 'MP3 & WAV Downloads', 'No Hidden Fees'].map(f => (
                  <li key={f} className="flex items-center gap-3 text-sm font-bold text-gray-700">
                    <span className="text-green-500">✓</span> {f}
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Why Free?</h4>
              <p className="text-sm font-medium text-gray-500 myanmar-text leading-relaxed">
                ကျွန်ုပ်တို့သည် မြန်မာ Creator များအားလုံး AI နည်းပညာကို အလွယ်တကူ လက်လှမ်းမီစေရန် ရည်ရွယ်၍ အခမဲ့ ဖွင့်လှစ်ပေးထားခြင်း ဖြစ်ပါသည်။
              </p>
            </div>
          </div>

          <div className="text-center">
            <Link
              to="/signup"
              className="inline-block bg-black text-white px-12 py-5 rounded-[2.5rem] font-black text-sm uppercase tracking-widest hover:bg-gray-800 transition-all shadow-xl shadow-black/20"
            >
              Start Creating Now ➔
            </Link>
          </div>
        </div>
      </div>
      
      <div className="mt-20 text-center text-gray-400">
        <p className="text-xs uppercase font-black tracking-widest">No credit card required • No hidden limits</p>
      </div>
    </div>
  );
};

export default Pricing;
