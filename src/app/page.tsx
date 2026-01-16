'use client';

import { useState } from 'react';
import { ChevronRight } from 'lucide-react';

export default function Home() {
  const [language, setLanguage] = useState('telugu');
  const [selectedPrayer, setSelectedPrayer] = useState<number | null>(null);

  const prayers = [
    {
      titleTe: "సీప్లీవ గురుతు",
      titleEn: "Sign of the Cross",
      subtitleTe: "Sign of the Cross",
      subtitleEn: "Sign of the Cross",
      contentTe: "పిత, పుత్ర, పవిత్రాత్మ నామును ఆమెన్.",
      contentEn: "In the name of the Father, and of the Son, and of the Holy Spirit. Amen."
    },
    {
      titleTe: "పరలోక జపము",
      titleEn: "The Lord's Prayer",
      subtitleTe: "The Lord's Prayer",
      subtitleEn: "The Lord's Prayer",
      contentTe: "పరలోక మందుండెడు మా యొక్క తండ్రీ! మీ నామము పూజింప బడును గాక. మీ రాజ్యము వచ్చును గాక. మీ చిత్తము పరలోక మందు నెరవేరునట్లు భూలోకమందు నెరవేరును గాక. నానాటికి కావలసిన మా అన్నము మాకు నేటికి ఇవ్వండి. మా యొద్ద అప్పుబడినవారిని మేము మన్నించునట్లు మా అప్పులను మీరు మన్నించండి. మమ్ము శోధన యందు ప్రవేశింప నివ్వక కీడులలో నుండి మమ్ము రక్షించండి. ఆమెన్.",
      contentEn: "Our Father, who art in heaven, hallowed be thy name. Thy kingdom come. Thy will be done on earth as it is in heaven. Give us this day our daily bread. And forgive us our trespasses, as we forgive those who trespass against us. And lead us not into temptation, but deliver us from evil. Amen."
    },
    {
      titleTe: "మంగళవార్త జపము",
      titleEn: "Hail Mary",
      subtitleTe: "Hail Mary",
      subtitleEn: "Hail Mary",
      contentTe: "దేవరప్రసాదముచేత నిండిన మరియమ్మా! వందనము. ఏలినవారు మీతో ఉన్నారు. స్త్రీలలో ఆశీర్వదింపబడినవారు మీరే. మీ గర్భ ఫలమగు యేసు ఆశీర్వదింపబడినవారు అగునే.\nపరిశుద్ధ మరియమ్మా, సర్వేశ్వరునియొక్క మాతా, పాపాత్ములమై యుండెడు మా కొరకు ఇప్పుడును మా మరణ సమయమందును ప్రార్ధించండి. ఆమెన్.",
      contentEn: "Hail Mary, full of grace, the Lord is with thee. Blessed art thou amongst women, and blessed is the fruit of thy womb, Jesus.\nHoly Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen."
    },
    {
      titleTe: "త్రిత్వ స్తోత్రము",
      titleEn: "Glory Be",
      subtitleTe: "Glory Be",
      subtitleEn: "Glory Be",
      contentTe: "పిత పుత్ర పవిత్రాత్మకు మహిమ కలుగును గాక. ఆదిలో కలిగినట్లు ఇప్పుడును, ఎప్పుడును సదాకాలము కలుగునుగాక. ఆమెన్.",
      contentEn: "Glory be to the Father, and to the Son, and to the Holy Spirit. As it was in the beginning, is now, and ever shall be, world without end. Amen."
    },
    {
      titleTe: "విశ్వాస ప్రమాణము",
      titleEn: "Creed",
      subtitleTe: "Creed",
      subtitleEn: "Creed",
      contentTe: "పరలోకమును భూలోకమును సృష్టించిన సర్వశక్తి గల పితయైన సర్వేశ్వరుని విశ్వసించు చున్నాను. అతని యెక్క ఏక పుత్రుడును మన యెక్క ప్రభువైన యేసుక్రీస్తును విశ్వసించు చున్నాను. ఇతడు పవిత్రాత్మ వలన గర్భమై కన్య మరియమ్మ నుండి పుట్టెను. పోంస్యు పిలాతుని అధికారమునకులోనై పాటుబడి స్లీవ మీద కొట్టబడి మరణము పొంది సమాధిలో ఉంచబడెను. పాతాళమునకు దిగి, మూడవనాడు చనిపోయిన వారలలో నుండి లేచెను. పరలోకము నకు ఎక్కి సర్వ శక్తి గల పితయైన సర్వేశ్వరుని కుడి ప్రక్కన కూర్చుండి వున్నాడు. అక్కడ నుండి జీవించు వారలకును చనిపోయిన వారలకును తీర్పు చేయుటకు వచ్చును. పవిత్రాత్మను విశ్వసించుచున్నాను. పరిశుద్ధ కతోలిక సభను పునీతుల సంబంధ ప్రయో జనమును విశ్వసించుచున్నాను. పాపముల మన్నింపును విశ్వసించుచున్నాను. శరీరము యొక్క ఉత్థానమును విశ్వసించు చున్నాను. నిత్య జీవమును విశ్వసించుచున్నాను. ఆమెన్.",
      contentEn: "I believe in God, the Father Almighty, creator of heaven and earth. I believe in Jesus Christ, his only Son, our Lord. He was conceived by the Holy Spirit and born of the Virgin Mary. He suffered under Pontius Pilate, was crucified, died, and was buried. He descended into hell; on the third day he rose again from the dead. He ascended into heaven and is seated at the right hand of God the Father Almighty. From there he shall come to judge the living and the dead. I believe in the Holy Spirit, the holy Catholic Church, the communion of saints, the forgiveness of sins, the resurrection of the body, and life everlasting. Amen."
    },
    {
      titleTe: "ఉత్తమ మనస్తాప జపము",
      titleEn: "Perfect Contrition Prayer",
      subtitleTe: "Perfect Contrition Prayer",
      subtitleEn: "Perfect Contrition Prayer",
      contentTe: "సర్వేశ్వర స్వామి! దేవరవారు మితిలేని సకల మేలుల స్వరూపులై ఉండుట వలన, సకల వస్తువుల కంటే మిమ్ము అధికముగా ప్రేమించు చున్నాను. మీకు నా పాపముల చేత ద్రోహము చేసినందువలన, మహా మనస్తాప పడుచున్నాను స్వామి, మహా దు:ఖపడుచున్నాను స్వామి, మహా ఉత్తమ మనస్తాప పడుచున్నాను స్వామి. ఇక మీదట ఒక్క నాటికి ఇటువంటి పాపములను చేయనని నిండు మనస్సుతో గట్టి ప్రతిజ్ఞ చేయుచున్నాను. ఆమెన్.",
      contentEn: "O God my Lord! Since Thou art infinitely good and the source of all goodness, I love Thee above all things. Because I have offended Thee through my sins, I am truly sorry and I firmly resolve from this moment not to sin again. I make this promise with all my heart. Amen."
    },
    {
      titleTe: "సర్వేశ్వరుని పది ఆజ్ఞలు",
      titleEn: "The Ten Commandments",
      subtitleTe: "The Ten Commandments",
      subtitleEn: "The Ten Commandments",
      contentTe: "1. సర్వేశ్వరుని మాత్రము ఆరాధించుదువు గాక.\n2. సర్వేశ్వరుని నామమును వ్యర్థముగా పలుకక యుందువుగాక.\n3. సర్వేశ్వరుని పండుగ దినములను పరిశుద్ధంగా పాటించుదువుగాక.\n4. తల్లిదండ్రులను గౌరవించుదువుగాక.\n5. నరహత్య చేయకయుందువుగాక.\n6. మోహ పాపములను చేయకయుందువుగాక.\n7. దొంగిలింపక యుందువుగాక.\n8. అబద్ద సాక్ష్యము పలుకక యుందువుగాక.\n9. మోహ తలంపులను తలంపక యుందువుగాక.\n10. పరుల సొమ్మును ఆశింపక యుందువు గాక.",
      contentEn: "1. Thou shalt have no other gods before Me.\n2. Thou shalt not take the name of the Lord thy God in vain.\n3. Remember the Sabbath day, to keep it holy.\n4. Honor thy father and thy mother.\n5. Thou shalt not kill.\n6. Thou shalt not commit adultery.\n7. Thou shalt not steal.\n8. Thou shalt not bear false witness.\n9. Thou shalt not covet thy neighbor's wife.\n10. Thou shalt not covet thy neighbor's goods."
    },
    {
      titleTe: "త్రికాల జపము",
      titleEn: "Angelus Prayer",
      subtitleTe: "Angelus Prayer",
      subtitleEn: "Angelus Prayer",
      contentTe: "ఓ: ఏలినవారు సన్మానస్కుడు మరియమ్మతో మంగళ వార్త చెప్పెను\nఅం: ఆయమ్మ పవిత్రాత్మ వలన గర్భము ధరించెను.\nఓ: ఇదిగో, ఏలినవారు దాసురాలను\nఅం: నీ మాట చొప్పున నాకు అగును గాక.\nఓ: మరియు సర్వేశ్వరుని వాక్యము మనుష్యుడైనారు\nঅం: మరియు మనతోకూడ వాసమై యుండెను.\nప్రార్థించుదము: సర్వేశ్వర స్వామి! సన్మనస్కుడు చెప్పినందువలన మీ పుత్రుడైన జేసుక్రీస్తు నిమిషాన్ని మనుష్యావతారమును తెలిసికొంటిమే, అతని సూలీపై చేసిన కష్టములవలనను, ఉత్థానము యొక్క మహిమను మేము పొందునట్లుగా మాకు మీ వరప్రసాదములను దయచేయ నవధరింప వలయునని ప్రార్ధించుచున్నాము. ఆమెన్.",
      contentEn: "O: The Angel of the Lord announced unto Mary\nA: And she conceived of the Holy Ghost.\nO: Behold the handmaid of the Lord\nA: Be it done unto me according to thy word.\nO: And the Word was made flesh\nA: And dwelt among us.\nPray: We beseech thee, O Lord, to pour out thy grace into our hearts; that we, to whom the incarnation of Christ thy Son was made known by the message of an angel, may by his passion and cross be brought to the glory of his resurrection. Amen."
    },
    {
      titleTe: "ఉదయకాల సమర్పణ జపము",
      titleEn: "Morning Offering Prayer",
      subtitleTe: "Morning Offering Prayer",
      subtitleEn: "Morning Offering Prayer",
      contentTe: "ఓ నా జేసువా! ఈ దినము నేను చెప్పు జపములను, చేయు పనులను, పడు కష్టములను నా పాపముల పరిహారమునకును సమస్త సభికుల ఉద్దేశ్యముల కొరకును మీరు ఎడతెగక పూజాబలిలో మిమ్ము నొప్పగించెడు ఉద్ధేశ్యముతో సమర్పించుచున్నాను.\nమరియు విశేషముగా పరిశుద్ధ పాపుగారు ఈ నెలకు నియమించిన పొత్తుతలంపు కొరకు ప్రత్యేక సత్కార్యములను మీకు సమర్పించుచున్నాను.\nపరిశుద్ధ కన్యమరియమ్మా! సర్వేశ్వరుని యొక్క మాతా! మీకు నన్ను సమర్పించుకొనుచున్నాను. మీ బిడ్డగా నన్ను కాపాడండి. ఈ దినము ఏ పాపములో పడకుండ నాకొరకు ప్రార్ధించండి.\nదైవ కృపచేత నాకు కావలిగా నుండెడి సన్మనస్కుడా! నాకు ఈ దినము జ్ఞాన వెలుతురు నిచ్చి కాపాడి నడిపించండి. ఆమెన్.",
      contentEn: "O my Jesus! I offer to Thee the prayers, works, and sufferings of this day, in reparation for my sins and for the intentions of all the faithful. I unite these offerings with the unblemished sacrifice that Thou dost make continually upon the altar.\nI especially offer these acts for the special intentions entrusted to our care this month.\nHoly Virgin Mary, Mother of God! I commend myself to you. As your child, protect me. Pray for me that I may not fall into sin this day.\nMerciful Lord! Grant me this day the light of wisdom and truth. Keep and guide me. Amen."
    },
    {
      titleTe: "ప్రాతఃకాల స్తోత్రము",
      titleEn: "Morning Hymn of Praise",
      subtitleTe: "Morning Hymn of Praise",
      subtitleEn: "Morning Hymn of Praise",
      contentTe: "స్వయంభుः అనాది అశరీరి, మితిలేని సకల మేలుల స్వరూపి; జ్ఞానము, బలిమి కారణములచేత సర్వవ్యాపి; సర్వమునకు మూల కారణమైన\nపిత, పుత్ర, పవిత్రాత్మ యనెడు ఏకత్రిత్వ సర్వేశ్వరా! మిమ్ము ఆరాధించుచున్నాము. మితిలేని స్తోత్రమునకు పొగడింపునకు మహిమకు తగినవారు మీరే!\nఅం: నదాకాలము మీ తిరునామము స్తుతింపబడునుగాక!\nదయా సముద్రమై యుండెడు సర్వేశ్వరుడు మనకు చేసిన ఉపకారములను తలంచి మేలెరిగిన స్తోత్రము చేయుదుము గాక. సర్వేశ్వరా! తమరు నా ఆత్మ శరీరమును ఏమి లేమి నుండి సృష్టించి, నేను బ్రతుకుటకు లెక్కలేని ఉపకారములు చేసితిరే!\nఅం: స్వామి మీకే స్తోత్రము కలుగును గాక.\nదేవా! ఈ రాత్రి యందు ఒక్క అపాయ మైనను కలుగకుండ నన్ను కాపాడితిరే!\nঅం: స్వామి మీకే స్తోత్రము కలుగును గాక.\nదేవా! జ్ఞాన స్నానము ద్వారా నన్ను తిరుసభలో చేర్చి మీ బిడ్డనుగా జేసుకుని, జేసు పవిత్ర మరణము చేత లభించిన మితిలేని ఫలమునకు నన్ను భాగస్తునిగా చేయ నవధరించితిరే!\nঅం: స్వామి మీకే స్తోత్రము కలుగును గాక.\nదేవా! నా పాప కార్యములకు నన్ను నరకమునకు త్రోసివేయక పాపసంకీర్తనము ద్వారా నన్ను ఓర్చి, నాకు సత్ప్రసాదమనెడి దివ్య భోజనమును ప్రసాదింప నవధరించితిరే!\nঅం: స్వామి మీకే స్తోత్రము కలుగును గాక.\nదేవా! నేను ఎన్నియో ద్రోహములు చేసినను తల్లిదండ్రుల వలె నన్ను కాపాడితిరే!\nঅం: స్వామి మీకే స్తోత్రము కలుగును గాక.",
      contentEn: "Self-existing, eternal, incorporeal, infinite in all goodness, wisdom and power, present everywhere by His knowledge and power: the cause of all things.\nO God, Father, Son and Holy Spirit in Trinity! We adore Thee. Thou alone art worthy of infinite praise, honor and glory.\nA: Forever may Thy holy name be praised!\nO God, source of mercy! We recall the countless blessings Thou hast bestowed upon us. O God! From nothing Thou didst create my body and soul, and hast shown me countless kindnesses to sustain my life.\nA: Lord, praise be to Thee.\nO God! Thou hast protected me through this night from all dangers.\nA: Lord, praise be to Thee.\nO God! Through baptism Thou didst adopt me as Thy child and grant me a share in the infinite fruits of Jesus' redemption.\nA: Lord, praise be to Thee.\nO God! Though my sins deserved hell, Thou hast forgiven me through confession and given me the sacred food of Thy body and blood.\nA: Lord, praise be to Thee.\nO God! Though I have betrayed Thee many times, yet Thou hast guarded me as a parent guards a child.\nA: Lord, praise be to Thee."
    },
    {
      titleTe: "ఆత్మ నిర్ణయ జపము",
      titleEn: "Examination of Conscience",
      subtitleTe: "Examination of Conscience",
      subtitleEn: "Examination of Conscience",
      contentTe: "ఓ: సర్వేశ్వరా! మీ ఏకైక కుమారుడైన జేసు నాధుడు నా కొరకు అనేక పాటులను ఆందోళనలను ఆనుభవించి స్లీవ మీద కఠినమైన మరణ ముణ్ణు పొంద తమరు చిత్తగించితిరే!\nঅం: స్వామీ మీకే స్తోత్రము కలుగును గాక.\nఓ: ఓ సర్వేశ్వరా! మీరు ఆనతిచ్చిన ఆజ్ఞల ప్రకారం యోగ్యునిగా ప్రవర్తించెదనని దృఢ ప్రతిజ్ఞ చేయుచున్నాను. నా తలంపు, వాక్కు క్రియలను, ఆత్మ శరీరములను మీ సేవకు తగినట్లు నడిపించుకొనుటకు మీకు వశపరచుచున్నాను.\nనేను చేసెడు సత్రియ లన్నింటిని జేసునాధుని పుణ్యఫలముతో దేవరవారు చేకొనండి. వాని వలన వచ్చెడు జ్ఞానఫలములను పొంది నా పాపముల కొరకు ఉత్తరింప మనస్సుగా నున్నాను. ఆమెన్.",
      contentEn: "O God! Thy only Son, Jesus our Lord, endured countless sufferings, torments and a cruel death upon the cross for me. Accept this examination of conscience.\nA: Lord, praise be to Thee.\nO God! I firmly resolve to live according to the commandments Thou hast given. I place my thoughts, words, deeds and my body and soul under Thy service. May Jesus' merits perfect all my good works, and through His fruits, may I receive forgiveness for my sins and amendment of life. Amen."
    },
    {
      titleTe: "దేవమాత శరణుగోరు జపము",
      titleEn: "Prayer to the Mother of God",
      subtitleTe: "Prayer to the Mother of God",
      subtitleEn: "Prayer to the Mother of God",
      contentTe: "మిక్కిలి నెనరుల తల్లి! మీ శరణుకు పరుగెత్తి వచ్చి మీ ఉపకార సహాయమును వారాలలో ఒక్కరైనను మీ వలన వేణు విడువబడినట్లు ఎన్నడును లోకములో వినినది లేదని తలంచండి.\nకన్యకలరాజ్జీ! దయారసము గల తల్లీ! ఇటువంటి నమ్మికచేత ప్రేరేపించబడి, మీ పవిత్ర పాదములను సమీపించి వచ్చు చున్నాను. నిట్టూర్పు విడిచి ప్రలాపించి యేడ్చెడు పాపియైన నేను మీ దయాళమునకు కాచుకొని మీ సముఖములో నిలుచుచున్నాను.\nమనుష్యావతారమెత్తిన పుత్రుడైన సర్వేశ్వరుని తల్లీ నా విజ్ఞాపనమును త్యజింపక దయాపరియై విననవధరించండి. ఆమెన్.\n\nఓ: పితయైన సర్వేశ్వరునికి ప్రియమైన కుమార్తెగా నుండెడు కన్య మరియమ్మా!\nঅం: నా యందు దేవ విశ్వాసము అను పుణ్యము వర్ధిల్లునట్లుగా మీ దివ్య కుమారుని వేడుకొనండి.\nఓ: పుత్రుడైన సర్వేశ్వరునియొక్క పరిశుద్ధ తల్లియైన కన్య మరియమ్మా!\nঅం: నా యందు దేవ నమ్మిక అనుపుణ్యము వర్ధిల్లునట్లుగా మీ దివ్య కుమారుని వేడుకొనండి.\nఓ: పవిత్రాత్మయైన సర్వేశ్వరునికి మిక్కిలి ప్రియురాలైన కన్య మరియమ్మా!\nঅం: నా యందు దేవ ప్రేమ అనుపుణ్యము వర్ధిల్లునట్లుగా మీ దివ్యకుమారుని వేడుకొనండి.\nఓ: జన్మ పాపము లేక ఉద్భవించిన పరిశుద్ధ మరియమ్మ, పాపులకు శరణమా, ఇదిగో పరుగెత్తి వచ్చి మీ శరణు జొచ్చితిమి.\nঅం: మా కొరకు వేడుకొనండి.\nఓ: పరిశుద్ధ మరియమ్మ! ఈ దినము నేను అనేక సత్రియలను చేయునట్లుగాను, నాయందు గల దుర్గుణములను అణచు నట్లుగాను, విరక్తత్వమునకు విరుద్ధమైన పాపములను కట్టుకొనకుండునట్లుగాను, మిమ్ము మనవి చేయుచున్నాను.\nঅం: మా కొరకు వేడుకొనండి.\nఓ: పునీత జోజప్పా! మీరు బాల జేసువును అనేక శరీర ఆపదల నుండి కాపాడినట్లు నన్ను ఆత్మ శరీర కీడులనుండి కాపాడ వలయునని మనవి చేయుచున్నాను.\nঅం: మా కొరకు వేడుకొనండి.\nఓ: నా కావలియైన సన్మనస్కుడా! దైవకృప చేత మీకు ఒప్పగింపబడిన నన్ను ఈ దినము పిశాచి యొక్క శోధనలో పడని య్యకా కాపాడి పుణ్య మార్గములో నడిపింప వలయునని మనవి చేయుచున్నాను.\nঅం: మా కొరకు వేడుకొనండి.\nఓ: నా పాలక పునీతులార! మీ వలె నేనును ఈ భూలోకములో సర్వేశ్వరుని తెలిసికొని, ప్రేమించి సేవించునటుల మిమ్ము మనవి చేయుచున్నాను.\nঅం: మా కొరకు వేడుకొనండి.\nఓ: సకల పునీతులార! మీతో సర్వేశ్వరుని పరలోకములో దర్శించి స్తుతింప దేవ కృప నాకు దొరుకునట్లు మనవి చేయుచున్నాను.\nঅం: మా కొరకు వేడుకొనండి.\nఓ: సర్వశక్తుడును దయాపరుడునైన పిత పుత్ర పవిత్రాత్మ యనెడు ఏకత్రిత్వసర్వేశ్వరుడు మనలను ఆశీర్వదించి కాపాడును గాక.\nঅం: ఆమెన్.",
      contentEn: "O Mother of countless peoples! To Thy refuge we flee and seek Thy help. None who have ever invoked Thee in the valleys of tears have been abandoned by Thee.\nO Virgin Queen! O tender Mother full of compassion! Encouraged by this confidence I come near Thy sacred feet. A sinner, sighing and lamenting my sins, I cast myself upon Thy mercy and stand before Thy face.\nO Mother of the Incarnate Word! Despise not my supplication, but in Thy mercy, hear and grant it. Amen.\n\nO Virgin Mary, beloved daughter of God the Father!\nA: Pray to thy divine Son that faith in God may increase in me.\nO Holy Mother of God the Son!\nA: Pray to thy divine Son that hope in God may increase in me.\nO Virgin Mary, most beloved by the Holy Spirit!\nA: Pray to thy divine Son that love of God may increase in me.\nO Immaculate Mary, conceived without sin, refuge of sinners!\nA: Pray for us.\nO Holy Mary! I beseech thee this day that I may perform good works, overcome my faults and avoid sinful desires.\nA: Pray for us.\nO Holy Joseph! As thou didst protect the Child Jesus from dangers, protect me from spiritual and bodily harm.\nA: Pray for us.\nO my heavenly Guardian! By divine grace entrusted with my care, I beseech thee to guard me this day from the temptations of the devil and guide me in the path of virtue.\nA: Pray for us.\nO my guides and holy patrons! Like you, may I know, love and serve God in this world.\nA: Pray for us.\nO all ye saints! By the grace of God to see the Lord in heaven and praise Him, I beseech thee to help me.\nA: Pray for us.\nO Almighty God, our Father, Son and Holy Spirit! Bless and protect us.\nA: Amen."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50">
      <header className="bg-gradient-to-r from-amber-100 to-orange-100 border-b border-amber-200 py-8">
        <div className="max-w-3xl mx-auto px-6">
          <div className="flex items-center justify-between">
            <div>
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

      <main className="max-w-3xl mx-auto px-6 py-12">
        {selectedPrayer !== null ? (
          <div>
            <button
              onClick={() => setSelectedPrayer(null)}
              className="mb-8 px-4 py-2 bg-amber-700 hover:bg-amber-800 text-white rounded-lg font-semibold transition-colors"
            >
              ← {language === 'telugu' ? 'తిరిగి' : 'Back'}
            </button>
            <div className="mb-12 pb-12">
              <h2 className="text-4xl font-light text-amber-900 mb-2">
                {language === 'telugu' ? prayers[selectedPrayer].titleTe : prayers[selectedPrayer].titleEn}
              </h2>
              <p className="text-sm text-amber-600 mb-8">
                {language === 'telugu' ? prayers[selectedPrayer].subtitleTe : prayers[selectedPrayer].subtitleEn}
              </p>
              <p className="text-lg leading-relaxed text-amber-900 whitespace-pre-wrap">
                {language === 'telugu' ? prayers[selectedPrayer].contentTe : prayers[selectedPrayer].contentEn}
              </p>
            </div>
          </div>
        ) : (
          <>
            <h2 className="text-3xl font-light text-amber-900 mb-8 text-center">
              {language === 'telugu' ? 'జపములు' : 'Prayers'}
            </h2>
            <div className="space-y-3">
              {prayers.map((prayer, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedPrayer(index)}
                  className="w-full text-left p-4 bg-white border border-amber-200 hover:bg-amber-50 hover:border-amber-400 rounded-lg transition-all group"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-amber-900 group-hover:text-amber-700">
                        {language === 'telugu' ? prayer.titleTe : prayer.titleEn}
                      </h3>
                      <p className="text-sm text-amber-600">
                        {language === 'telugu' ? prayer.subtitleTe : prayer.subtitleEn}
                      </p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-amber-600 group-hover:text-amber-700 transition-transform" />
                  </div>
                </button>
              ))}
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
                      ప్రతిరోజు జపములు చేయడం ద్వారా మన ఆత్మ ధర్మమరియు నైతికతతో సంపర్కస్థితిలో ఉంటుంది మరియు జీవితపు కష్టములను ఆనందంతో భరించుకొనే శక్తిని పొందుతాము.
                    </p>
                  </>
                ) : (
                  <>
                    <p className="text-lg leading-relaxed text-amber-900 mb-6">
                      Prayers are an excellent way to purify the human soul. They guide our minds on the path of truth and make us strong and virtuous.
                    </p>
                    <p className="text-lg leading-relaxed text-amber-900">
                      By praying daily, we keep our soul in connection with dharma and ethics, and gain the strength to face life's difficulties with joy and peace.
                    </p>
                  </>
                )}
              </div>
            </section>
          </>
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
