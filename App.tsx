
import React from 'react';
import { MemoryRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import VoiceGenerator from './pages/VoiceGenerator';
import MovieRecap from './pages/MovieRecap';
import VideoTranscriber from './pages/VideoTranscriber';
import ScriptWriter from './pages/ScriptWriter';
import DialogueNaturalizer from './pages/DialogueNaturalizer';
import YoutubeTrailerGen from './pages/YoutubeTrailerGen';
import Dashboard from './pages/Dashboard';
import Pricing from './pages/Pricing';
import Explore from './pages/Explore';
import Admin from './pages/Admin';
import Login from './pages/Login';
import Signup from './pages/Signup';
import { AuthProvider } from './contexts/AuthContext';

const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen flex flex-col bg-white selection:bg-blue-100 selection:text-blue-900">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/explore" element={<Explore />} />
              <Route path="/voice-generator" element={<VoiceGenerator />} />
              <Route path="/movie-recap" element={<MovieRecap />} />
              <Route path="/youtube-trailer" element={<YoutubeTrailerGen />} />
              <Route path="/video-transcriber" element={<VideoTranscriber />} />
              <Route path="/script-writer" element={<ScriptWriter />} />
              <Route path="/dialogue-rewrite" element={<DialogueNaturalizer />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/tools" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
            </Routes>
          </main>
          
          <footer className="bg-gray-50 border-t border-gray-100 py-12">
            <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-xl">Z</span>
                  </div>
                  <span className="text-xl font-bold tracking-tight">ZatLan AI</span>
                </div>
                <p className="text-sm text-gray-500 myanmar-text font-medium">
                  မြန်မာ Creator များအတွက် AI နည်းပညာများ။
                </p>
              </div>
              <div>
                <h4 className="font-black mb-4 text-[10px] uppercase tracking-widest text-gray-400">Features</h4>
                <ul className="space-y-2 text-sm text-gray-600 myanmar-text font-bold">
                  <li><Link to="/voice-generator" className="hover:text-blue-600 transition-colors">AI Voice Generator</Link></li>
                  <li><Link to="/movie-recap" className="hover:text-blue-600 transition-colors">Movie Recap Script</Link></li>
                  <li><Link to="/video-transcriber" className="hover:text-blue-600 transition-colors">Video Transcriber</Link></li>
                  <li><Link to="/dialogue-rewrite" className="hover:text-blue-600 transition-colors">Dialogue Naturalizer</Link></li>
                  <li><Link to="/explore" className="hover:text-blue-600 transition-colors">Community Explore</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-black mb-4 text-[10px] uppercase tracking-widest text-gray-400">Company</h4>
                <ul className="space-y-2 text-sm text-gray-600 myanmar-text font-bold">
                  <li>About Us</li>
                  <li><Link to="/pricing" className="hover:text-blue-600 transition-colors">Pricing</Link></li>
                  <li>Contact</li>
                  <li>Privacy Policy</li>
                </ul>
              </div>
              <div>
                <h4 className="font-black mb-4 text-[10px] uppercase tracking-widest text-gray-400">Support</h4>
                <p className="text-sm text-gray-600 mb-4 myanmar-text font-medium">
                  မေးမြန်းလိုသည်များရှိပါက support@zatlan.ai သို့ ဆက်သွယ်နိုင်ပါသည်။
                </p>
                <div className="flex space-x-4">
                  <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
                  <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
                </div>
              </div>
            </div>
            <div className="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-gray-100 text-center text-[10px] font-black uppercase tracking-widest text-gray-400">
              © 2024 ZatLan AI. All rights reserved.
            </div>
          </footer>
        </div>
      </Router>
    </AuthProvider>
  );
};

export default App;
