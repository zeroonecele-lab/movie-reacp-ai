
import React from 'react';
import { Tool } from './types';

export const TOOLS: Tool[] = [
  {
    id: 'voice-gen',
    title: 'AI Voice Storytelling',
    titleMy: 'AI အသံဖြင့် ပုံပြောခြင်း',
    description: 'Convert text to natural Burmese male/female voices.',
    descriptionMy: 'စာသားများကို သဘာဝကျသော မြန်မာအသံများအဖြစ် ပြောင်းလဲပါ။',
    icon: '🎙️',
    path: '/voice-generator',
    category: 'voice'
  },
  {
    id: 'video-transcriber',
    title: 'Video to Text',
    titleMy: 'ဗီဒီယိုမှ စာသားသို့ ပြောင်းလဲခြင်း',
    description: 'Transcribe your videos into Burmese text automatically.',
    descriptionMy: 'ဗီဒီယိုများမှ စကားပြောများကို မြန်မာစာသားအဖြစ် အလိုအလျောက် ပြောင်းလဲပါ။',
    icon: '📹',
    path: '/video-transcriber',
    category: 'movie'
  },
  {
    id: 'movie-recap',
    title: 'Movie Recap Generator',
    titleMy: 'ရုပ်ရှင်အကျဉ်းချုပ် ဖန်တီးစနစ်',
    description: 'Generate high-quality recaps for YouTube/TikTok.',
    descriptionMy: 'YouTube နှင့် TikTok အတွက် အရည်အသွေးမြင့် ရုပ်ရှင်အကျဉ်းချုပ်များ ဖန်တီးပါ။',
    icon: '🎬',
    path: '/movie-recap',
    category: 'movie'
  },
  {
    id: 'youtube-trailer',
    title: 'YouTube Trailer Script',
    titleMy: 'YouTube Trailer ဖန်တီးစနစ်',
    description: 'Create high-energy YouTube trailer scripts with visual cues.',
    descriptionMy: 'စိတ်လှုပ်ရှားဖွယ် YouTube Trailer ဇာတ်ညွှန်းများ ဖန်တီးပါ။',
    icon: '🧨',
    path: '/youtube-trailer',
    category: 'movie'
  },
  {
    id: 'script-writer',
    title: 'AI Script Writing',
    titleMy: 'AI ဇာတ်ညွှန်း ရေးသားခြင်း',
    description: 'Write professional scripts for stories or short films.',
    descriptionMy: 'ပုံပြင်များ သို့မဟုတ် ဇာတ်လမ်းတိုများအတွက် ဇာတ်ညွှန်းများ ရေးသားပါ။',
    icon: '✍️',
    path: '/script-writer',
    category: 'script'
  },
  {
    id: 'dialogue-rewrite',
    title: 'Dialogue Naturalizer',
    titleMy: 'စကားပြော သဘာဝကျအောင် ပြောင်းလဲခြင်း',
    description: 'Rewrite formal text into natural Burmese dialogue.',
    descriptionMy: 'စာအရေးအသားများကို သဘာဝကျသော မြန်မာစကားပြောအဖြစ် ပြောင်းလဲပါ။',
    icon: '🗣️',
    path: '/dialogue-rewrite',
    category: 'movie'
  }
];

export const NAV_LINKS = [
  { label: 'Home', labelMy: 'ပင်မစာမျက်နှာ', path: '/' },
  { label: 'Explore', labelMy: 'အများသူငါကြည့်ရန်', path: '/explore' },
  { label: 'Tools', labelMy: 'AI ကိရိယာများ', path: '/tools' },
  { label: 'Pricing', labelMy: 'ဈေးနှုန်းများ', path: '/pricing' }
];
