'use client';

import { useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { prayers } from '@/data/prayers';

const EXPANDED_PRAYERS = ['sign-of-cross', 'lords-prayer', 'hail-mary', 'glory-be', 'creed'];
const PINNED_COUNT = 5;
const ITEMS_PER_PAGE = 6;

export default function Home() {
  const [language, setLanguage] = useState('telugu');
  const [expandedSlugs, setExpandedSlugs] = useState<Set<string>>(new Set(EXPANDED_PRAYERS));
  const [currentPage, setCurrentPage] = useState(1);

  const togglePrayer = (slug: string) => {
    const newExpanded = new Set(expandedSlugs);
    if (newExpanded.has(slug)) {
      newExpanded.delete(slug);
    } else {
      newExpanded.add(slug);
    }
    setExpandedSlugs(newExpanded);
  };

  // Get pinned and paginated prayers
  const pinnedPrayers = prayers.slice(0, PINNED_COUNT);
  const paginatedPrayers = prayers.slice(PINNED_COUNT);
  const totalPages = Math.ceil(paginatedPrayers.length / ITEMS_PER_PAGE);
  const startIdx = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIdx = startIdx + ITEMS_PER_PAGE;
  const currentPagePrayers = paginatedPrayers.slice(startIdx, endIdx);

  const handlePrevPage = () => {
    setCurrentPage(Math.max(1, currentPage - 1));
  };

  const handleNextPage = () => {
    setCurrentPage(Math.min(totalPages, currentPage + 1));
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

        {/* Pinned Prayers - Always Expanded */}
        <div className="space-y-3 mb-12">
          {pinnedPrayers.map((prayer) => {
            const isExpanded = expandedSlugs.has(prayer.slug);
            return (
              <div
                key={prayer.slug}
                className="bg-white border border-amber-200 hover:border-amber-400 rounded-lg transition-all overflow-hidden"
              >
                <button
                  onClick={() => togglePrayer(prayer.slug)}
                  className="w-full text-left p-4 hover:bg-amber-50 transition-colors flex items-center justify-between"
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
                    className={`w-5 h-5 text-amber-600 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                  />
                </button>
                {isExpanded && (
                  <div className="px-4 pb-4 border-t border-amber-100 bg-gradient-to-b from-transparent to-amber-50">
                    <p className="text-lg leading-relaxed text-amber-900 whitespace-pre-wrap mt-4">
                      {language === 'telugu' ? prayer.contentTe : prayer.contentEn}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Paginated Prayers Section */}
        <div className="mb-12">
          <h3 className="text-2xl font-light text-amber-900 mb-6 text-center border-t border-amber-200 pt-8">
            {language === 'telugu' ? 'ఇతర జపములు' : 'Other Prayers'}
          </h3>
          <div className="space-y-3 mb-6">
            {currentPagePrayers.map((prayer) => {
              const isExpanded = expandedSlugs.has(prayer.slug);
              return (
                <div
                  key={prayer.slug}
                  className="bg-white border border-amber-200 hover:border-amber-400 rounded-lg transition-all overflow-hidden"
                >
                  <button
                    onClick={() => togglePrayer(prayer.slug)}
                    className="w-full text-left p-4 hover:bg-amber-50 transition-colors flex items-center justify-between"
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
                      className={`w-5 h-5 text-amber-600 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {isExpanded && (
                    <div className="px-4 pb-4 border-t border-amber-100 bg-gradient-to-b from-transparent to-amber-50">
                      <p className="text-lg leading-relaxed text-amber-900 whitespace-pre-wrap mt-4">
                        {language === 'telugu' ? prayer.contentTe : prayer.contentEn}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Pagination Controls */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-amber-100">
            <button
              onClick={handlePrevPage}
              disabled={currentPage === 1}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-colors ${
                currentPage === 1
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-amber-700 hover:bg-amber-800 text-white'
              }`}
            >
              <ChevronLeft className="w-5 h-5" />
              {language === 'telugu' ? 'ఇంతకు ముందు' : 'Previous'}
            </button>

            <div className="text-center">
              <p className="text-amber-700 font-semibold">
                {language === 'telugu' 
                  ? `పేజీ ${currentPage} of ${totalPages}`
                  : `Page ${currentPage} of ${totalPages}`}
              </p>
            </div>

            <button
              onClick={handleNextPage}
              disabled={currentPage === totalPages}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-colors ${
                currentPage === totalPages
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-amber-700 hover:bg-amber-800 text-white'
              }`}
            >
              {language === 'telugu' ? 'తరువాత' : 'Next'}
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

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
