
import React, { useState, useRef } from 'react';
import { GoogleGenAI } from '@google/genai';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const VideoTranscriber: React.FC = () => {
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  
  const { user, checkUsage, incrementUsage } = useAuth();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (file: File | null) => {
    if (!file) return;
    if (!file.type.startsWith('video/')) {
      alert('ဗီဒီယိုဖိုင်များကိုသာ လက်ခံပါသည်။');
      return;
    }
    if (file.size > 20 * 1024 * 1024) {
      alert('ဖိုင်အရွယ်အစားသည် 20MB ထက်မကျော်ရပါ။');
      return;
    }
    
    setVideoFile(file);
    if (videoUrl) URL.revokeObjectURL(videoUrl);
    setVideoUrl(URL.createObjectURL(file));
    setResult('');
  };

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve((reader.result as string).split(',')[1]);
      reader.onerror = (error) => reject(error);
    });
  };

  const handleTranscribe = async () => {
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

    if (!videoFile) return;

    setIsLoading(true);
    try {
      const base64Data = await fileToBase64(videoFile);
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: {
          parts: [
            { inlineData: { data: base64Data, mimeType: videoFile.type } },
            { text: "Transcribe the speech in this video accurately into natural Burmese text. Return only the transcription text." }
          ]
        }
      });

      setResult(response.text || 'No speech detected.');
      incrementUsage();
    } catch (error) {
      console.error(error);
      alert('Transcription failed. Please try a smaller or different file.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold myanmar-text text-gray-900">ဗီဒီယိုမှ စာသားသို့ ပြောင်းလဲခြင်း</h1>
        <p className="text-gray-500 mt-2 myanmar-text">AI ကို အသုံးပြု၍ ဗီဒီယိုထဲမှ စကားပြောများကို စာသားအဖြစ် ပြောင်းလဲပါ</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Upload & Preview */}
        <div className="space-y-6">
          <div 
            onClick={() => !isLoading && fileInputRef.current?.click()}
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => { e.preventDefault(); setIsDragging(false); handleFileChange(e.dataTransfer.files[0]); }}
            className={`w-full aspect-video border-2 border-dashed rounded-[2.5rem] flex flex-col items-center justify-center cursor-pointer transition-all relative overflow-hidden group shadow-inner ${
              isDragging ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-blue-400 hover:bg-gray-50'
            } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <input 
              type="file" 
              className="hidden" 
              ref={fileInputRef}
              accept="video/*"
              onChange={(e) => handleFileChange(e.target.files?.[0] || null)}
              disabled={isLoading}
            />
            
            {videoUrl ? (
              <video 
                src={videoUrl} 
                className="w-full h-full object-cover"
                controls
              />
            ) : (
              <div className="text-center p-6">
                <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">📹</div>
                <p className="text-sm font-bold text-gray-800 myanmar-text">ဗီဒီယိုဖိုင်ကို ဒီနေရာသို့ ဆွဲတင်ပါ</p>
                <p className="text-[10px] text-gray-400 mt-2 uppercase tracking-widest font-black">MP4, WebM (Max 20MB)</p>
              </div>
            )}
          </div>

          <button
            onClick={handleTranscribe}
            disabled={isLoading || !videoFile}
            className="w-full bg-black text-white py-5 rounded-[2rem] font-bold hover:bg-gray-800 shadow-xl disabled:opacity-50 transition-all flex items-center justify-center space-x-3 active:scale-[0.98]"
          >
            {isLoading ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span className="myanmar-text">စာသားသို့ ပြောင်းနေသည်...</span>
              </>
            ) : (
              <>
                <span className="text-xl">📝</span>
                <span className="myanmar-text">စာသားသို့ ပြောင်းမည်</span>
              </>
            )}
          </button>
        </div>

        {/* Results */}
        <div className="bg-white border border-gray-100 rounded-[3rem] shadow-2xl flex flex-col overflow-hidden min-h-[400px]">
          <div className="bg-gray-50/50 px-8 py-5 border-b border-gray-100 flex justify-between items-center">
            <span className="text-xs font-black text-gray-400 uppercase tracking-widest">Transcription Result</span>
            {result && (
              <button 
                onClick={() => navigator.clipboard.writeText(result)}
                className="text-[10px] font-black uppercase tracking-widest bg-white px-4 py-2 rounded-full border hover:bg-gray-50 transition-all"
              >
                Copy Text
              </button>
            )}
          </div>
          <div className="p-10 flex-1 overflow-y-auto">
            {result ? (
              <div className="whitespace-pre-wrap text-lg leading-relaxed myanmar-text text-gray-800 animate-in fade-in slide-in-from-bottom-2">
                {result}
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center text-gray-300 space-y-6">
                <div className="text-7xl opacity-20">📜</div>
                <p className="text-sm font-bold myanmar-text text-gray-400">ရလဒ်စာသားများကို ဤနေရာတွင် ပြသပါမည်</p>
              </div>
            )}
          </div>
          {result && (
            <div className="p-6 bg-blue-50/30 border-t border-gray-50">
              <Link 
                to="/voice-generator" 
                state={{ text: result }}
                className="w-full flex items-center justify-center gap-2 py-3 bg-blue-600 text-white rounded-2xl text-sm font-bold hover:bg-blue-700 transition-all"
              >
                🎙️ TTS သို့ ပို့မည် (Voice Over လုပ်မည်)
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VideoTranscriber;
