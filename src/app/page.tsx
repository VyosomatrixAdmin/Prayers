'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import { prayers } from '@/data/prayers';

const ALWAYS_EXPANDED = ['sign-of-cross', 'lords-prayer', 'hail-mary', 'glory-be', 'creed', 'perfect-contrition'];

export default function Home() {
  const [language, setLanguage] = useState('telugu');

  const alwaysExpandedPrayers = prayers.filter(p => ALWAYS_EXPANDED.includes(p.slug));
  const collapsiblePrayers = prayers.filter(p => !ALWAYS_EXPANDED.includes(p.slug));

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
                  href={`/prayers/prayer-mother-of-god`}
                  className="block p-4 hover:bg-amber-50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xl font-semibold text-amber-900">
                        {language === 'telugu' ? 'కృపారసముగలమాతా' : 'Prayer to the Mother of Grace'}
                      </h3>
                      <p className="text-sm text-amber-600">
                        {language === 'telugu' ? 'దేవమాత శరణుగోరు జపము' : 'Prayer to the Mother of God'}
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
