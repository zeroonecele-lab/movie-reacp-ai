
import React, { useState, useRef, useEffect } from 'react';
import { generateContent } from '../services/geminiService';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

type AspectRatio = '16:9' | '9:16' | '1:1' | '4:3';
type OutputFormat = 'mp4' | 'mkv' | 'mp3' | 'wav';

const MovieRecap: React.FC = () => {
  const [movieName, setMovieName] = useState('');
  const [length, setLength] = useState<'short' | 'medium' | 'long'>('medium');
  const [result, setResult] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { user, checkUsage, incrementUsage } = useAuth();
  const navigate = useNavigate();

  // Media States
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  
  // Pro Controls
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('16:9');
  const [videoSpeed, setVideoSpeed] = useState(1.0);
  const [audioSpeed, setAudioSpeed] = useState(1.0);
  const [syncOffset, setSyncOffset] = useState(0); // in seconds
  const [outputFormat, setOutputFormat] = useState<OutputFormat>('mp4');

  const videoInputRef = useRef<HTMLInputElement>(null);
  const audioInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioPlayerRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    return () => {
      if (videoUrl) URL.revokeObjectURL(videoUrl);
      if (audioUrl) URL.revokeObjectURL(audioUrl);
    };
  }, [videoUrl, audioUrl]);

  const handleVideoChange = (file: File | null) => {
    if (!file) return;
    setVideoFile(file);
    if (videoUrl) URL.revokeObjectURL(videoUrl);
    setVideoUrl(URL.createObjectURL(file));
  };

  const handleAudioChange = (file: File | null) => {
    if (!file) return;
    setAudioFile(file);
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    setAudioUrl(URL.createObjectURL(file));
  };

  const handleGenerate = async () => {
    if (!user) { navigate('/login'); return; }
    setIsLoading(true);
    try {
      const systemInstruction = `You are a professional Burmese movie recap director. Create an engaging narration script. Use visual descriptions in brackets. Use natural spoken Burmese.`;
      const prompt = `Generate a ${length} movie recap script for "${movieName || 'this video'}". Include cues for sound effects. Current settings: Speed ${videoSpeed}x, Format ${outputFormat}, Aspect Ratio ${aspectRatio}.`;
      const text = await generateContent(prompt, systemInstruction);
      setResult(text || '');
      incrementUsage();
    } catch (error) {
      alert('Generation failed.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold myanmar-text text-gray-900">ZatLan Recap Studio Pro</h1>
        <p className="text-gray-500 mt-2 myanmar-text">ဗီဒီယိုနှင့် အသံကို စိတ်ကြိုက်ညှိနှိုင်းပြီး Recap များ ဖန်တီးပါ</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Editor Controls */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white p-8 border border-gray-100 rounded-[2.5rem] shadow-xl space-y-8">
            
            {/* File Selection */}
            <div className="grid grid-cols-2 gap-4">
              <div onClick={() => videoInputRef.current?.click()} className="aspect-square border-2 border-dashed border-gray-200 rounded-3xl flex flex-col items-center justify-center cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-all overflow-hidden relative">
                <input type="file" ref={videoInputRef} className="hidden" accept="video/*" onChange={(e) => handleVideoChange(e.target.files?.[0] || null)} />
                {videoUrl ? <video src={videoUrl} className="w-full h-full object-cover" /> : <div className="text-center px-4"><span className="text-2xl">📹</span><p className="text-[10px] font-black uppercase mt-1">Select Video</p></div>}
              </div>
              <div onClick={() => audioInputRef.current?.click()} className="aspect-square border-2 border-dashed border-gray-200 rounded-3xl flex flex-col items-center justify-center cursor-pointer hover:border-indigo-400 hover:bg-indigo-50 transition-all overflow-hidden relative">
                <input type="file" ref={audioInputRef} className="hidden" accept="audio/*" onChange={(e) => handleAudioChange(e.target.files?.[0] || null)} />
                {audioFile ? <div className="text-center p-4"><span className="text-2xl">🎙️</span><p className="text-[10px] font-bold truncate">{audioFile.name}</p></div> : <div className="text-center px-4"><span className="text-2xl">🎵</span><p className="text-[10px] font-black uppercase mt-1">Select Audio</p></div>}
              </div>
            </div>

            {/* Syng & Adjustment */}
            <div className="space-y-6 bg-gray-50 p-6 rounded-3xl border border-gray-100">
              <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Syng & Adjustments</h3>
              
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-bold"><span>Audio Sync Offset</span><span>{syncOffset > 0 ? `+${syncOffset}` : syncOffset}s</span></div>
                <input type="range" min="-5" max="5" step="0.1" value={syncOffset} onChange={(e) => setSyncOffset(parseFloat(e.target.value))} className="w-full h-1.5 accent-black" />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <div className="text-[9px] font-black text-gray-400 uppercase">Video Speed</div>
                  <select value={videoSpeed} onChange={(e) => setVideoSpeed(parseFloat(e.target.value))} className="w-full bg-white border border-gray-200 rounded-xl p-2 text-xs font-bold">
                    <option value="0.5">0.5x (Slow)</option>
                    <option value="1.0">1.0x (Normal)</option>
                    <option value="1.5">1.5x (Fast)</option>
                    <option value="2.0">2.0x (Double)</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <div className="text-[9px] font-black text-gray-400 uppercase">Audio Speed</div>
                  <select value={audioSpeed} onChange={(e) => setAudioSpeed(parseFloat(e.target.value))} className="w-full bg-white border border-gray-200 rounded-xl p-2 text-xs font-bold">
                    <option value="0.5">0.5x</option>
                    <option value="1.0">1.0x</option>
                    <option value="1.5">1.5x</option>
                    <option value="2.0">2.0x</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Output Config */}
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase">Render Aspect Ratio</label>
                <div className="grid grid-cols-4 gap-2">
                  {(['16:9', '9:16', '1:1', '4:3'] as AspectRatio[]).map(r => (
                    <button key={r} onClick={() => setAspectRatio(r)} className={`py-2 text-[9px] font-black rounded-lg border-2 transition-all ${aspectRatio === r ? 'bg-black text-white border-black' : 'bg-gray-50 text-gray-400 border-gray-100'}`}>{r}</button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase">Video Format</label>
                  <select value={outputFormat} onChange={(e) => setOutputFormat(e.target.value as OutputFormat)} className="w-full bg-gray-50 border border-gray-100 rounded-2xl p-4 text-sm font-bold">
                    <option value="mp4">MP4 (Best Compat)</option>
                    <option value="mkv">MKV (Pro Quality)</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase">Audio Export</label>
                  <select className="w-full bg-gray-50 border border-gray-100 rounded-2xl p-4 text-sm font-bold">
                    <option value="mp3">MP3 (Compressed)</option>
                    <option value="wav">WAV (Lossless)</option>
                  </select>
                </div>
              </div>
            </div>

            <button onClick={handleGenerate} disabled={isLoading || (!videoFile && !movieName)} className="w-full bg-blue-600 text-white py-5 rounded-[2rem] font-bold shadow-xl flex items-center justify-center gap-3">
              {isLoading ? <span className="myanmar-text">Rendering Studio...</span> : <><span className="text-xl">🎬</span><span className="myanmar-text">Recap ထုတ်မည်</span></>}
            </button>
          </div>
        </div>

        {/* Studio Preview */}
        <div className="lg:col-span-7">
          <div className="bg-white border border-gray-100 rounded-[3rem] shadow-2xl min-h-[600px] flex flex-col overflow-hidden">
            <div className="bg-gray-50/50 px-8 py-5 border-b border-gray-100 flex justify-end items-center">
              {result && <button onClick={() => navigator.clipboard.writeText(result)} className="text-[10px] font-black uppercase bg-white px-4 py-2 rounded-full border shadow-sm">Copy Script</button>}
            </div>
            <div className="p-10 flex-1 overflow-y-auto">
              {result ? (
                <div className="whitespace-pre-wrap text-xl leading-relaxed myanmar-text text-gray-800 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  {result}
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center text-gray-300">
                  <div className="text-8xl opacity-10">🎞️</div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieRecap;
