// Unified Trust A4 Book Edition — राष्ट्रीय बौद्ध जन जागरण ट्रस्ट (Reg. No. 069/16 • सारनाथ, वाराणसी)
// Combines complete Pali & stanza Hindi texts from "पालि-सुत्त-समुच्चयो" (45 sections)
// with treasured Hindi devotionals & Paritrana sutras, complete with English/Roman Pali search titles.

import { PARITRANA_CHAPTERS_PART1 } from './paritranaBookPart1';
import { PARITRANA_CHAPTERS_PART2 } from './paritranaBookPart2';
import { PARITRANA_CHAPTERS_PART3 } from './paritranaBookPart3';

export const PARITRANA_BOOK_META = {
  trustName: 'राष्ट्रीय बौद्ध जन जागरण ट्रस्ट',
  trustBadge: 'Reg. No. 069/16 • सारनाथ, वाराणसी',
  title: 'श्रद्धावानों का सुरक्षा कवच',
  subtitle: 'महापरित्राण एवं पालि-सुत्त संग्रह',
  romanSubtitle: 'Mahaparitrana & Pali-Sutta Sangraha (Bilingual Trust Edition)',
  editionNote: 'मूल पालि पाठ, सरल हिन्दी भावार्थ व अंग्रेजी-पालि खोज नामों सहित सचित्र ट्रस्ट संस्करण',
  mangalacharanPali: `ब्रह्मिन्द-देविन्द-नरिन्द-राजं
बोधि-सुबोधि-करुणा-गुणग्गं ।
पञ्ञा-पदीपज्जलितं जलन्तं
वन्दामि बुद्धं भव-पार-तिण्णं ॥`,
  mangalacharanHindi: `जो ब्रह्माधिपति, देवाधिपति और नरेन्द्राधिपतियों में श्रेष्ठ हैं, जो जगत् में उत्तम बोधि-लाभ किये हुए और करुणा-गुण के पुंज-स्वरूप हैं, प्रज्ञा रूपी प्रदीप को प्रज्वलित करके स्वयं भी प्रकाशित हो चुके तथा भव रूपी संसार-सागर के पार जा चुके (निब्बान-प्राप्त) भगवान् बुद्ध को मैं वन्दन करता हूँ ।`,
  khamayachanaPali: `॥ नमो तस्स भगवतो अरहतो सम्मासम्बुद्धस्स ॥ (३ बार)

ओकास, वन्दामि भन्ते, द्वारत्तयेन मया कतं
सब्बं अपराधं खमतु, मे भन्ते ॥ (३ बार)`,
  khamayachanaHindi: `उन भगवान् अर्हत् सम्यक्सम्बुद्ध को नमस्कार है । (३ बार)

मुझे अवकाश दीजिए भन्ते! तीन द्वारों (मन, वचन, कर्म) से मेरे द्वारा जो अपराध हुए होंगे, उन सबको क्षमा कीजिए, भन्ते । (३ बार)`,
  closingQuotePali: '“ धम्मो हवे रक्खति धम्मचारी ”',
  closingQuoteHindi: 'धर्म ही रक्षा करता है धर्म पे चलने वालों की । — भगवान बुद्ध',
};

export const PARITRANA_CHAPTERS = [
  ...PARITRANA_CHAPTERS_PART1,
  ...PARITRANA_CHAPTERS_PART2,
  ...PARITRANA_CHAPTERS_PART3,
];

export const PARITRANA_CATEGORIES = [
  { id: 'all', label: `संपूर्ण ग्रन्थ (${PARITRANA_CHAPTERS.length})` },
  { id: 'daily', label: 'वंदना, शील व अष्टपूजा' },
  { id: 'sutta', label: 'महापरित्राण व प्रमुख सुत्त' },
  { id: 'blessing', label: 'मैत्री, मंगल, क्षमा व काव्य' },
];
