'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import { ChevronDown, Volume2, Square } from 'lucide-react';
import { prayers } from '@/data/prayers';

const ALWAYS_EXPANDED = ['sign-of-cross', 'lords-prayer', 'hail-mary', 'glory-be', 'creed', 'perfect-contrition'];

export default function Home() {
  const [language, setLanguage] = useState('telugu');
  const [playingSlug, setPlayingSlug] = useState<string | null>(null);
  const timeoutIdsRef = useRef<NodeJS.Timeout[]>([]);

  const alwaysExpandedPrayers = prayers.filter(p => ALWAYS_EXPANDED.includes(p.slug));
  const collapsiblePrayers = prayers.filter(p => !ALWAYS_EXPANDED.includes(p.slug));

  const handleVoiceClick = (slug: string, text: string) => {
    if (playingSlug === slug) {
      // Stop playing
      window.speechSynthesis.cancel();
      // Clear all pending timeouts
      timeoutIdsRef.current.forEach(id => clearTimeout(id));
      timeoutIdsRef.current = [];
      setPlayingSlug(null);
    } else {
      // Stop any currently playing audio
      window.speechSynthesis.cancel();
      timeoutIdsRef.current.forEach(id => clearTimeout(id));
      timeoutIdsRef.current = [];
      
      // Start playing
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
            setPlayingSlug(null);
          }
        };
        
        const timeoutId = setTimeout(() => {
          if (playingSlug === slug) {
            window.speechSynthesis.speak(utterance);
          }
        }, index * 2500);
        
        timeoutIdsRef.current.push(timeoutId);
      });
      
      setPlayingSlug(slug);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50">
      <header className="bg-gradient-to-r from-amber-100 to-orange-100 border-b border-amber-200 py-8">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <h1 className="text-5xl font-light text-amber-900">అనుదిన జపములు</h1>
              <p className="text-lg text-amber-700">Daily Prayers</p>
            </div>
            <button
              onClick={() => setLanguage(language === 'telugu' ? 'english' : 'telugu')}
              className="px-6 py-2 bg-amber-700 hover:bg-amber-800 text-white rounded-lg font-semibold transition-colors"
            >
              {language === 'telugu' ? 'English' : 'Telugu'}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-light text-amber-900 mb-8 text-center">
          {language === 'telugu' ? 'జపములు' : 'Prayers'}
        </h2>

        {/* Always Expanded Prayers */}
        <div className="space-y-3 mb-12">
          {alwaysExpandedPrayers.map((prayer) => (
            <div
              key={prayer.slug}
              className="bg-white border border-amber-200 hover:border-amber-400 rounded-lg transition-all overflow-hidden"
            >
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-amber-900">
                      {language === 'telugu' ? prayer.titleTe : prayer.titleEn}
                    </h3>
                    <p className="text-sm text-amber-600">
                      {language === 'telugu' ? prayer.subtitleTe : prayer.subtitleEn}
                    </p>
                  </div>
                  <button
                    onClick={() => handleVoiceClick(prayer.slug, language === 'telugu' ? prayer.contentTe : prayer.contentEn)}
                    className={`ml-2 p-2 rounded-lg transition-colors ${
                      playingSlug === prayer.slug
                        ? 'bg-red-500 text-white hover:bg-red-600'
                        : 'bg-amber-100 text-amber-700 hover:bg-amber-200'
                    }`}
                    title={playingSlug === prayer.slug ? 'Stop' : 'Play'}
                  >
                    {playingSlug === prayer.slug ? (
                      <Square className="w-5 h-5" />
                    ) : (
                      <Volume2 className="w-5 h-5" />
                    )}
                  </button>
                </div>
                <Link
                  href={`/prayers/${prayer.slug}`}
                  className="block p-4 -mx-4 -mb-4 hover:bg-amber-50 transition-colors"
                >
                  <p className="text-lg leading-relaxed text-amber-900 whitespace-pre-wrap">
                    {language === 'telugu' ? prayer.contentTe : prayer.contentEn}
                  </p>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Collapsible Prayers */}
        {collapsiblePrayers.length > 0 && (
          <div className="mb-16">
            <h3 className="text-2xl font-light text-amber-900 mb-6 text-center border-t border-amber-200 pt-8">
              {language === 'telugu' ? 'ఇతర జపములు' : 'Other Prayers'}
            </h3>
            <div className="space-y-3">
              {collapsiblePrayers.map((prayer) => (
                <div
                  key={prayer.slug}
                  className="bg-white border border-amber-200 hover:border-amber-400 rounded-lg transition-all"
                >
                  <Link
                    href={`/prayers/${prayer.slug}`}
                    className="flex items-center justify-between p-4 hover:bg-amber-50 transition-colors"
                  >
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-amber-900">
                        {language === 'telugu' ? prayer.titleTe : prayer.titleEn}
                      </h3>
                      <p className="text-sm text-amber-600">
                        {language === 'telugu' ? prayer.subtitleTe : prayer.subtitleEn}
                      </p>
                    </div>
                    <ChevronDown 
                      className="w-5 h-5 text-amber-600 rotate-[-90deg]"
                    />
                  </Link>
                  <div className="px-4 pb-2 border-t border-amber-100 flex justify-end">
                    <button
                      onClick={() => handleVoiceClick(prayer.slug, language === 'telugu' ? prayer.contentTe : prayer.contentEn)}
                      className={`p-2 rounded-lg transition-colors ${
                        playingSlug === prayer.slug
                          ? 'bg-red-500 text-white hover:bg-red-600'
                          : 'bg-amber-100 text-amber-700 hover:bg-amber-200'
                      }`}
                      title={playingSlug === prayer.slug ? 'Stop' : 'Play'}
                    >
                      {playingSlug === prayer.slug ? (
                        <Square className="w-5 h-5" />
                      ) : (
                        <Volume2 className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <section className="mt-16 pt-12 border-t border-amber-100">
          <h2 className="text-3xl font-light text-amber-900 mb-6 text-center">
            {language === 'telugu' ? 'జపముల మహత్వము' : 'Importance of Prayers'}
          </h2>
          <div className="max-w-2xl mx-auto">
            {language === 'telugu' ? (
              <>
                <p className="text-lg leading-relaxed text-amber-900 mb-6">
                  జపములు మానవుని ఆత్మను పవిత్రం చేసుకొనుటకు ఉత్తమ మార్గం. ఇవి మన మనస్సును సత్యమార్గములో నిర్దేశిస్తాయి మరియు నన్నూ శక్తిశాలిని చేస్తాయి.
                </p>
                <p className="text-lg leading-relaxed text-amber-900">
                  ప్రతిరోజు జపములు చేయడం ద్వారా మన ఆత్మ ధర్మమరియు నైతికfrancesco తో సంపర్కస్థితిలో ఉంటుంది మరియు జీవితపు కష్టములను ఆనందంతో భరించుకొనే శక్తిని పొందుతాము.
                </p>
              </>
            ) : (
              <>
                <p className="text-lg leading-relaxed text-amber-900 mb-6">
                  Prayers are an excellent way to purify the human soul. They guide our minds on the path of truth and make us strong and virtuous.
                </p>
                <p className="text-lg leading-relaxed text-amber-900">
                  By praying daily, we keep our soul in connection with dharma and ethics, and gain the strength to face life&apos;s difficulties with joy and peace.
                </p>
              </>
            )}
          </div>
        </section>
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
