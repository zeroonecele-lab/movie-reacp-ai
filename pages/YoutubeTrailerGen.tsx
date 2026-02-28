
import React, { useState } from 'react';
import { generateContent } from '../services/geminiService';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const YoutubeTrailerGen: React.FC = () => {
  const [movieTitle, setMovieTitle] = useState('');
  const [duration, setDuration] = useState<'30s' | '60s' | '90s'>('60s');
  const [tone, setTone] = useState('Exciting');
  const [result, setResult] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { user, checkUsage, incrementUsage } = useAuth();
  const navigate = useNavigate();

  const handleGenerate = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    const usage = checkUsage();
    if (!usage.canUse) {
      alert('ဤဝန်ဆောင်မှုကို အသုံးပြုရန် Pro Plan သို့ အဆင့်မြှင့်တင်ရန် လိုအပ်ပါသည်။');
      navigate('/pricing');
      return;
    }

    if (!movieTitle.trim()) {
      alert('ရုပ်ရှင်အမည် ထည့်သွင်းပေးပါ။');
      return;
    }

    setIsLoading(true);
    setResult('');

    const systemInstruction = `You are a professional YouTube trailer editor and scriptwriter for the Myanmar market. 
    You write high-energy, engaging trailer scripts in Myanmar language using natural spoken Burmese.
    Include visual cues, sound effect suggestions, and dialogue timestamps.
    Format clearly with:
    [Visual: description]
    [Audio: voiceover or music cue]
    [Pacing: fast, slow, buildup]`;

    const prompt = `Create a high-impact YouTube trailer script for a movie titled "${movieTitle}".
    Target Duration: ${duration}.
    Overall Tone: ${tone}.
    Make it hook-driven and optimized for social media engagement. 
    Use natural Burmese spoken language for the voiceover parts.`;

    try {
      const text = await generateContent(prompt, systemInstruction);
      setResult(text || '');
      incrementUsage();
    } catch (error) {
      console.error(error);
      alert('ဇာတ်ညွှန်းထုတ်လုပ်မှု အဆင်မပြေပါ။ ထပ်မံကြိုးစားကြည့်ပါ။');
    } finally {
      setIsLoading(false);
    }
  };

  const publishToExplore = () => {
    if (!user || !result) return;
    const currentFeed = JSON.parse(localStorage.getItem('zatlan_public_feed') || '[]');
    const newPost = {
      id: Math.random().toString(36).substring(7),
      userName: user.name,
      type: 'Trailer',
      title: `${movieTitle} Trailer`,
      content: result,
      date: 'Just now',
      category: 'Movie'
    };
    localStorage.setItem('zatlan_public_feed', JSON.stringify([newPost, ...currentFeed]));
    alert('အများသူငါ ကြည့်ရှုနိုင်ရန် တင်ပြီးပါပြီ။ Explore page တွင် ကြည့်ရှုနိုင်ပါသည်။');
    navigate('/explore');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold myanmar-text text-gray-900">YouTube Trailer ဖန်တီးစနစ်</h1>
        <p className="text-gray-500 mt-3 myanmar-text text-lg">စိတ်လှုပ်ရှားဖွယ်ရာ Trailer ဇာတ်ညွှန်းများကို visual cues များဖြင့် ဖန်တီးပါ</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Form */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white p-8 border border-gray-100 rounded-[2.5rem] shadow-xl space-y-8">
            <div className="space-y-4">
              <label className="text-sm font-bold text-gray-700 myanmar-text uppercase tracking-wider block">ရုပ်ရှင်အမည်</label>
              <input
                type="text"
                className="w-full p-5 bg-gray-50 border border-gray-100 rounded-3xl focus:ring-4 focus:ring-blue-100 focus:bg-white focus:border-blue-400 transition-all outline-none font-bold placeholder:text-gray-300"
                placeholder="ဥပမာ - Spider-Man"
                value={movieTitle}
                onChange={(e) => setMovieTitle(e.target.value)}
              />
            </div>

            <div className="space-y-4">
              <label className="text-sm font-bold text-gray-700 myanmar-text uppercase tracking-wider block">ကြာချိန် (Duration)</label>
              <div className="grid grid-cols-3 gap-2">
                {(['30s', '60s', '90s'] as const).map((d) => (
                  <button
                    key={d}
                    onClick={() => setDuration(d)}
                    className={`py-3 rounded-2xl border-2 transition-all font-bold ${
                      duration === d 
                        ? 'border-blue-600 bg-blue-50 text-blue-600' 
                        : 'border-gray-50 bg-gray-50 text-gray-400 hover:border-gray-200'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-sm font-bold text-gray-700 myanmar-text uppercase tracking-wider block">အသံနေအထား (Tone)</label>
              <select 
                value={tone}
                onChange={(e) => setTone(e.target.value)}
                className="w-full p-5 bg-gray-50 border border-gray-100 rounded-3xl focus:ring-4 focus:ring-blue-100 focus:bg-white focus:border-blue-400 transition-all outline-none font-bold appearance-none"
              >
                <option>Exciting</option>
                <option>Dramatic</option>
                <option>Horror</option>
                <option>Cinematic</option>
                <option>Action-packed</option>
              </select>
            </div>

            <button
              onClick={handleGenerate}
              disabled={isLoading || !movieTitle.trim()}
              className="w-full bg-indigo-600 text-white py-5 rounded-[2rem] font-bold hover:bg-indigo-700 shadow-xl shadow-indigo-100 disabled:opacity-50 transition-all flex items-center justify-center space-x-3 active:scale-[0.98]"
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  <span className="myanmar-text">Trailer ဖန်တီးနေသည်...</span>
                </>
              ) : (
                <>
                  <span className="text-xl">🧨</span>
                  <span className="myanmar-text">Trailer Script ထုတ်မည်</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Column: Preview */}
        <div className="lg:col-span-8">
          <div className="bg-white border border-gray-100 rounded-[3rem] shadow-2xl min-h-[700px] flex flex-col overflow-hidden">
            <div className="bg-gray-50/50 px-8 py-6 border-b border-gray-100 flex justify-between items-center backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full ${result ? 'bg-indigo-500 animate-pulse' : 'bg-gray-300'}`}></div>
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">YouTube Trailer Blueprint</span>
              </div>
              {result && (
                <div className="flex gap-3">
                  <button 
                    onClick={publishToExplore}
                    className="text-[10px] font-black uppercase tracking-widest bg-gray-900 text-white px-5 py-2.5 rounded-full hover:bg-black transition-all shadow-md flex items-center gap-2"
                  >
                    <span>🌐</span> Publish
                  </button>
                  <button 
                    onClick={() => {
                      navigator.clipboard.writeText(result);
                      alert('Copied!');
                    }}
                    className="text-[10px] font-black uppercase tracking-widest bg-white px-5 py-2.5 rounded-full border hover:bg-gray-50 transition-all shadow-sm"
                  >
                    📋 Copy
                  </button>
                </div>
              )}
            </div>
            <div className="p-10 lg:p-14 flex-1 overflow-y-auto">
              {result ? (
                <div className="whitespace-pre-wrap text-lg leading-relaxed myanmar-text text-gray-800 animate-in fade-in slide-in-from-bottom-4">
                  {result}
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center text-gray-300 space-y-8 py-20">
                  <div className="text-9xl opacity-10">🎬</div>
                  <div className="space-y-3">
                    <p className="text-2xl font-bold myanmar-text text-gray-400">Trailer Script ထွက်လာရန် စောင့်ဆိုင်းနေသည်</p>
                    <p className="text-sm font-medium uppercase tracking-widest text-gray-300 max-w-sm mx-auto">Fill in the movie details and let AI direct your trailer script.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default YoutubeTrailerGen;
