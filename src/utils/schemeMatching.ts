import schemesData from '../data/schemes.json';
import { Scheme } from '../types';

export type { Scheme };

export const schemes = schemesData.schemes;

// Predefined category keywords for all supported languages
const CATEGORY_KEYWORDS = {
  agriculture: [
    // English
    'farm', 'crop', 'kisan', 'farmer', 'agriculture', 
    // Hindi & Telugu
    'रैत', 'रैता', 'రైతు', 'खेत', 'పంట', 'कृषि',
    // Tamil
    'விவசாயி', 'பண்ணை', 'பயிர்', 'வயல்', 'உழவர்',
    // Kannada
    'ರೈತ', 'ಬೆಳೆ', 'ಕೃಷಿ', 'ಭೂಮಿ', 'ತೋಟ',
    // Gujarati
    'ખેડૂત', 'ફાર્મ', 'કૃષિ', 'ખેતર', 'શેતખરાબ',
    // Marathi
    'शेतकरी', 'पीक', 'शेती', 'जमीन', 'बागायत',
    // Malayalam
    'കർഷകൻ', 'ഫാം', 'വിള', 'വയൽ', 'കൃഷി',
    // Bengali
    'কৃষক', 'ফসল', 'চাষ', 'জমি', 'খামার'
  ],
  business: [
    // English
    'business', 'loan', 'money', 'finance', 'enterprise',
    // Hindi & Telugu
    'व्यापार', 'వ్యాపారం', 'रुपया', 'డబ్బు', 'उद्योग',
    // Tamil
    'வணிகம்', 'கடன்', 'பணம்', 'நிதி', 'தொழில்',
    // Kannada
    'ವ್ಯವಹಾರ', 'ಸಾಲ', 'ಹಣ', 'ಹೂಡಿಕೆ', 'ವಾಣಿಜ್ಯ',
    // Gujarati
    'વ્યવસાય', 'લોન', 'પૈસા', 'ફાઇનાન્સ', 'ધંધો',
    // Marathi
    'व्यवसाय', 'कर्ज', 'पैसा', 'उद्योग', 'वित्त',
    // Malayalam
    'ബിസിനസ്', 'ലോൺ', 'പണം', 'ധനകാര്യം', 'വ്യാപാരം',
    // Bengali
    'ব্যবসা', 'ঋণ', 'টাকা', 'অর্থ', 'শিল্প'
  ],
  health: [
    // English
    'health', 'medical', 'doctor', 'hospital', 'medicine',
    // Hindi & Telugu
    'स्वास्थ्य', 'ఆరోగ్యం', 'వైద్యుడు', 'దవాఖానా', 'आरोग्य',
    // Tamil
    'ஆரோக்கியம்', 'மருத்துவம்', 'டாக்டர்', 'மருத்துவமனை', 'மருந்து',
    // Kannada
    'ಆರೋಗ್ಯ', 'ವೈದ್ಯಕೀಯ', 'ವೈದ್ಯ', 'ಆಸ್ಪತ್ರೆ', 'ಔಷಧ',
    // Gujarati
    'આરોગ્ય', 'મેડિકલ', 'ડોક્ટર', 'હોસ્પિટલ', 'દવા',
    // Marathi
    'आरोग्य', 'वैद्यकीय', 'डॉक्टर', 'रुग्णालय', 'औषध',
    // Malayalam
    'ആരോഗ്യം', 'മെഡിക്കൽ', 'ഡോക്ടർ', 'ആശുപത്രി', 'മരുന്ന്',
    // Bengali
    'স্বাস্থ্য', 'চিকিৎসা', 'ডাক্তার', 'হাসপাতাল', 'ঔষধ'
  ],
  education: [
    // English
    'education', 'school', 'study', 'children', 'student',
    // Hindi & Telugu
    'शिक्षा', 'చదువు', 'పిల్లలు', 'విద్య', 'विद्यार्थी',
    // Tamil
    'கல்வி', 'பள்ளி', 'படிப்பு', 'மாணவர்', 'குழந்தைகள்',
    // Kannada
    'ಶಿಕ್ಷಣ', 'ಶಾಲೆ', 'ಅಧ್ಯಯನ', 'ವಿದ್ಯಾರ್ಥಿ', 'ಮಕ್ಕಳು',
    // Gujarati
    'શિક્ષણ', 'શાળા', 'અભ્યાસ', 'વિદ્યાર્થી', 'બાળકો',
    // Marathi
    'शिक्षण', 'शाळा', 'अभ्यास', 'विद्यार्थी', 'मुले',
    // Malayalam
    'വിദ്യാഭ്യാസം', 'സ്കൂൾ', 'പഠനം', 'വിദ്യാർത്ഥി', 'കുട്ടികൾ',
    // Bengali
    'শিক্ষা', 'স্কুল', 'পড়াশোনা', 'ছাত্র', 'শিশু'
  ],
  housing: [
    // English
    'house', 'home', 'construction', 'building', 'residence',
    // Hindi & Telugu
    'घर', 'ఇల్లు', 'నిర్మాణం', 'भवन', 'గృహం',
    // Tamil
    'வீடு', 'கட்டிடம்', 'வசிப்பிடம்', 'மனை', 'குடியிருப்பு',
    // Kannada
    'ಮನೆ', 'ನಿರ್ಮಾಣ', 'ಕಟ್ಟಡ', 'ನಿವಾಸ', 'ಗೃಹ',
    // Gujarati
    'ઘર', 'બાંધકામ', 'ઇમારત', 'નિવાસ', 'ગૃહ',
    // Marathi
    'घर', 'बांधकाम', 'इमारत', 'निवास', 'गृहनिर्माण',
    // Malayalam
    'വീട്', 'നിർമ്മാണം', 'കെട്ടിടം', 'വാസസ്ഥലം', 'ഗൃഹം',
    // Bengali
    'বাড়ি', 'নির্মাণ', 'ভবন', 'বাসস্থান', 'গৃহ'
  ]
} as const;

export const matchSchemes = (input: string): Scheme[] => {
  if (!input.trim()) return [];

  const normalizedInput = input.toLowerCase().trim();
  const words = normalizedInput.split(/\s+/);
  
  const matchedSchemes = schemes.map(scheme => {
    let score = 0;
    
    // Check scheme keywords first
    scheme.keywords.forEach(keyword => {
      const normalizedKeyword = keyword.toLowerCase();
      
      if (words.includes(normalizedKeyword)) {
        score += 10; // Exact match
      } 
      else if (normalizedInput.includes(normalizedKeyword)) {
        score += 5; // Partial match
      }
      else if (words.some(word => 
        word.length > 2 && 
        normalizedKeyword.includes(word)
      )) {
        score += 2; // Contains match
      }
    });
    
    // Check category keywords
    const schemeCategory = scheme.category.toLowerCase();
    for (const [category, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
      if (schemeCategory.includes(category)) {
        for (const keyword of keywords) {
          if (normalizedInput.includes(keyword)) {
            score += 3;
            break; // Only count one match per category
          }
        }
      }
    }
    
    return { scheme, score };
  })
  .filter(item => item.score > 0)
  .sort((a, b) => b.score - a.score)
  .map(item => item.scheme);

  return matchedSchemes.slice(0, 5);
};

export const getPopularSchemes = (): Scheme[] => {
  const popularIds = new Set([
    'pm-kisan', 
    'mudra-yojana', 
    'ayushman-bharat', 
    'mid-day-meal', 
    'housing-scheme'
  ]);
  
  return schemes.filter(scheme => popularIds.has(scheme.id));
};