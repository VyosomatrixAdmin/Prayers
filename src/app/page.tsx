'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { ChevronDown, Play } from 'lucide-react';
import { prayers } from '@/data/prayers';

const ALWAYS_EXPANDED = ['sign-of-cross', 'lords-prayer', 'hail-mary', 'glory-be', 'creed', 'perfect-contrition'];

// Map days to mystery types
const dayToMystery = {
  0: { type: 'glorious', titleTe: 'మహిమ దేవరహస్యములు', titleEn: 'Glorious Mysteries' }, // Sunday
  1: { type: 'joyful', titleTe: 'సంతోష దేవరహస్యములు', titleEn: 'Joyful Mysteries' }, // Monday
  2: { type: 'sorrowful', titleTe: 'దుఃఖ దేవరహస్యములు', titleEn: 'Sorrowful Mysteries' }, // Tuesday
  3: { type: 'luminous', titleTe: 'వెలుగు దేవరహస్యములు', titleEn: 'Luminous Mysteries' }, // Wednesday
  4: { type: 'sorrowful', titleTe: 'దుఃఖ దేవరహస్యములు', titleEn: 'Sorrowful Mysteries' }, // Thursday (using sorrowful)
  5: { type: 'sorrowful', titleTe: 'దుఃఖ దేవరహస్యములు', titleEn: 'Sorrowful Mysteries' }, // Friday
  6: { type: 'glorious', titleTe: 'మహిమ దేవరహస్యములు', titleEn: 'Glorious Mysteries' }, // Saturday
};

const dayNames = {
  0: { te: 'ఆదివారం', en: 'Sunday' },
  1: { te: 'సోమవారం', en: 'Monday' },
  2: { te: 'మంగళవారం', en: 'Tuesday' },
  3: { te: 'బుధవారం', en: 'Wednesday' },
  4: { te: 'గురువారం', en: 'Thursday' },
  5: { te: 'శుక్రవారం', en: 'Friday' },
  6: { te: 'శనివారం', en: 'Saturday' },
};

