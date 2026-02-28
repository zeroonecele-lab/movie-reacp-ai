
import React, { useState } from 'react';
import { generateContent } from '../services/geminiService';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const DialogueNaturalizer: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [result, setResult] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { user, checkUsage, incrementUsage } = useAuth();
  const navigate = useNavigate();

  const handleNaturalize = async () => {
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

    if (!inputText.trim()) {
      alert('ပြောင်းလဲလိုသည့် စာသားတစ်ခုခု ထည့်သွင်းပေးပါ။');
      return;
    }

    setIsLoading(true);
    setResult('');

    const systemInstruction = `You are a linguistics expert specialized in the Burmese language. 
    Your primary task is to convert formal, literary, or book-style Burmese text (စာအရေးအသား) into natural, colloquial, and modern spoken dialogue (စကားပြော) as used in everyday life, movies, and modern stories. 
    Maintain the original meaning and emotion perfectly while changing particles like 'သည်' to 'တယ်', 'သနည်း' to 'လဲ', etc., to sound natural.`;

    const prompt = `Convert the following formal Burmese text into natural, modern spoken Burmese dialogue:
    
    "${inputText}"
    
    Provide only the converted natural text.`;

    try {
      const text = await generateContent(prompt, systemInstruction);
      setResult(text || '');
      incrementUsage();
    } catch (error) {
      console.error(error);
      alert('ပြောင်းလဲမှု အဆင်မပြေပါ။ ထပ်မံကြိုးစားကြည့်ပါ။');
    } finally {
      setIsLoading(false);
    }
  };

  const copyResult = () => {
    navigator.clipboard.writeText(result);
    alert('ကော်ပီကူးယူပြီးပါပြီ');
  };

  const sendToTts = () => {
    navigate('/voice-generator', { state: { text: result } });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold myanmar-text text-gray-900">စကားပြော သဘာဝကျအောင် ပြောင်းလဲခြင်း</h1>
        <p className="text-gray-500 mt-3 myanmar-text text-lg">စာအရေးအသားများကို သဘာဝကျသော မြန်မာစကားပြောအဖြစ် AI ဖြင့် အလွယ်တကူ ပြောင်းလဲပါ</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
        {/* Input Card */}
        <div className="bg-white border border-gray-100 rounded-[2.5rem] shadow-xl p-8 flex flex-col">
          <div className="mb-6 flex justify-between items-center">
            <label className="text-sm font-black text-gray-400 myanmar-text uppercase tracking-widest">မူရင်း စာအရေးအသား</label>
            <span className="text-[10px] font-bold text-blue-500 bg-blue-50 px-3 py-1 rounded-full uppercase tracking-tighter">Literary Style</span>
          </div>
          
          <textarea
            className="flex-1 w-full min-h-[300px] p-6 bg-gray-50 border border-gray-100 rounded-3xl focus:ring-4 focus:ring-blue-100 focus:bg-white focus:border-blue-400 transition-all outline-none text-lg leading-relaxed myanmar-text placeholder:text-gray-300 shadow-inner"
            placeholder="ဒီနေရာမှာ စာအရေးအသား (ဥပမာ - သူသည် အိမ်သို့ သွားလေသည်။) ကို ရိုက်ထည့်ပါ..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
          />

          <button
            onClick={handleNaturalize}
            disabled={isLoading || !inputText.trim()}
            className="w-full mt-6 bg-black text-white py-5 rounded-[2rem] font-bold hover:bg-gray-800 shadow-xl disabled:opacity-50 transition-all flex items-center justify-center space-x-3 active:scale-[0.98]"
          >
            {isLoading ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span className="myanmar-text">ပြောင်းလဲနေသည်...</span>
              </>
            ) : (
              <>
                <span className="text-xl">✨</span>
                <span className="myanmar-text">စကားပြောသို့ ပြောင်းမည်</span>
              </>
            )}
          </button>
        </div>

        {/* Output Card */}
        <div className="bg-white border border-gray-100 rounded-[2.5rem] shadow-xl p-8 flex flex-col relative overflow-hidden">
          <div className="mb-6 flex justify-between items-center">
            <label className="text-sm font-black text-gray-400 myanmar-text uppercase tracking-widest">ပြောင်းလဲပြီး စကားပြော</label>
            <span className={`text-[10px] font-bold ${result ? 'text-green-500 bg-green-50' : 'text-gray-400 bg-gray-50'} px-3 py-1 rounded-full uppercase tracking-tighter`}>
              {result ? 'Natural Spoken' : 'Waiting...'}
            </span>
          </div>

          <div className="flex-1 p-6 bg-blue-50/30 border border-blue-100/50 rounded-3xl min-h-[300px] whitespace-pre-wrap text-xl leading-relaxed myanmar-text text-gray-800 shadow-inner relative">
            {result || (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-300 opacity-50 space-y-4">
                <div className="text-6xl">🗣️</div>
                <p className="text-xs font-bold uppercase tracking-widest">Natural dialogue will appear here</p>
              </div>
            )}
            {result}
          </div>

          <div className="mt-6 flex gap-4">
            <button
              onClick={copyResult}
              disabled={!result}
              className="flex-1 bg-white border border-gray-200 text-gray-900 py-4 rounded-2xl font-bold hover:bg-gray-50 disabled:opacity-30 transition-all shadow-sm active:scale-95"
            >
              📋 Copy
            </button>
            <button
              onClick={sendToTts}
              disabled={!result}
              className="flex-1 bg-blue-600 text-white py-4 rounded-2xl font-bold hover:bg-blue-700 disabled:opacity-30 transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2"
            >
              🎙️ Listen
            </button>
          </div>
        </div>
      </div>

      <div className="mt-16 max-w-3xl mx-auto bg-gray-50 p-10 rounded-[3rem] border border-gray-100">
        <h3 className="font-bold text-gray-900 mb-6 myanmar-text text-xl">💡 ဥပမာများ</h3>
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-8 items-center border-b border-gray-200 pb-4">
            <div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">စာအရေးအသား</p>
              <p className="text-sm font-medium myanmar-text italic">"မိုးရွာနေသောကြောင့် ကျွန်တော် မလာနိုင်တော့ပါ။"</p>
            </div>
            <div className="border-l border-gray-200 pl-8">
              <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-1">စကားပြော (Natural)</p>
              <p className="text-sm font-bold myanmar-text text-blue-600">"မိုးရွာနေလို့ ကျွန်တော် မလာနိုင်တော့ဘူး။"</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8 items-center border-b border-gray-200 pb-4">
            <div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">စာအရေးအသား</p>
              <p className="text-sm font-medium myanmar-text italic">"သင်သည် မည်သည့်အချိန်တွင် ရောက်ရှိမည်နည်း။"</p>
            </div>
            <div className="border-l border-gray-200 pl-8">
              <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-1">စကားပြော (Natural)</p>
              <p className="text-sm font-bold myanmar-text text-blue-600">"မင်း ဘယ်အချိန် ရောက်မလဲ။"</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DialogueNaturalizer;
