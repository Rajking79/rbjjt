import sarnathImg from '../assets/places/sarnath.png';
import bodhgayaImg from '../assets/places/bodhgaya.png';
import lumbiniImg from '../assets/places/lumbini.png';
import kushinagarImg from '../assets/places/kushinagar.png';
import shravastiImg from '../assets/places/shravasti.png';
import vaishaliImg from '../assets/places/vaishali.png';
import rajgirImg from '../assets/places/rajgir.png';
import sankisaImg from '../assets/places/sankisa.png';
import myanmarImg from '../assets/places/myanmar-vipassana.png';

/**
 * Synchronized Sacred Places & Buddha Thoughts
 * - First slide always highlights Trust & Rishipattan Sarnath
 * - Subsequent slides showcase sacred historical places in uniform transparent storybook style
 * - Burmese sacred term appears ONLY under the image caption
 */
export const BUDDHA_PLACE_SLIDES = [
  {
    id: 'sarnath-opening',
    placeBadge: 'राष्ट्रीय बौद्ध जन जागरण ट्रस्ट • ऋषिपत्तन, सारनाथ',
    headline: 'सारनाथ की पावन भूमि से करुणा, शील और धम्म का आलोक',
    thought:
      'तथागत भगवान बुद्ध ने सारनाथ के शांत मृगदाव वन से विश्व कल्याण का प्रथम संदेश दिया। अति से बचकर मध्यम मार्ग अपनाना तथा मैत्री, सत्य और सदाचार में जीवन जीना ही प्रबुद्ध मार्ग है।',
    source: 'स्रोत: धम्मचक्कप्पवत्तन सुत्त • प्रथम धर्मचक्र प्रवर्तन स्थली, सारनाथ',
    sceneTitle: 'पावन सारनाथ (ऋषिपत्तन, वाराणसी)',
    burmeseWord: 'ဓမ္မ (धम्म)',
    image: sarnathImg,
  },
  {
    id: 'bodhgaya-sambohi',
    placeBadge: 'पावन सम्बोधि स्थली • बोधगया (बिहार)',
    headline: 'अपने भीतर के दीपक स्वयं बनो',
    thought:
      'जैसे बोधि वृक्ष की छाया में सूर्य अपने प्रकाश से चमकता है, वैसे ही बाहर सहारा खोजने के बजाय अपने ही अंतर्मन के सत्य, समाधि और शांति का आश्रय लेना ही सच्ची जागृति है।',
    source: 'स्रोत: महापरिनिब्बान सुत्त • पावन महाबोधि वृक्ष, बोधगया',
    sceneTitle: 'महाबोधि स्थली, बोधगया',
    burmeseWord: 'အတ္တဒီပ (अप्प दीपो भव)',
    image: bodhgayaImg,
  },
  {
    id: 'lumbini-sati',
    placeBadge: 'पावन जन्म स्थली • लुम्बिनी उपवन (नेपाल)',
    headline: 'वर्तमान क्षण ही जीवन का एकमात्र सत्य है',
    thought:
      'अतीत बीत चुका है और भविष्य अभी आया नहीं। जो व्यक्ति प्रत्येक श्वास और प्रत्येक कदम में पूर्ण सजग रहता है, उसका जीवन स्वयं शांति और ध्यान बन जाता है।',
    source: 'स्रोत: महासतिपट्ठान सुत्त • लुम्बिनी उपवन',
    sceneTitle: 'लुम्बिनी उपवन — पावन जन्म स्थली',
    burmeseWord: 'သတိ (सति • जागरूकता)',
    image: lumbiniImg,
  },
  {
    id: 'shravasti-metta',
    placeBadge: 'जेतवन विहार • श्रावस्ती (उत्तर प्रदेश)',
    headline: 'निर्मल कमल की भाँति संसार में रहकर भी शांत रहो',
    thought:
      'जैसे कमल जल में जन्म लेकर भी जल की बूँद से स्वच्छ रहता है, वैसे ही प्रबुद्ध व्यक्ति राग-द्वेष के बीच रहकर भी अपने चित्त को शांत, निर्मल और मैत्रीपूर्ण रखता है।',
    source: 'स्रोत: करणीय मेत्ता सुत्त • जेतवन विहार, श्रावस्ती',
    sceneTitle: 'जेतवन विहार, श्रावस्ती',
    burmeseWord: 'မေတ္တာ (मेत्ता • मैत्री)',
    image: shravastiImg,
  },
  {
    id: 'kushinagar-nibbana',
    placeBadge: 'महापरिनिर्वाण स्थली • कुशीनगर',
    headline: 'प्रत्येक सांस एक नया अवसर है, इसे सजग होकर जिएँ',
    thought:
      'बिना पछतावे और बिना चिंता के वर्तमान में विश्राम करना तथा सजगता से अपना कल्याण साधना ही तथागत बुद्ध की अंतिम और सबसे अमूल्य शिक्षा है।',
    source: 'स्रोत: महापरिनिब्बान सुत्त • शाल वन, कुशीनगर',
    sceneTitle: 'महापरिनिर्वाण स्थली, कुशीनगर',
    burmeseWord: 'အပ္ပမာဒ (अप्रमाद)',
    image: kushinagarImg,
  },
  {
    id: 'vaishali-ahimsa',
    placeBadge: 'पावन धम्म स्थली • वैशाली (बिहार)',
    headline: 'वैर से वैर कभी शांत नहीं होता, केवल प्रेम से शांत होता है',
    thought:
      'आग को आग से नहीं, शीतल जल से बुझाया जाता है। क्रोध का उत्तर करुणा से और कटुता का उत्तर क्षमा से देना ही सनातन धम्म का शाश्वत नियम है।',
    source: 'स्रोत: धम्मपद (गाथा ५) • कोल्हुआ स्तूप व अशोक स्तंभ, वैशाली',
    sceneTitle: 'पावन वैशाली व अशोक स्तंभ',
    burmeseWord: 'ကရုဏာ (करुणा)',
    image: vaishaliImg,
  },
  {
    id: 'rajgir-samadhi',
    placeBadge: 'गृद्धकूट पर्वत • राजगीर (बिहार)',
    headline: 'हजारों व्यर्थ शब्दों से एक शांत शब्द श्रेष्ठ है',
    thought:
      'पर्वत की शिला की तरह अडिग मन न तो निंदा से विचलित होता है और न ही प्रशंसा से फूलता है। भीतर की स्थिरता ही परम शांति की जननी है।',
    source: 'स्रोत: धम्मपद • गृद्धकूट शिखर एवं विश्व शांति स्तूप, राजगीर',
    sceneTitle: 'गृद्धकूट पर्वत व शांति स्तूप, राजगीर',
    burmeseWord: 'သမာဓိ (समाधि)',
    image: rajgirImg,
  },
  {
    id: 'sankisa-sila',
    placeBadge: 'पावन अवतरण व कपिलवस्तु स्थली • संकिसा',
    headline: 'शुद्ध आचरण ही मन की निर्मलता की जड़ है',
    thought:
      'सब पाप कर्मों से दूर रहना, कुशल कर्मों का संचय करना और अपने चित्त को निर्मल बनाए रखना — यही समस्त बुद्धों की मूल शिक्षा है।',
    source: 'स्रोत: धम्मपद (गाथा १८३) • संकिसा एवं कपिलवस्तु',
    sceneTitle: 'पावन संकिसा एवं कपिलवस्तु',
    burmeseWord: 'သီလ (शील)',
    image: sankisaImg,
  },
  {
    id: 'myanmar-vipassana',
    placeBadge: 'थेरवाद विपश्यना परंपरा • सनातन धम्म पथ',
    headline: 'बाहर नहीं, अपने भीतर झाँकने से सत्य प्रकट होता है',
    thought:
      'शांत सरोवर का जल जब स्थिर होता है तो उसमें आकाश साफ दिखाई देता है। ठीक वैसे ही चंचल विचारों के थमने पर विपश्यना की निर्मल दृष्टि जागती है।',
    source: 'स्रोत: त्रिपिटक • थेरवाद विपश्यना साधना परंपरा',
    sceneTitle: 'विपश्यना धम्म सरोवर व स्वर्ण स्तूप',
    burmeseWord: 'ဝိပဿနာ (विपश्यना)',
    image: myanmarImg,
  },
  {
    id: 'sarnath-sila-deer',
    placeBadge: 'मृगदाव वन • ऋषिपत्तन, सारनाथ',
    headline: 'जहाँ अहिंसा और मैत्री होती है, वहाँ निर्भयता बसती है',
    thought:
      'जैसे सारनाथ के मृगदाव में वन के मृग भी निश्चिंत होकर पास बैठते हैं, वैसे ही वाणी और कर्म की पवित्रता से हर प्राणी के भीतर विश्वास और शांति जन्म लेती है।',
    source: 'स्रोत: सारनाथ धर्मचक्र स्थली • ऋषिपत्तन',
    sceneTitle: 'मृगदाव उद्यान, सारनाथ',
    burmeseWord: 'အဟိံသာ (अहिंसा)',
    image: sarnathImg,
  },
  {
    id: 'bodhgaya-panna',
    placeBadge: 'निरंजना तट • बोधगया',
    headline: 'मौन की गहराई में ही प्रज्ञा का दीपक जलता है',
    thought:
      'व्यर्थ के कोलाहल को विश्राम देकर जब हम मौन में लौटते हैं, तब स्पष्ट दिखता है कि क्या स्थायी है और क्या परिवर्तनशील। यही भीतर की प्रज्ञा है।',
    source: 'स्रोत: धम्मपद • निरंजना नदी तट, बोधगया',
    sceneTitle: 'बोधि छाया, बोधगया',
    burmeseWord: 'ပညာ (प्रज्ञा)',
    image: bodhgayaImg,
  },
  {
    id: 'kushinagar-anicca',
    placeBadge: 'अंतिम उपदेश स्थली • कुशीनगर',
    headline: 'परिवर्तन को सहज स्वीकारना ही सच्चा संतोष है',
    thought:
      'हर निर्मित वस्तु परिवर्तनशील है — सुख-दुख के बदलते क्षणों को साक्षी भाव से स्वीकार कर समता में बने रहना ही जीवन की सबसे बड़ी शांति है।',
    source: 'स्रोत: महापरिनिब्बान सुत्त • कुशीनगर',
    sceneTitle: 'शाल वन शांति, कुशीनगर',
    burmeseWord: 'အနိစ္စ (अनिच्चा)',
    image: kushinagarImg,
  },
];

/**
 * Always begins with Trust & Sarnath on Slide 1, then rotates subsequent sacred places
 * cleanly so every load starts centered on Sarnath and transitions smoothly.
 */
export function buildSacredPlacesQueue() {
  const firstSlide = BUDDHA_PLACE_SLIDES[0];
  const rest = BUDDHA_PLACE_SLIDES.slice(1);
  return [firstSlide, ...rest];
}
