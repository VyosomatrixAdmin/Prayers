'use client';

import { useState, useRef, useEffect, Suspense, useCallback, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { ChevronLeft, Play, Square } from 'lucide-react';

function JapamalContent() {
  const searchParams = useSearchParams();
  const [language, setLanguage] = useState('telugu');
  const [currentPlayingAudio, setCurrentPlayingAudio] = useState<string | null>(null);
  const audioRefs = useRef<{ [key: string]: HTMLAudioElement }>({});

  // Map day of week to mystery type
  const dayToMysteryType = useMemo(() => ({
    0: 'glorious', // Sunday
    1: 'joyful',   // Monday
    2: 'sorrowful', // Tuesday
    3: 'glorious',  // Wednesday
    4: 'luminous',  // Thursday
    5: 'sorrowful', // Friday
    6: 'joyful',    // Saturday
  }), []);

  const audioFiles = {
    joyful: '/audio/rosary-monday.mp3',
    sorrowful: '/audio/rosary-friday.mp3',
    glorious: '/audio/rosary-wednesday.mp3',
    luminous: '/audio/rosary-thursday.mp3',
  };

  // Stop all audio and play the selected one
  const handleAudioPlay = useCallback((audioKey: string) => {
    // Stop all other audio files
    Object.keys(audioRefs.current).forEach((key) => {
      if (key !== audioKey && audioRefs.current[key]) {
        audioRefs.current[key].pause();
        audioRefs.current[key].currentTime = 0;
      }
    });

    // Play the selected audio
    if (audioRefs.current[audioKey]) {
      audioRefs.current[audioKey].play().catch(() => {
        console.error(`Failed to play audio: ${audioKey}`);
      });
      setCurrentPlayingAudio(audioKey);
    }
  }, []);

  // Stop the selected audio
  const handleAudioStop = (audioKey: string) => {
    if (audioRefs.current[audioKey]) {
      audioRefs.current[audioKey].pause();
      audioRefs.current[audioKey].currentTime = 0;
      setCurrentPlayingAudio(null);
    }
  };

  // Auto-play on load if day parameter is present
  useEffect(() => {
    const day = searchParams.get('day');
    if (day) {
      const dayNum = parseInt(day);
      const mysteryType = dayToMysteryType[dayNum as keyof typeof dayToMysteryType];
      
      // Scroll to the mystery section after a short delay to ensure DOM is ready
      setTimeout(() => {
        const element = document.getElementById(`mystery-${mysteryType}`);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        
        // Auto-play the audio
        setTimeout(() => {
          handleAudioPlay(mysteryType);
        }, 500);
      }, 100);
    }
  }, [searchParams, dayToMysteryType, handleAudioPlay]);

  // Handle audio end event
  const handleAudioEnded = (audioKey: string) => {
    if (currentPlayingAudio === audioKey) {
      setCurrentPlayingAudio(null);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50">
      <header className="bg-gradient-to-r from-amber-100 to-orange-100 border-b border-amber-200 py-8">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex items-center justify-between mb-6">
            <Link href="/" className="text-amber-700 hover:text-amber-900 font-semibold flex items-center gap-2">
              <ChevronLeft size={20} />
              Back
            </Link>
            <button
              onClick={() => setLanguage(language === 'telugu' ? 'english' : 'telugu')}
              className="px-6 py-2 bg-amber-700 hover:bg-amber-800 text-white rounded-lg font-semibold transition-colors"
            >
              {language === 'telugu' ? 'English' : 'Telugu'}
            </button>
          </div>
          <div>
            <h1 className="text-5xl font-light text-amber-900">జపమాల</h1>
            <p className="text-lg text-amber-700">Japamala - The Holy Rosary</p>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        {/* Introduction */}
        <section className="mb-12 rounded-lg p-8">
          <h2 className="text-3xl font-light text-amber-900 mb-6">
            {language === 'telugu' ? '' : ''}
          </h2>
          <div className="space-y-4 text-amber-900 leading-relaxed">
            {language === 'telugu' ? (
              <>
                <p>
                  మితిలేని సకల మేలుల స్వభావము కలిగిన ఏక సర్వేశ్వరా! దేవరవారి సన్నిధిలో జపము చేయుటకు నేను ప్రాప్తుడను గాను, అయినను మీ మితిలేని కృపను నమ్ముకొని మీకు మహిమగాను దేవమాతకు స్తోత్రముగాను ఈ ఏబదిమూడు పూసల జపము పరాకులేక భక్తితో చేసికొనుటకు మీ సहాయము దయచేయ నవధరించండి.
                </p>
                <p>
                  సకల పుణ్యములకు విశ్వాస పుణ్యము మూలమై యుండుట వలన ముందుగా విశ్వాస సంగ్రహము వేడుకొనుదుము గాక.
                </p>
              </>
            ) : (
              <>
                <p>
                  O Almighty God, possessing infinite goodness! I am unworthy to pray in Your presence. Yet, trusting in Your infinite mercy and glory of the Mother of God, I humbly beseech Your aid to recite this holy rosary with sincere devotion.
                </p>
                <p>
                  Since faith is the foundation of all virtues, let us first invoke the grace of faith.
                </p>
              </>
            )}
          </div>
        </section>

        {/* Joyful Mysteries */}
        <section id="mystery-joyful" className="mb-8 rounded-lg p-8">
          <div className="mb-6">
            <h2 className="text-2xl font-semibold text-rose-900 mb-2">
              {language === 'telugu' ? '1. సంతోష దేవరహస్యములు' : '1. Joyful Mysteries'}
            </h2>
            <p className="text-sm text-rose-700 mb-4">
              {language === 'telugu' ? '(సోమ, శనివారములందును, ఆగమనకాలములోని ఆదివారములందును చెప్పబడును)' : '(Monday, Saturday, and Advent Sundays)'}
            </p>
            <div className="bg-rose-50 border border-rose-200 rounded-lg p-4 mb-4">
              <div className="flex gap-3 items-center">
                <audio
                  ref={(el) => {
                    if (el) audioRefs.current['joyful'] = el;
                  }}
                  onEnded={() => handleAudioEnded('joyful')}
                  onPlay={() => setCurrentPlayingAudio('joyful')}
                  onPause={() => setCurrentPlayingAudio(null)}
                  controls
                  className="flex-1"
                  controlsList="nodownload"
                >
                  <source src={audioFiles.joyful} type="audio/mpeg" />
                </audio>
                <button
                  onClick={() => currentPlayingAudio === 'joyful' ? handleAudioStop('joyful') : handleAudioPlay('joyful')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-colors whitespace-nowrap ${
                    currentPlayingAudio === 'joyful'
                      ? 'bg-red-600 hover:bg-red-700 text-white'
                      : 'bg-rose-700 hover:bg-rose-800 text-white'
                  }`}
                >
                  {currentPlayingAudio === 'joyful' ? (
                    <>
                      <Square size={18} fill="currentColor" />
                      Stop
                    </>
                  ) : (
                    <>
                      <Play size={18} />
                      Play
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
          <ul className="space-y-4 text-amber-900">
            {[
              { te: 'గాబ్రియేలు సన్మనస్కుడు దేవమాతకు మంగళవార్త చెప్పుటను గురించి ధ్యానించుదుము గాక!', en: 'The Annunciation - Meditate on Gabriel announcing to Mary' },
              { te: 'దేవమాత పునీత ఎలిజబెత్తమ్మను సంధించుటను గురించి ధ్యానించుదుము గాక.', en: 'The Visitation - Meditate on Mary visiting Elizabeth' },
              { te: 'యేసు పుట్టుకను గురించి ధ్యానించుదుము గాక.', en: 'The Birth of Jesus - Meditate on the Nativity' },
              { te: 'బాలయేసు దేవాలయములో కానుకగా నొప్పగింప బడుటను గురించి ధ్యానించుదుము గాక.', en: 'The Presentation at the Temple - Meditate on Jesus presented to the Lord' },
              { te: 'దేవమాత కానక పోయిన బాల యేసువును దేవాలయములో కనుగొనుటను గురించి ధ్యానించుదుము గాక.', en: 'Finding Jesus in the Temple - Meditate on Mary finding Jesus at age twelve' }
            ].map((mystery, idx) => (
              <li key={idx} className="pl-4 py-2">
                <span className="font-semibold">{idx + 1}. </span>
                {language === 'telugu' ? mystery.te : mystery.en}
              </li>
            ))}
          </ul>
        </section>

        {/* Sorrowful Mysteries */}
        <section id="mystery-sorrowful" className="mb-8 rounded-lg p-8">
          <div className="mb-6">
            <h2 className="text-2xl font-semibold text-purple-900 mb-2">
              {language === 'telugu' ? '2. దుఃఖ దేవరహస్యములు' : '2. Sorrowful Mysteries'}
            </h2>
            <p className="text-sm text-purple-700 mb-4">
              {language === 'telugu' ? '(మంగళ, శుక్ర వారములందును, తపస్సు కాలములోని ఆదివారములందును చెప్పబడును)' : '(Tuesday, Friday, and Lenten Sundays)'}
            </p>
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-4">
              <div className="flex gap-3 items-center">
                <audio
                  ref={(el) => {
                    if (el) audioRefs.current['sorrowful'] = el;
                  }}
                  onEnded={() => handleAudioEnded('sorrowful')}
                  onPlay={() => setCurrentPlayingAudio('sorrowful')}
                  onPause={() => setCurrentPlayingAudio(null)}
                  controls
                  className="flex-1"
                  controlsList="nodownload"
                >
                  <source src={audioFiles.sorrowful} type="audio/mpeg" />
                </audio>
                <button
                  onClick={() => currentPlayingAudio === 'sorrowful' ? handleAudioStop('sorrowful') : handleAudioPlay('sorrowful')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-colors whitespace-nowrap ${
                    currentPlayingAudio === 'sorrowful'
                      ? 'bg-red-600 hover:bg-red-700 text-white'
                      : 'bg-purple-700 hover:bg-purple-800 text-white'
                  }`}
                >
                  {currentPlayingAudio === 'sorrowful' ? (
                    <>
                      <Square size={18} fill="currentColor" />
                      Stop
                    </>
                  ) : (
                    <>
                      <Play size={18} />
                      Play
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
          <ul className="space-y-4 text-amber-900">
            {[
              { te: 'యేసు రక్తచెమట చెమర్చుటను గురించి ధ్యానించుదుము గాక.', en: 'The Agony in the Garden - Meditate on Jesus sweating blood' },
              { te: 'జూదులు యేసును రాతి స్తంభమునకు కట్టి కొట్టుటను గురించి ధ్యానించుదుము గాక.', en: 'The Scourging at the Pillar - Meditate on Jesus being scourged' },
              { te: 'జూదులు యేసు ప్రభుని తిరుశిరస్సున ముండ్ల కిరీటము పెట్టి కొట్టుటను గురించి ధ్యానించుదుముగాక.', en: 'The Crowning with Thorns - Meditate on the crown of thorns' },
              { te: 'జేసువు నీవను మోసుకొని పోవుటను గురించి ధ్యానించుదుము గాక.', en: 'The Carrying of the Cross - Meditate on Jesus carrying His cross' },
              { te: 'జేసు సిలువ మీద కొట్టబడి మరణము పొందుటను గురించి ధ్యానించుదుము గాక.', en: 'The Crucifixion - Meditate on Jesus dying on the cross' }
            ].map((mystery, idx) => (
              <li key={idx} className="pl-4 py-2">
                <span className="font-semibold">{idx + 1}. </span>
                {language === 'telugu' ? mystery.te : mystery.en}
              </li>
            ))}
          </ul>
        </section>

        {/* Glorious Mysteries */}
        <section id="mystery-glorious" className="mb-8 rounded-lg p-8">
          <div className="mb-6">
            <h2 className="text-2xl font-semibold text-green-900 mb-2">
              {language === 'telugu' ? '3. మహిమ దేవరహస్యములు' : '3. Glorious Mysteries'}
            </h2>
            <p className="text-sm text-green-700 mb-4">
              {language === 'telugu' ? '(బుధ, ఆదివారములందును, యేసు ఉత్తాన పండుగ నుండి ఆగమన కాలము వరకు వచ్చు ఆదివారములలో చెప్పబడును)' : '(Wednesday, Sunday, and Sundays from Easter to Advent)'}
            </p>
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
              <div className="flex gap-3 items-center">
                <audio
                  ref={(el) => {
                    if (el) audioRefs.current['glorious'] = el;
                  }}
                  onEnded={() => handleAudioEnded('glorious')}
                  onPlay={() => setCurrentPlayingAudio('glorious')}
                  onPause={() => setCurrentPlayingAudio(null)}
                  controls
                  className="flex-1"
                  controlsList="nodownload"
                >
                  <source src={audioFiles.glorious} type="audio/mpeg" />
                </audio>
                <button
                  onClick={() => currentPlayingAudio === 'glorious' ? handleAudioStop('glorious') : handleAudioPlay('glorious')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-colors whitespace-nowrap ${
                    currentPlayingAudio === 'glorious'
                      ? 'bg-red-600 hover:bg-red-700 text-white'
                      : 'bg-green-700 hover:bg-green-800 text-white'
                  }`}
                >
                  {currentPlayingAudio === 'glorious' ? (
                    <>
                      <Square size={18} fill="currentColor" />
                      Stop
                    </>
                  ) : (
                    <>
                      <Play size={18} />
                      Play
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
          <ul className="space-y-4 text-amber-900">
            {[
              { te: 'యేసు ఉత్థానమగుటను గురించి ధ్యానించుదుము గాక.', en: 'The Resurrection - Meditate on Jesus rising from the dead' },
              { te: 'యేసు మోక్షారోహణమగుటను గురించి ధ్యానించుదుము గాక.', en: 'The Ascension - Meditate on Jesus ascending to heaven' },
              { te: 'పవిత్రాత్మ యొక్క సర్వేశ్వరుడు అపోస్తుల మీద వేంచేసి వచ్చుటను గురించి ధ్యానించుదుము గాక.', en: 'The Descent of the Holy Spirit - Meditate on Pentecost' },
              { te: 'దేవమాత ఆత్మ శరీరములతో మోక్షమునకు ఎత్తబడుటను గురించి ధ్యానించుదుముగాక.', en: 'The Assumption of Mary - Meditate on Mary taken body and soul to heaven' },
              { te: 'దేవమాత పరలోక, భూలోక రాజ్ఞిగా స్థాపించబడుటను గురించి ధ్యానించుదుముగాక.', en: 'The Coronation of Mary - Meditate on Mary crowned as Queen of Heaven and Earth' }
            ].map((mystery, idx) => (
              <li key={idx} className="pl-4 py-2">
                <span className="font-semibold">{idx + 1}. </span>
                {language === 'telugu' ? mystery.te : mystery.en}
              </li>
            ))}
          </ul>
          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-amber-900 leading-relaxed italic text-sm">
              {language === 'telugu'
                ? 'అతిదూత యగు పునీత మిఖాయేలా! దేవదూత యగు పునీత గాబ్రియేలా! అపోస్తులు లైన పున ీత రాయప్ప, అర్లప్ప, యాగప్ప అనెడు వారలారా మేమెంత పాపాత్ములుగా నుండినను మేము వేడుకొనిన ఈ జపమాలను దేవమాత పాదముల చెంత మీ స్తోత్రముతో నొకటిగా జేర్చి కానుకగా సమర్పించుడని మిమ్ము చూచి ప్రార్థించు చున్నాము. ఆమెన్.'
                : 'O great Archangel Michael! O divine messenger Gabriel! O holy apostles—Peter, Paul, and James—however sinful we may be, we humbly offer this rosary to the feet of the Mother of God, together with your praise, as a precious gift. We beseech you, looking upon us with compassion. Amen.'}
            </p>
          </div>
        </section>

        {/* Luminous Mysteries */}
        <section id="mystery-luminous" className="mb-12 rounded-lg p-8">
          <div className="mb-6">
            <h2 className="text-2xl font-semibold text-blue-900 mb-2">
              {language === 'telugu' ? '4. వెలుగు దేవరహస్యములు' : '4. Luminous Mysteries'}
            </h2>
            <p className="text-sm text-blue-700 mb-4">
              {language === 'telugu' ? '(గురువారము నాడు చెప్పబడును)' : '(Thursday)'}
            </p>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
              <div className="flex gap-3 items-center">
                <audio
                  ref={(el) => {
                    if (el) audioRefs.current['luminous'] = el;
                  }}
                  onEnded={() => handleAudioEnded('luminous')}
                  onPlay={() => setCurrentPlayingAudio('luminous')}
                  onPause={() => setCurrentPlayingAudio(null)}
                  controls
                  className="flex-1"
                  controlsList="nodownload"
                >
                  <source src={audioFiles.luminous} type="audio/mpeg" />
                </audio>
                <button
                  onClick={() => currentPlayingAudio === 'luminous' ? handleAudioStop('luminous') : handleAudioPlay('luminous')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-colors whitespace-nowrap ${
                    currentPlayingAudio === 'luminous'
                      ? 'bg-red-600 hover:bg-red-700 text-white'
                      : 'bg-blue-700 hover:bg-blue-800 text-white'
                  }`}
                >
                  {currentPlayingAudio === 'luminous' ? (
                    <>
                      <Square size={18} fill="currentColor" />
                      Stop
                    </>
                  ) : (
                    <>
                      <Play size={18} />
                      Play
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
          <ul className="space-y-4 text-amber-900">
            {[
              { te: 'జోర్డాను నదిలో యేసు బాప్తిస్మము పొందుటను గురించి ధ్యానించుదుము గాక! (మత్తయి 3:13 - 17)', en: 'The Baptism of Jesus in the River Jordan - Meditate on Jesus being baptized (Matthew 3:13-17)' },
              { te: 'కానాపల్లి వివాహ విందులో యేసు నీటిని ద్రాక్షరసముగా మార్చుటను గురించి ధ్యానించుదుము గాక! (యోహాను 2:1-12)', en: 'The Miracle at Cana - Meditate on Jesus turning water into wine (John 2:1-12)' },
              { te: 'యేసు దైవరాజ్యమును, హృదయపరివర్తన మును ప్రకటించుటను గురించి ధ్యానించుదుముగాక! (మార్కు 1:14-15)', en: 'The Proclamation of the Kingdom of God - Meditate on Jesus announcing the kingdom (Mark 1:14-15)' },
              { te: 'యేసు తాబోరు పర్వతముపై దివ్యరూపము దాల్చుట గురించి ధ్యానించుదుముగాక! (లూకా 9:35)', en: 'The Transfiguration on Mount Tabor - Meditate on Jesus being transfigured (Luke 9:35)' },
              { te: 'పాస్కాపరమ రహస్యమును, దివ్య సంస్కార మును సూచించు, దివ్యసత్ప్రసాద సంస్థాప నమును గురించి ధ్యానించుదుముగాక!', en: 'The Institution of the Eucharist - Meditate on the Last Supper and the institution of Holy Communion' }
            ].map((mystery, idx) => (
              <li key={idx} className="pl-4 py-2">
                <span className="font-semibold">{idx + 1}. </span>
                {language === 'telugu' ? mystery.te : mystery.en}
              </li>
            ))}
          </ul>
        </section>

        {/* Prayer to Mary */}
        <section className="mb-12 rounded-lg p-8">
          <h2 className="text-2xl font-semibold text-amber-900 mb-6 text-center">
            {language === 'telugu' ? 'కృపారసముగలమాతా' : 'Prayer to the Mother of Grace'}
          </h2>
          <div className="max-w-2xl mx-auto space-y-4 text-amber-900">
            {language === 'telugu' ? (
              <>
                <p className="font-semibold text-center">కృపారసముగల మాతయై యుండెడు రాజీ!</p>
                <div className="space-y-3 text-sm leading-relaxed">
                  <div>
                    <p className="font-semibold mb-2">వందనము</p>
                    <p>మా జీవమా, మా మధురమా, మా శరణమా! వందనము.</p>
                    <p className="mt-2">పరదేశులమై యుండెడు మేము ఏవ యొక్క బిడ్డలము మిమ్ము జూచి మొరపెట్టుచున్నాము.</p>
                    <p className="mt-2">ఈ కన్నీటి కనుమయందు ప్రలాపించి యేడ్చెడు మిమ్ము జూచి నిట్టూర్పు విడుచుచున్నాము. అందువలన మా కొరకు మనవి చేసెడు తల్లీ!</p>
                  </div>
                  <div className="pl-4 py-2">
                    <p>• మీ దయారసముగల కన్నులను మా మీద త్రిప్పనవధరించండి</p>
                    <p className="mt-2">ఇది గాక ఈ పరదేశము గడిచిన తరువాత ఆశీర్వదింపబడిన మీ గర్భవలమగు జేసునాధుని ప్రత్యక్షమైన దర్శనమును మాకియ్య నవధరించండి.</p>
                  </div>
                  <p className="text-center font-semibold mt-4">కృపగల తల్లి! దయారసము గలిగిన తల్లీ! - ఓ మధురమైన కన్య మరియమ్మా!</p>
                </div>
              </>
            ) : (
              <>
                <p className="font-semibold text-center">O Mother Full of Grace, Queen of Mercy!</p>
                <div className="space-y-3 text-sm leading-relaxed">
                  <div>
                    <p className="font-semibold mb-2">Salutation</p>
                    <p>Our life, our sweetness, our refuge—we salute you.</p>
                    <p className="mt-2">We, who are exiles in this foreign land, look to you with hope and longing.</p>
                    <p className="mt-2">In this valley of tears, we cry out to you with sighs of sorrow. Therefore, dear Mother, pray for us!</p>
                  </div>
                  <div className="pl-4 py-2">
                    <p>• Turn your merciful eyes upon us</p>
                    <p className="mt-2">And after this exile is over, show us the blessed fruit of your womb, Jesus, in His glorious presence.</p>
                  </div>
                  <p className="text-center font-semibold mt-4">O Merciful Mother! O Mother of Compassion! O Sweet Virgin Mary!</p>
                </div>
              </>
            )}
          </div>
        </section>

        {/* Mother of God Prayer */}
        <section className="mb-12 rounded-lg p-8">
          <h2 className="text-2xl font-semibold text-amber-900 mb-6 text-center">
            {language === 'telugu' ? 'దేవమాత ప్రార్థన' : 'Mother of God Prayer'}
          </h2>
          <div className="max-w-2xl mx-auto space-y-4 text-amber-900 leading-relaxed text-sm">
            {language === 'telugu' ? (
              <>
                <p>ఏలినవారా ! దయ చూపండి</p>
                <p>క్రీస్తువా! దయచూపండి</p>
                <p>ఏలినవారా! దయ చూపండి</p>
                <p>క్రీస్తువా! మా ప్రార్థన ఆలకించండి క్రీస్తువా! మా ప్రార్థన ప్రకారము చేయండి</p>
                
                <div className="border-t border-amber-300 pt-4 mt-4">
                  <p>పరలోకమందుడెడు పితయైన సర్వేశ్వరా, మా మీద దయగా నుండండి స్వామి</p>
                  <p className="mt-2">లోకమును రక్షించిన పుత్రుడైన సర్వేశ్వరా, మా మీద దయగా నుండండి స్వామి</p>
                  <p className="mt-2">లోకమును రక్షించిన పవిత్రాత్మ సర్వేశ్వరా, మా మీద దయగా నుండండి స్వామి</p>
                  <p className="mt-2">మహా పరిశుద్ధ ఏక త్రిత్వ సర్వేశ్వరా, మా మీద దయగా నుండండి స్వామి</p>
                </div>

                <div className="border-t border-amber-300 pt-4 mt-4">
                  <p className="font-semibold mb-3">పరిశుద్ధ మరియమ్మ, మాకొరకు వేడుకొనండి</p>
                  <div className="space-y-1 text-sm">
                    <p>సర్వేశ్వరుని యొక్క మాతా, మాకొరకు వేడుకొనండి</p>
                    <p>కన్యకల యొక్క పరిశుద్ధ కన్యకా, మాకొరకు వేడుకొనండి</p>
                    <p>క్రీస్తుని యొక్క మాతా, మాకొరకు వేడుకొనండి</p>
                    <p>నీరిక్షించువారి ఆశయమగు మాతా, మాకొరకు వేడుకొనండి</p>
                    <p>దేవ వరప్రసాదము యొక్క మాతా, మాకొరకు వేడుకొనండి</p>
                    <p>పరిశుద్ధ మాతా, మాకొరకు వేడుకొనండి</p>
                    <p>మహా విరక్తిగా నుండెడు మాతా, మాకొరకు వేడుకొనండి</p>
                    <p>నిర్మలమైన మాతా, మాకొరకు వేడుకొనండి</p>
                    <p>కన్యత్వము చెడని మాతా, మాకొరకు వేడుకొనండి</p>
                    <p>స్నేహమునకు తగిన మాతా, మాకొరకు వేడుకొనండి</p>
                    <p>స్తుతికి పాత్రమైన మాతా, మాకొరకు వేడుకొనండి</p>
                    <p>మంచి ఆలోచన యొక్క మాతా, మాకొరకు వేడుకొనండి</p>
                    <p>సృష్టికర్త యొక్క మాతా, మాకొరకు వేడుకొనండి</p>
                    <p>రక్షకుని మాతా, మాకొరకు వేడుకొనండి</p>
                    <p>కారుణ్య మాత, మాకొరకు వేడుకొనండి</p>
                    <p>మహా వివేకము గల కన్యకా, మాకొరకు వేడుకొనండి</p>
                    <p>పూజ్యమైన కన్యకా, మాకొరకు వేడుకొనండి</p>
                    <p>స్తుతింపబడ యోగ్యమైన కన్యకా, మాకొరకు వేడుకొనండి</p>
                    <p>శక్తి గల కన్యకా, మాకొరకు వేడుకొనండి</p>
                    <p>దయ గల కన్యకా, మాకొరకు వేడుకొనండి</p>
                    <p>విశ్వాసము గల కన్యకా, మాకొరకు వేడుకొనండి</p>
                    <p>ధర్మము యొక్క అద్దమా, మాకొరకు వేడుకొనండి</p>
                    <p>జ్ఞానము యొక్క ఆలయమా, మాకొరకు వేడుకొనండి</p>
                    <p>మా సంతోషము యొక్క కారణమా, మాకొరకు వేడుకొనండి</p>
                    <p>జ్ఞాన పాత్రమా, మాకొరకు వేడుకొనండి</p>
                    <p>మహిమకు తగిన పాత్రమా, మాకొరకు వేడుకొనండి</p>
                    <p>అత్యంత భక్తి యొక్క పాత్రమా, మాకొరకు వేడుకొనండి</p>
                    <p>దేవ రహస్యము గల రోజా పుష్పమా, మాకొరకు వేడుకొనండి</p>
                    <p>దావీదుని గోపురమా, మాకొరకు వేడుకొనండి</p>
                    <p>దంతమయమైన గోపురమా, మాకొరకు వేడుకొనండి</p>
                    <p>స్వర్ణమయమైన ఆలయమా, మాకొరకు వేడుకొనండి</p>
                    <p>వాగ్దత్తము యొక్క మందసమా, మాకొరకు వేడుకొనండి</p>
                    <p>మోక్షము యొక్క వాకిలీ, మాకొరకు వేడుకొనండి</p>
                    <p>ఉదయకాల నక్షత్రమా, మాకొరకు వేడుకొనండి</p>
                    <p>వ్యాధి గ్రస్తులకు ఆరోగ్యమా, మాకొరకు వేడుకొనండి</p>
                    <p>పాపాత్ములకు శరణమా, మాకొరకు వేడుకొనండి</p>
                    <p>వలస ప్రజల ఓదార్పా, మాకొరకు వేడుకొనండి</p>
                    <p>కష్టపడెడు వారలకు అదరువా, మాకొరకు వేడుకొనండి</p>
                    <p>క్రీస్తువల సహాయమా, మాకొరకు వేడుకొనండి</p>
                    <p>సన్మనస్కుల యొక్క రాజ్జీ, మాకొరకు వేడుకొనండి</p>
                    <p>పితరుల యొక్క రాజీ, మాకొరకు వేడుకొనండి</p>
                    <p>దీర్ఘదర్శుల యొక్క రాజీ, మాకొరకు వేడుకొనండి</p>
                    <p>అపోస్తులుల యొక్క రాజీ, మాకొరకు వేడుకొనండి</p>
                    <p>వేదసా•ల యొక్క రాజ్జీ, మాకొరకు వేడుకొనండి</p>
                    <p>స్తుతియుల యొక్క రాజీ, మాకొరకు వేడుకొనండి</p>
                    <p>కన్యస్త్రీల యొక్క రాజీ, మాకొరకు వేడుకొనండి</p>
                    <p>సకల పునీతుల యొక్క రాజీ, మాకొరకు వేడుకొనండి</p>
                    <p>జన్మపాపము లేక ఉద్భవించిన రాజీ, మాకొరకు వేడుకొనండి</p>
                    <p>మోక్షమునకు గోనిపోబడిన రాజ్జీ, మాకొరకు వేడుకొనండి</p>
                    <p>పరిశుద్ధ జపమాల రాజీ, మాకొరకు వేడుకొనండి</p>
                    <p>కుటుంబము యొక్క రాజీ, మాకొరకు వేడుకొనండి</p>
                    <p>సమాధానము యొక్క రాజీ, మాకొరకు వేడుకొనండి</p>
                  </div>
                </div>

                <div className="border-t border-amber-300 pt-4 mt-4">
                  <p>లోకము యొక్క పాపములను పరిహరించెడు సర్వేశ్వరుని దివ్య గొఱ్ఱపిల్లయైన జేసువా ! మా పాపములను మన్నించండి స్వామి!</p>
                  <p className="mt-2">లోకము యొక్క పాపములను పరిహరించెడు సర్వేశ్వరుని దివ్య గొట్టెపిల్లయైన జేసువా ! మా ప్రార్థన ప్రకారము దయచేయండి స్వామి!</p>
                  <p className="mt-2">లోకము యొక్క పాపములను పరిహరించెడు సర్వేశ్వరుని దివ్య గొట్టెపిల్లయైన జేసువా ! మా మీద దయగా నుండండి స్వామి!</p>
                </div>

                <div className="border-t border-amber-300 pt-4 mt-4">
                  <p>యేసు క్రీస్తు దివ్య వాగ్దాత్తములకు మేము ప్రాప్తులమగునట్లు!</p>
                  <p className="mt-2">సర్వేశ్వరుని యొక్క పరిశుద్ధ మాతా! మా కొరకు ప్రార్ధించండి</p>
                  <p className="mt-2">జగద్రక్షకుడైన జేసువా ! మీ స్లీవ క్రింద నిలిచియుండిన మీ దివ్య మాతను మీ ప్రియ శిష్యనికి తల్లిగా పాలించితిరే. ఇదిగో మాకును ఇంతటి యనుగ్రహమును దయచేసి దేవరవార కాలప్రమాణమందు నిజమైన మనుష్యడై జన్మించ తెలిసికొనినటువంటి మాత యొక్క బిడ్డలుగా నుండేడు భాగ్యము మాకెప్పటికిని ప్రాప్తింపచేయ నవధరించండి. స్వామి. ఆమెన్</p>
                </div>
              </>
            ) : (
              <>
                <p className="text-center">Mother of God Prayer</p>
                <p className="text-center italic mt-4">This prayer is provided in Telugu above.</p>
              </>
            )}
          </div>
        </section>

        {/* Navigation */}
        <div className="flex justify-between items-center pt-8 border-t border-amber-200">
          <Link href="/" className="flex items-center gap-2 px-6 py-3 bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-lg font-semibold transition-colors">
            <ChevronLeft size={20} />
            Back Home
          </Link>
        </div>
      </main>

      <footer className="bg-gradient-to-r from-amber-100 to-orange-100 border-t border-amber-200 text-amber-800 py-8 mt-16 text-center">
        <p className="text-sm">
          {language === 'telugu'
            ? 'జపమాల ద్వారా దేవమాతకు ఆరాధన చేయండి మరియు ఆధ్యాత్మిక శాంతిని పొందండి'
            : 'Worship the Mother of God through Japamala and find spiritual peace'}
        </p>
      </footer>
    </div>
  );
}

export default function JapamalPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <JapamalContent />
    </Suspense>
  );
}
