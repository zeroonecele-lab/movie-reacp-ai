
import React, { useState } from 'react';
import { generateContent } from '../services/geminiService';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

type ScriptType = 'story' | 'recap' | 'youtube' | 'tiktok';
type ScriptTone = 'dramatic' | 'funny' | 'informative' | 'scary' | 'natural';

const ScriptWriter: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [type, setType] = useState<ScriptType>('story');
  const [tone, setTone] = useState<ScriptTone>('natural');
  const [result, setResult] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { user, checkUsage, incrementUsage } = useAuth();
  const navigate = useNavigate();

  const scriptTypes = [
    { id: 'story', label: 'ပုံပြင် (Story)', icon: '📖' },
    { id: 'recap', label: 'ရုပ်ရှင်အကျဉ်းချုပ် (Movie Recap)', icon: '🎬' },
    { id: 'youtube', label: 'YouTube နောက်ခံစကားပြော', icon: '📺' },
    { id: 'tiktok', label: 'TikTok ဗီဒီယိုတို', icon: '📱' },
  ];

  const scriptTones = [
    { id: 'natural', label: 'သဘာဝကျသော (Natural)', color: 'bg-gray-100' },
    { id: 'dramatic', label: 'စိတ်လှုပ်ရှားဖွယ် (Dramatic)', color: 'bg-red-50' },
    { id: 'funny', label: 'ရယ်မောဖွယ် (Funny)', color: 'bg-yellow-50' },
    { id: 'informative', label: 'ဗဟုသုတရဖွယ် (Informative)', color: 'bg-blue-50' },
    { id: 'scary', label: 'ထိတ်လန့်ဖွယ် (Scary)', color: 'bg-purple-50' },
  ];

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

    if (!topic.trim()) {
      alert('ဇာတ်လမ်း သို့မဟုတ် အကြောင်းအရာ တစ်ခုခု ထည့်သွင်းပေးပါ။');
      return;
    }

    setIsLoading(true);
    setResult('');

    const systemInstruction = `You are an expert scriptwriter specialized in the Myanmar market. 
    You write engaging, high-quality scripts in Myanmar language using natural, modern spoken Burmese. 
    Format the script clearly with scene headings or narrator marks where appropriate.`;

    const prompt = `Write a professional ${type} script about "${topic}". 
    The tone of the script should be ${tone}. 
    Make it detailed and ready for production. 
    Use natural spoken Burmese language throughout.`;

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
      type: 'Script',
      title: topic || 'Untitled Script',
      content: result,
      date: 'Just now',
      category: 'Script'
    };
    localStorage.setItem('zatlan_public_feed', JSON.stringify([newPost, ...currentFeed]));
    alert('အများသူငါ ကြည့်ရှုနိုင်ရန် တင်ပြီးပါပြီ။ Explore page တွင် ကြည့်ရှုနိုင်ပါသည်။');
    navigate('/explore');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold myanmar-text text-gray-900">AI ဇာတ်ညွှန်း ရေးသားခြင်း</h1>
        <p className="text-gray-500 mt-3 myanmar-text text-lg">ပုံပြင်များ၊ YouTube နှင့် TikTok များအတွက် အရည်အသွေးမြင့် ဇာတ်ညွှန်းများ ဖန်တီးပါ</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Input Form */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white p-8 border border-gray-100 rounded-[2.5rem] shadow-xl space-y-8">
            <div className="space-y-4">
              <label className="text-sm font-bold text-gray-700 myanmar-text uppercase tracking-wider block">ဇာတ်ညွှန်းအမျိုးအစား</label>
              <div className="grid grid-cols-1 gap-2">
                {scriptTypes.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setType(t.id as ScriptType)}
                    className={`flex items-center gap-3 p-4 rounded-2xl border-2 transition-all text-left ${
                      type === t.id 
                        ? 'border-blue-600 bg-blue-50 text-blue-600 shadow-md' 
                        : 'border-gray-50 bg-gray-50 hover:border-gray-200'
                    }`}
                  >
                    <span className="text-xl">{t.icon}</span>
                    <span className="text-sm font-bold myanmar-text">{t.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-sm font-bold text-gray-700 myanmar-text uppercase tracking-wider block">အသံနေအထား (Tone)</label>
              <div className="flex flex-wrap gap-2">
                {scriptTones.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTone(t.id as ScriptTone)}
                    className={`px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest border-2 transition-all ${
                      tone === t.id 
                        ? 'border-blue-600 bg-blue-600 text-white shadow-lg' 
                        : `border-transparent ${t.color} text-gray-600 hover:border-gray-200`
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-sm font-bold text-gray-700 myanmar-text uppercase tracking-wider block">အကြောင်းအရာ သို့မဟုတ် ခေါင်းစဉ်</label>
              <textarea
                className="w-full h-32 p-5 bg-gray-50 border border-gray-100 rounded-3xl focus:ring-4 focus:ring-blue-100 focus:bg-white focus:border-blue-400 transition-all outline-none text-sm leading-relaxed myanmar-text font-medium"
                placeholder="ဥပမာ - ကြောက်စရာကောင်းတဲ့ တောနက်ထဲက ပုံပြင်..."
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
              />
            </div>

            <button
              onClick={handleGenerate}
              disabled={isLoading || !topic.trim()}
              className="w-full bg-blue-600 text-white py-5 rounded-[2rem] font-bold hover:bg-blue-700 shadow-xl shadow-blue-100 disabled:opacity-50 transition-all flex items-center justify-center space-x-3 active:scale-[0.98]"
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  <span className="myanmar-text">ဇာတ်ညွှန်း ရေးသားနေသည်...</span>
                </>
              ) : (
                <>
                  <span className="text-xl">✍️</span>
                  <span className="myanmar-text">ဇာတ်ညွှန်း ထုတ်မည်</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Column: Result Display */}
        <div className="lg:col-span-8">
          <div className="bg-white border border-gray-100 rounded-[3rem] shadow-2xl min-h-[700px] flex flex-col overflow-hidden">
            <div className="bg-gray-50/50 px-8 py-6 border-b border-gray-100 flex justify-between items-center backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full ${result ? 'bg-green-500 animate-pulse' : 'bg-gray-300'}`}></div>
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Generated Production Script</span>
              </div>
              {result && (
                <div className="flex gap-3">
                  <button 
                    onClick={publishToExplore}
                    className="text-[10px] font-black uppercase tracking-widest bg-gray-900 text-white px-5 py-2.5 rounded-full hover:bg-black transition-all shadow-md flex items-center gap-2"
                  >
                    <span>🌐</span> Publish Online
                  </button>
                  <button 
                    onClick={() => {
                      navigator.clipboard.writeText(result);
                      alert('Copied to clipboard!');
                    }}
                    className="text-[10px] font-black uppercase tracking-widest bg-white px-5 py-2.5 rounded-full border hover:bg-gray-50 transition-all shadow-sm flex items-center gap-2"
                  >
                    <span>📋</span> Copy
                  </button>
                  <button 
                    onClick={() => navigate('/voice-generator', { state: { text: result } })}
                    className="text-[10px] font-black uppercase tracking-widest bg-blue-600 text-white px-5 py-2.5 rounded-full hover:bg-blue-700 transition-all shadow-lg flex items-center gap-2"
                  >
                    <span>🎙️</span> Voice
                  </button>
                </div>
              )}
            </div>
            <div className="p-10 lg:p-14 flex-1 overflow-y-auto">
              {result ? (
                <div className="whitespace-pre-wrap text-xl leading-relaxed myanmar-text text-gray-800 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  {result}
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center text-gray-300 space-y-8 py-20">
                  <div className="text-9xl opacity-10">✍️</div>
                  <div className="space-y-3">
                    <p className="text-2xl font-bold myanmar-text text-gray-400">ဇာတ်ညွှန်း ရေးသားရန် အသင့်ရှိသည်</p>
                    <p className="text-sm font-medium uppercase tracking-widest text-gray-300 max-w-sm mx-auto">Enter your topic and click generate to start your next production.</p>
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

export default ScriptWriter;
