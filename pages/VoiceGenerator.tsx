
import React, { useState, useRef, useEffect } from 'react';
import { generateBurmeseSpeech, transcribeAudio, pcmToWav, decodeAudio } from '../services/geminiService';
import { VoiceOption, AudioQuality } from '../types';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';

const VOICE_PAGE_MAX_MB = 500;
const VOICE_PAGE_MAX_BYTES = VOICE_PAGE_MAX_MB * 1024 * 1024;

export default function VoiceGenerator() {
  const [activeTab, setActiveTab] = useState<'tts' | 'stt'>('tts');
  const { user, incrementUsage } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  const [text, setText] = useState('');
  const [voice, setVoice] = useState<VoiceOption>('Kore');
  const [quality, setQuality] = useState<AudioQuality>('ultra');
  const [pitch, setPitch] = useState(0);
  const [speed, setSpeed] = useState(1.0);
  const [highClarity, setHighClarity] = useState(true);
  const [isTtsLoading, setIsTtsLoading] = useState(false);
  const [ttsProgress, setTtsProgress] = useState(0);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [sttFile, setSttFile] = useState<File | null>(null);
  const [sttAudioUrl, setSttAudioUrl] = useState<string | null>(null);
  const [isSttPlaying, setIsSttPlaying] = useState(false);
  const [sttCurrentTime, setSttCurrentTime] = useState(0);
  const [sttDuration, setSttDuration] = useState<number>(0);
  const [isSttLoading, setIsSttLoading] = useState(false);
  const [sttError, setSttError] = useState<string | null>(null);
  const [transcriptionResult, setTranscriptionResult] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [showHireModal, setShowHireModal] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recordDuration, setRecordDuration] = useState(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const sttAudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (location.state && location.state.text) {
      setText(location.state.text);
      setActiveTab('tts');
    }
  }, [location.state]);

  useEffect(() => {
    return () => {
      if (audioUrl) URL.revokeObjectURL(audioUrl);
      if (sttAudioUrl) URL.revokeObjectURL(sttAudioUrl);
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [audioUrl, sttAudioUrl]);

  const handleTtsGenerate = async () => {
    if (!user) { navigate('/login'); return; }
    if (!text) return;
    setIsTtsLoading(true);
    setTtsProgress(0);
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    setAudioUrl(null);
    setAudioBlob(null);
    setIsPlaying(false);

    const progressInterval = setInterval(() => {
      setTtsProgress(prev => {
        const next = prev + (quality === 'ultra' ? 5 : 15);
        return next > 95 ? 95 : next;
      });
    }, 100);

    try {
      const b64 = await generateBurmeseSpeech(text, voice, pitch, speed, highClarity);
      if (b64) {
        const bytes = decodeAudio(b64);
        const sampleRate = quality === 'ultra' ? 48000 : 24000;
        const wavBlob = pcmToWav(bytes, sampleRate); 
        setTtsProgress(100);
        const url = URL.createObjectURL(wavBlob);
        setAudioUrl(url);
        setAudioBlob(wavBlob);
        incrementUsage();
      }
    } catch (error) {
      alert('အသံထုတ်လုပ်မှု အဆင်မပြေပါ။');
    } finally {
      clearInterval(progressInterval);
      setTimeout(() => setIsTtsLoading(false), 300);
    }
  };

  const resetVoiceDefaults = () => { setPitch(0); setSpeed(1.0); setHighClarity(true); };
  const togglePlay = () => { if (!audioRef.current) return; if (isPlaying) audioRef.current.pause(); else audioRef.current.play(); setIsPlaying(!isPlaying); };
  const formatDuration = (seconds: number) => { if (!seconds || isNaN(seconds)) return '0:00'; const mins = Math.floor(seconds / 60); const secs = Math.floor(seconds % 60); return `${mins}:${secs.toString().padStart(2, '0')}`; };
  const formatFileSize = (bytes: number) => { if (bytes === 0) return '0 Bytes'; const k = 1024; const sizes = ['Bytes', 'KB', 'MB', 'GB']; const i = Math.floor(Math.log(bytes) / Math.log(k)); return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]; };

  const handleFileChange = async (file: File | null) => {
    setSttError(null);
    if (!file) return;
    const isAudio = file.type.startsWith('audio/') || file.name.endsWith('.m4a') || file.name.endsWith('.mp3') || file.name.endsWith('.wav');
    if (!isAudio) { setSttError('အသံဖိုင်များကိုသာ လက်ခံပါသည်။'); return; }
    if (file.size > VOICE_PAGE_MAX_BYTES) { setSttError(`အမြင့်ဆုံး ${VOICE_PAGE_MAX_MB}MB ထက်မကျော်ရပါ။`); return; }
    setSttFile(file);
    const url = URL.createObjectURL(file);
    setSttAudioUrl(url);
  };

  const fileToBase64 = (file: File | Blob): Promise<string> => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve((reader.result as string).split(',')[1]);
    });
  };

  const handleSttGenerate = async () => {
    if (!user) { navigate('/login'); return; }
    if (!sttFile) return;
    setIsSttLoading(true);
    setTranscriptionResult('');
    try {
      const b64 = await fileToBase64(sttFile);
      const result = await transcribeAudio(b64, sttFile.type || 'audio/webm');
      setTranscriptionResult(result || '');
      incrementUsage();
    } catch (error) {
      setSttError('စာသားပြောင်းလဲမှု အဆင်မပြေပါ။');
    } finally {
      setIsSttLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold myanmar-text text-gray-900">AI အသံနှင့် စာသား ဝန်ဆောင်မှု</h1>
        <p className="text-gray-500 mt-2 myanmar-text">Professional TTS & STT Tool</p>
      </div>

      <div className="flex justify-center mb-8">
        <div className="inline-flex p-1 bg-gray-100 rounded-2xl shadow-inner">
          <button onClick={() => setActiveTab('tts')} className={`px-8 py-2.5 rounded-xl text-sm font-bold transition-all myanmar-text ${activeTab === 'tts' ? 'bg-white shadow-md text-blue-600' : 'text-gray-500'}`}>စာသားမှ အသံ (TTS)</button>
          <button onClick={() => setActiveTab('stt')} className={`px-8 py-2.5 rounded-xl text-sm font-bold transition-all myanmar-text ${activeTab === 'stt' ? 'bg-white shadow-md text-blue-600' : 'text-gray-500'}`}>အသံမှ စာသား (STT)</button>
        </div>
      </div>

      <div className="bg-white border border-gray-100 rounded-[2.5rem] shadow-2xl p-8 lg:p-10 space-y-10 min-h-[550px]">
        {activeTab === 'tts' ? (
          <div className="space-y-8">
            <textarea className="w-full h-56 p-6 bg-white border border-gray-200 rounded-3xl focus:ring-4 focus:ring-blue-100 outline-none text-lg myanmar-text shadow-inner" placeholder="မြန်မာလို စာသားတွေ ရိုက်ထည့်ပါ..." value={text} onChange={(e) => setText(e.target.value)} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-3">
                  {(['Kore', 'Puck', 'Charon', 'Fenrir', 'Zephyr'] as VoiceOption[]).map((v) => (
                    <button key={v} onClick={() => setVoice(v)} className={`p-4 rounded-2xl border-2 transition-all text-left ${voice === v ? 'border-blue-600 bg-blue-50 text-blue-600' : 'border-gray-100 bg-gray-50'}`}>
                      <div className="font-bold text-sm">{v}</div>
                      <div className="text-[10px] opacity-60">{['Kore', 'Charon', 'Fenrir'].includes(v) ? 'Male' : 'Female'}</div>
                    </button>
                  ))}
                </div>
                <div className="bg-gray-50 p-6 rounded-3xl space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold myanmar-text">High Clarity (Professional Mode)</span>
                    <button onClick={() => setHighClarity(!highClarity)} className={`w-12 h-6 rounded-full relative transition-all ${highClarity ? 'bg-blue-600' : 'bg-gray-200'}`}><div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${highClarity ? 'left-7' : 'left-1'}`} /></button>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-[10px] font-black text-gray-400"><span>SPEED: {speed.toFixed(2)}x</span></div>
                    <input type="range" min="0.25" max="2.0" step="0.05" value={speed} onChange={(e) => setSpeed(parseFloat(e.target.value))} className="w-full h-1.5 accent-blue-600 cursor-pointer" />
                  </div>
                </div>
              </div>
              <div className="flex flex-col justify-end">
                <button onClick={handleTtsGenerate} disabled={isTtsLoading || !text} className="w-full bg-blue-600 text-white py-5 rounded-3xl font-bold shadow-xl flex items-center justify-center space-x-3">{isTtsLoading ? <span className="myanmar-text">Generating... ({ttsProgress}%)</span> : <span className="myanmar-text">အသံထုတ်လုပ်မည်</span>}</button>
                {audioUrl && (
                  <div className="mt-6 bg-gray-50 p-6 rounded-[2rem] border border-gray-100 flex items-center gap-4">
                    <button onClick={togglePlay} className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-lg">{isPlaying ? 'II' : '▶'}</button>
                    <div className="flex-grow">
                      <div className="text-[10px] font-black text-gray-400">OUTPUT READY</div>
                      <audio ref={audioRef} src={audioUrl} onTimeUpdate={() => setCurrentTime(audioRef.current?.currentTime || 0)} onLoadedMetadata={() => setDuration(audioRef.current?.duration || 0)} onEnded={() => setIsPlaying(false)} className="hidden" />
                    </div>
                    <button onClick={() => { const a = document.createElement('a'); a.href = audioUrl; a.download = 'zatlan-voice.wav'; a.click(); }} className="text-sm font-bold text-blue-600">📥 Download</button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            <div onClick={() => fileInputRef.current?.click()} className="w-full h-56 border-2 border-dashed border-gray-200 rounded-[2.5rem] flex flex-col items-center justify-center cursor-pointer hover:border-blue-300 hover:bg-gray-50 transition-all">
              <input type="file" ref={fileInputRef} className="hidden" onChange={(e) => handleFileChange(e.target.files?.[0] || null)} />
              {sttFile ? <div className="text-center font-bold myanmar-text">{sttFile.name}</div> : <div className="text-center"><p className="text-gray-800 font-bold myanmar-text">အသံဖိုင်တင်ပါ</p><p className="text-gray-400 text-xs">MP3, WAV, M4A</p></div>}
            </div>
            <button onClick={handleSttGenerate} disabled={isSttLoading || !sttFile} className="w-full bg-black text-white py-4.5 rounded-2xl font-bold">{isSttLoading ? 'Transcribing...' : 'စာသားသို့ ပြောင်းမည်'}</button>
            {transcriptionResult && <div className="p-8 bg-gray-50 rounded-3xl myanmar-text text-lg leading-relaxed whitespace-pre-wrap">{transcriptionResult}</div>}
          </div>
        )}
      </div>
    </div>
  );
}
