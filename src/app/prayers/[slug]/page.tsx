'use client';

import { useState, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ChevronLeft, ChevronRight, Volume2, Square } from 'lucide-react';
import { prayers } from '@/data/prayers';

export default function PrayerPage() {
  const router = useRouter();
  const params = useParams();
  const slug = params.slug as string;
  
  const [language, setLanguage] = useState('telugu');
  const [isPlaying, setIsPlaying] = useState(false);
  const timeoutIdsRef = useRef<NodeJS.Timeout[]>([]);
  
  const currentPrayer = prayers.find(p => p.slug === slug);
  
  if (!currentPrayer) {
    return <div className="text-center pt-20">Prayer not found</div>;
  }
  
  const currentIndex = prayers.findIndex(p => p.slug === slug);
  const prevPrayer = currentIndex > 0 ? prayers[currentIndex - 1] : null;
  const nextPrayer = currentIndex < prayers.length - 1 ? prayers[currentIndex + 1] : null;

  const handleVoiceClick = () => {
    if (isPlaying) {
      window.speechSynthesis.cancel();
      // Clear all pending timeouts
      timeoutIdsRef.current.forEach(id => clearTimeout(id));
      timeoutIdsRef.current = [];
      setIsPlaying(false);
    } else {
      // Stop any currently playing audio
      window.speechSynthesis.cancel();
      timeoutIdsRef.current.forEach(id => clearTimeout(id));
      timeoutIdsRef.current = [];
      
      const text = language === 'telugu' ? currentPrayer.contentTe : currentPrayer.contentEn;
      
      // Split text by sentences and add pauses
      const sentences = text.match(/[^।.\n]+[।.\n]+/g) || [text];
      
      sentences.forEach((sentence, index) => {
        const utterance = new SpeechSynthesisUtterance(sentence.trim());
        
        if (language === 'telugu') {
          utterance.lang = 'te-IN';
        } else {
          utterance.lang = 'en-US';
        }
        
        utterance.rate = 0.7;
        utterance.pitch = 0.9;
        utterance.volume = 1;
        
        utterance.onend = () => {
          if (index === sentences.length - 1) {
            setIsPlaying(false);
          }
        };
        
        const timeoutId = setTimeout(() => {
          window.speechSynthesis.speak(utterance);
        }, index * 2500);
        
        timeoutIdsRef.current.push(timeoutId);
      });
      
      setIsPlaying(true);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50">
      <header className="bg-gradient-to-r from-amber-100 to-orange-100 border-b border-amber-200 py-8">
        <div className="max-w-3xl mx-auto px-6">
          <div className="flex items-center justify-between gap-2">
            <button
              onClick={() => router.push('/')}
              className="px-4 py-2 bg-amber-700 hover:bg-amber-800 text-white rounded-lg font-semibold transition-colors whitespace-nowrap"
            >
              ← {language === 'telugu' ? 'జపములు' : 'Prayers'}
            </button>
            <div className="flex-1 text-center">
              <h1 className="text-4xl md:text-5xl font-light text-amber-900">అనుదిన జపములు</h1>
              <p className="text-lg text-amber-700">Daily Prayers</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleVoiceClick}
                className={`p-2 rounded-lg transition-colors ${
                  isPlaying
                    ? 'bg-red-500 text-white hover:bg-red-600'
                    : 'bg-amber-700 hover:bg-amber-800 text-white'
                }`}
                title={isPlaying ? 'Stop' : 'Play'}
              >
                {isPlaying ? (
                  <Square className="w-5 h-5" />
                ) : (
                  <Volume2 className="w-5 h-5" />
                )}
              </button>
              <button
                onClick={() => setLanguage(language === 'telugu' ? 'english' : 'telugu')}
                className="px-4 py-2 bg-amber-700 hover:bg-amber-800 text-white rounded-lg font-semibold transition-colors whitespace-nowrap"
              >
                {language === 'telugu' ? 'English' : 'Telugu'}
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-12">
        <div className="mb-12 pb-12">
          <h2 className="text-4xl font-light text-amber-900 mb-2">
            {language === 'telugu' ? currentPrayer.titleTe : currentPrayer.titleEn}
          </h2>
          <p className="text-sm text-amber-600 mb-8">
            {language === 'telugu' ? currentPrayer.subtitleTe : currentPrayer.subtitleEn}
          </p>
          <p className="text-lg leading-relaxed text-amber-900 whitespace-pre-wrap">
            {language === 'telugu' ? currentPrayer.contentTe : currentPrayer.contentEn}
          </p>
        </div>

        <div className="flex justify-between items-center mt-16 pt-12 border-t border-amber-100">
          {prevPrayer ? (
            <button
              onClick={() => router.push(`/prayers/${prevPrayer.slug}`)}
              className="flex items-center gap-2 px-4 py-2 bg-amber-700 hover:bg-amber-800 text-white rounded-lg font-semibold transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
              {language === 'telugu' ? 'ఇంతకు ముందు' : 'Previous'}
            </button>
          ) : (
            <div />
          )}

          <span className="text-amber-700 font-semibold">
            {currentIndex + 1} / {prayers.length}
          </span>

          {nextPrayer ? (
            <button
              onClick={() => router.push(`/prayers/${nextPrayer.slug}`)}
              className="flex items-center gap-2 px-4 py-2 bg-amber-700 hover:bg-amber-800 text-white rounded-lg font-semibold transition-colors"
            >
              {language === 'telugu' ? 'తరువాత' : 'Next'}
              <ChevronRight className="w-5 h-5" />
            </button>
          ) : (
            <div />
          )}
        </div>
      </main>

      <footer className="bg-gradient-to-r from-amber-100 to-orange-100 border-t border-amber-200 text-amber-800 py-8 mt-16 text-center">
        <p className="text-sm">
          {language === 'telugu'
            ? 'ప్రతిరోజు జపములు చేయండి మరియు సుఖీ జీవనం గడపండి'
            : 'Pray daily and live a happy life'}
        </p>
      </footer>
    </div>
  );
}