export default function Home() {
  const [language, setLanguage] = useState('telugu');

  const alwaysExpandedPrayers = prayers.filter(p => ALWAYS_EXPANDED.includes(p.slug));
  const collapsiblePrayers = prayers.filter(p => !ALWAYS_EXPANDED.includes(p.slug));

  const todayMystery = useMemo(() => {
    const today = new Date();
    const dayOfWeek = today.getDay();
    return dayToMystery[dayOfWeek as keyof typeof dayToMystery];
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50">
      <header className="bg-gradient-to-r from-amber-100 to-orange-100 border-b border-amber-200 py-8">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 flex-1">
              <div className="w-16 h-16 flex-shrink-0">
                <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                  <circle cx="100" cy="100" r="95" fill="#FEF3C7" stroke="#B45309" strokeWidth="2"/>
                  <circle cx="100" cy="100" r="85" fill="none" stroke="#D97706" strokeWidth="1" opacity="0.5"/>
                  <circle cx="100" cy="60" r="8" fill="#B45309"/>
                  <circle cx="100" cy="60" r="5" fill="#FCD34D"/>
                  <circle cx="70" cy="100" r="8" fill="#B45309"/>
                  <circle cx="70" cy="100" r="5" fill="#FCD34D"/>
                  <circle cx="130" cy="100" r="8" fill="#B45309"/>
                  <circle cx="130" cy="100" r="5" fill="#FCD34D"/>
                  <circle cx="100" cy="140" r="8" fill="#B45309"/>
                  <circle cx="100" cy="140" r="5" fill="#FCD34D"/>
                  <line x1="100" y1="68" x2="100" y2="132" stroke="#B45309" strokeWidth="2"/>
                  <line x1="78" y1="100" x2="122" y2="100" stroke="#B45309" strokeWidth="2"/>
                </svg>
              </div>
              <div>
                <h1 className="text-5xl font-light text-amber-900">అనుదిన జపములు</h1>
                <p className="text-lg text-amber-700">Daily Prayers</p>
              </div>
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

      {/* Today's Japamala Banner */}
      <div className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 py-8 shadow-lg">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex items-center justify-between gap-6">
            <div className="flex-1">
              <p className="text-white text-sm font-semibold mb-2">
                {language === 'telugu' ? 'ఈ రోజు' : 'Today'} - {language === 'telugu' ? dayNames[new Date().getDay() as keyof typeof dayNames].te : dayNames[new Date().getDay() as keyof typeof dayNames].en}
              </p>
              <h2 className="text-white text-2xl font-bold">
                {language === 'telugu' ? todayMystery.titleTe : todayMystery.titleEn}
              </h2>
            </div>
            <Link
              href={`/prayers/japamala?day=${new Date().getDay()}`}
              className="flex items-center gap-2 px-6 py-3 bg-white text-purple-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors whitespace-nowrap"
            >
              <Play size={20} fill="currentColor" />
              Listen
            </Link>
          </div>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-6 py-12">
        {/* Featured Prayer Images */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Our Lady of Good Health */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden border-2 border-amber-200 hover:shadow-xl transition-shadow">
            <div className="bg-gradient-to-b from-purple-400 to-pink-400 aspect-video flex items-center justify-center">
              <div className="text-center text-white">
                <div className="text-6xl mb-2">🙏</div>
                <p className="text-lg font-semibold">Our Lady of Good Health</p>
                <p className="text-sm opacity-90">Velankkanni Matha</p>
              </div>
            </div>
            <div className="p-4 text-center">
              <p className="text-amber-900 font-semibold">
                {language === 'telugu' ? 'నిరామయ మాతా' : 'Mother of Health'}
              </p>
              <p className="text-amber-700 text-sm mt-2">
                {language === 'telugu' 
                  ? 'నిరోగీ జీవనానికై ఆరాధన చేయండి' 
                  : 'Pray for good health and wellness'}
              </p>
            </div>
          </div>

          {/* Holy Family */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden border-2 border-amber-200 hover:shadow-xl transition-shadow">
            <div className="bg-gradient-to-b from-blue-300 to-amber-200 aspect-video flex items-center justify-center">
              <div className="text-center text-amber-900">
                <div className="text-6xl mb-2">👨‍👩‍👧</div>
                <p className="text-lg font-semibold">Holy Family</p>
                <p className="text-sm opacity-90">Mary, Joseph & Jesus</p>
              </div>
            </div>
            <div className="p-4 text-center">
              <p className="text-amber-900 font-semibold">
                {language === 'telugu' ? 'పవిత్ర కుటుంబం' : 'Sacred Family'}
              </p>
              <p className="text-amber-700 text-sm mt-2">
                {language === 'telugu' 
                  ? 'కుటుంబ సమృద్ధికై ప్రార్థనలు' 
                  : 'Prayers for family harmony'}
              </p>
            </div>
          </div>
        </div>

        <h2 className="text-3xl font-light text-amber-900 mb-8 text-center">
          {language === 'telugu' ? 'జపములు' : 'Prayers'}
        </h2>

        {/* Always Expanded Prayers */}
        <div className="bg-white border border-amber-200 rounded-lg overflow-hidden mb-12">
          {alwaysExpandedPrayers.map((prayer, index) => (
            <div key={prayer.slug}>
              {index > 0 && <div className="border-t border-amber-100" />}
              <div className="p-6">
                <div className="mb-4">
                  <h3 className="text-xl font-semibold text-amber-900">
                    {language === 'telugu' ? prayer.titleTe : prayer.titleEn}
                  </h3>
                  <p className="text-sm text-amber-600">
                    {language === 'telugu' ? prayer.subtitleTe : prayer.subtitleEn}
                  </p>
                </div>
                <p className="text-base leading-relaxed text-amber-900 whitespace-pre-wrap">
                  {language === 'telugu' ? prayer.contentTe : prayer.contentEn}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Other Prayers Section */}
        {collapsiblePrayers.length > 0 && (
          <div className="mb-16 mt-12">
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
                    className="block p-4 hover:bg-amber-50 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-xl font-semibold text-amber-900">
                          {language === 'telugu' ? prayer.titleTe : prayer.titleEn}
                        </h3>
                        <p className="text-sm text-amber-600">
                          {language === 'telugu' ? prayer.subtitleTe : prayer.subtitleEn}
                        </p>
                      </div>
                      <ChevronDown className="w-5 h-5 text-amber-700 flex-shrink-0 ml-2" />
                    </div>
                  </Link>
                </div>
              ))}
              {/* Prayer to Mother of Grace */}
              <div className="bg-white border border-amber-200 hover:border-amber-400 rounded-lg transition-all">
                <Link
                  href={`/prayers/mother-of-grace`}
                  className="block p-4 hover:bg-amber-50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xl font-semibold text-amber-900">
                        {language === 'telugu' ? 'కృపారసముగలమాతా' : 'Prayer to the Mother of Grace'}
                      </h3>
                      <p className="text-sm text-amber-600">
                        {language === 'telugu' ? 'కృపారసముగల మాతయై యుండెడు రాజీ!' : 'O Queen of Mercy'}
                      </p>
                    </div>
                    <ChevronDown className="w-5 h-5 text-amber-700 flex-shrink-0 ml-2" />
                  </div>
                </Link>
              </div>
            </div>
          </div>
        )}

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
