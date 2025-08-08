import React, { useState, useEffect } from 'react';
import { Heart, Info, Users, Smartphone, User, MapPin } from 'lucide-react';
import FirebaseOtpLogin from './components/FirebaseOtpLogin';
import VoiceInput from './components/VoiceInput';
import SchemeCard from './components/SchemeCard';
import SchemeDetailModal from './components/SchemeDetailModal';
import UserProfile from './components/UserProfile';
import LanguageSelector from './components/LanguageSelector';
import { matchSchemes, getPopularSchemes, Scheme } from './utils/schemeMatching';

// ✅ Speak function for TTS output
const speak = (text: string, lang = "hi-IN") => {
  const synth = window.speechSynthesis;
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = lang;
  synth.speak(utter);
};

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<{ email?: string; phone?: string; name?: string } | null>(null);
  const [language, setLanguage] = useState<'en-US' | 'hi-IN' | 'te-IN' | 'ta-IN' | 'kn-IN' | 'ml-IN' | 'gu-IN' | 'bn-IN' | 'mr-IN'>('en-US');
  const [matchedSchemes, setMatchedSchemes] = useState<Scheme[]>([]);
  const [searchText, setSearchText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPopular, setShowPopular] = useState(true);
  const [selectedScheme, setSelectedScheme] = useState<Scheme | null>(null);
  const [showProfile, setShowProfile] = useState(false);
  const [savedSchemes, setSavedSchemes] = useState<Scheme[]>([]);
  const [showSavedSchemes, setShowSavedSchemes] = useState(false);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [stateFilter, setStateFilter] = useState<string>('All');

  // Available states for filtering
  const states = [
    'All',
    'Andhra Pradesh',
    'Telangana',
    'Kerala',
    'Tamil Nadu',
    'Karnataka',
    'Gujarat',
    'Maharashtra',
    'West Bengal'
  ];

  // Load saved schemes from localStorage on mount
  useEffect(() => {
    setMatchedSchemes(getPopularSchemes());
    const saved = localStorage.getItem('savedSchemes');
    if (saved) setSavedSchemes(JSON.parse(saved));
  }, []);

  // Persist saved schemes to localStorage
  useEffect(() => {
    localStorage.setItem('savedSchemes', JSON.stringify(savedSchemes));
  }, [savedSchemes]);

  // Carousel auto-advance
  useEffect(() => {
    const interval = setInterval(() => {
      setCarouselIndex((prev) => (prev + 1) % matchedSchemes.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [matchedSchemes.length]);

  const handleLogin = (userData: { email?: string; phone?: string; name?: string }) => {
    setUser(userData);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setUser(null);
    setIsLoggedIn(false);
    setShowProfile(false);
  };

  // ✅ Handles voice-to-scheme matching + TTS output
  const handleVoiceResult = (text: string) => {
    setSearchText(text);
    setIsLoading(true);
    setShowPopular(false);

    setTimeout(() => {
      const matched = matchSchemes(text, language, stateFilter);
      setMatchedSchemes(matched);

      if (matched.length > 0) {
        const names = matched.map((s, i) => `${i + 1}. ${s.name}`).join(". ");
        const voiceMessage = getVoiceResponse('foundSchemes', names);
        speak(voiceMessage, language);
      } else {
        const noMatchMsg = getVoiceResponse('noSchemes');
        speak(noMatchMsg, language);
      }

      setIsLoading(false);
    }, 1000);
  };

  const getVoiceResponse = (type: 'foundSchemes' | 'noSchemes', names?: string) => {
    switch (language) {
      case 'hi-IN': // Hindi
        return type === 'foundSchemes' 
          ? `आप इन योजनाओं के लिए पात्र हैं: ${names}` 
          : "कोई उपयुक्त योजना नहीं मिली";
      case 'te-IN': // Telugu
        return type === 'foundSchemes' 
          ? `మీరు ఈ పథకాలకు అర్హులు: ${names}` 
          : "ఏదైనా తగిన పథకం కనబడలేదు";
      case 'ta-IN': // Tamil
        return type === 'foundSchemes' 
          ? `நீங்கள் இந்த திட்டங்களுக்கு தகுதியானவர்: ${names}` 
          : "பொருந்தக்கூடிய திட்டம் எதுவும் கிடைக்கவில்லை";
      case 'kn-IN': // Kannada
        return type === 'foundSchemes' 
          ? `ನೀವು ಈ ಯೋಜನೆಗಳಿಗೆ ಅರ್ಹರಾಗಿದ್ದೀರಿ: ${names}` 
          : "ಯಾವುದೇ ಹೊಂದಾಣಿಕೆಯ ಯೋಜನೆ ಕಂಡುಬಂದಿಲ್ಲ";
      case 'ml-IN': // Malayalam
        return type === 'foundSchemes' 
          ? `നിങ്ങൾ ഈ സ്കീമുകൾക്ക് യോഗ്യരാണ്: ${names}` 
          : "ഒരു പൊരുത്തപ്പെടുന്ന സ്കീം കണ്ടെത്തിയില്ല";
      case 'gu-IN': // Gujarati
        return type === 'foundSchemes' 
          ? `તમે આ યોજનાઓ માટે પાત્ર છો: ${names}` 
          : "કોઈ યોગ્ય યોજના મળી નથી";
      case 'bn-IN': // Bengali
        return type === 'foundSchemes' 
          ? `আপনি এই স্কিমগুলির জন্য যোগ্য: ${names}` 
          : "কোনো মিল স্কিম পাওয়া যায়নি";
      case 'mr-IN': // Marathi
        return type === 'foundSchemes' 
          ? `तुम्ही या योजनांसाठी पात्र आहात: ${names}` 
          : "कोणतीही जुळणारी योजना सापडली नाही";
      default: // English
        return type === 'foundSchemes' 
          ? `You are eligible for the following schemes: ${names}` 
          : "No matching scheme found";
    }
  };

  const getWelcomeText = () => {
    switch (language) {
      case 'te-IN': // Telugu
        return {
          title: 'వాయిస్ టు హెల్ప్',
          subtitle: 'ప్రభుత్వ పథకాలను కనుగొనడానికి మీ అవసరాన్ని చెప్పండి',
          description: 'మీరు అర్హులైన ప్రభుత్వ యోజనలను కనుగొనడానికి మీ అవసరాన్ని తెలుగులో చెప్పండి',
        };
      case 'hi-IN': // Hindi
        return {
          title: 'वॉइस टू हेल्प',
          subtitle: 'सरकारी योजनाओं को खोजने के लिए अपनी आवश्यकता बताएं',
          description: 'अपनी पात्रता वाली सरकारी योजनाओं को खोजने के लिए अपनी आवश्यकता हिंदी में बताएं',
        };
      case 'ta-IN': // Tamil
        return {
          title: 'குரல் உதவி',
          subtitle: 'அரசு திட்டங்களைக் கண்டுபிடிக்க உங்கள் தேவையைச் சொல்லுங்கள்',
          description: 'நீங்கள் தகுதியுள்ள அரசு திட்டங்களைக் கண்டறிய உங்கள் தேவையைத் தமிழில் கூறுங்கள்',
        };
      case 'kn-IN': // Kannada
        return {
          title: 'ವಾಯ್ಸ್ ಟು ಹೆಲ್ಪ್',
          subtitle: 'ಸರ್ಕಾರಿ ಯೋಜನೆಗಳನ್ನು ಕಂಡುಹಿಡಿಯಲು ನಿಮ್ಮ ಅಗತ್ಯವನ್ನು ಹೇಳಿ',
          description: 'ನೀವು ಅರ್ಹರಾಗಿರುವ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳನ್ನು ಕಂಡುಹಿಡಿಯಲು ನಿಮ್ಮ ಅಗತ್ಯವನ್ನು ಕನ್ನಡದಲ್ಲಿ ಹೇಳಿ',
        };
      case 'ml-IN': // Malayalam
        return {
          title: 'വോയ്സ് ടു ഹെൽപ്പ്',
          subtitle: 'സർക്കാർ സ്കീമുകൾ കണ്ടെത്താൻ നിങ്ങളുടെ ആവശ്യം പറയുക',
          description: 'നിങ്ങൾക്ക് യോഗ്യതയുള്ള സർക്കാർ സ്കീമുകൾ കണ്ടെത്താൻ നിങ്ങളുടെ ആവശ്യം മലയാളത്തിൽ പറയുക',
        };
      case 'gu-IN': // Gujarati
        return {
          title: 'વોઇસ ટુ હેલ્પ',
          subtitle: 'સરકારી યોજનાઓ શોધવા માટે તમારી જરૂરિયાત જણાવો',
          description: 'તમે પાત્ર છો તે સરકારી યોજનાઓ શોધવા માટે તમારી જરૂરિયાત ગુજરાતીમાં જણાવો',
        };
      case 'bn-IN': // Bengali
        return {
          title: 'ভয়েস টু হেল্প',
          subtitle: 'সরকারি স্কিম খুঁজে পেতে আপনার প্রয়োজন বলুন',
          description: 'আপনি যে সরকারি স্কিমগুলির জন্য যোগ্য তা খুঁজে পেতে আপনার প্রয়োজন বাংলায় বলুন',
        };
      case 'mr-IN': // Marathi
        return {
          title: 'व्हॉइस टू हेल्प',
          subtitle: 'सरकारी योजना शोधण्यासाठी तुमची गरज सांगा',
          description: 'तुम्हाला पात्र असलेल्या सरकारी योजना शोधण्यासाठी तुमची गरज मराठीत सांगा',
        };
      default: // English
        return {
          title: 'Voice to Help',
          subtitle: 'Speak your need to discover government schemes',
          description: 'Tell us what you need in your language and discover government schemes you are eligible for',
        };
    }
  };

  const getUIText = (key: 'search' | 'viewPopular' | 'popularSchemes' | 'resultsFor' | 'matchingSchemes' | 'schemesFound' | 'noSchemes' | 'tryDifferent' | 'savedSchemes' | 'noSavedSchemes' | 'remove' | 'selectState') => {
    switch (language) {
      case 'te-IN': // Telugu
        return {
          search: 'వెతకండి',
          viewPopular: '← ప్రముఖ పథకాలు చూడండి',
          popularSchemes: 'ప్రముఖ ప్రభుత్వ పథకాలు',
          resultsFor: 'కోసం ఫలితాలు',
          matchingSchemes: 'మ్యాచింగ్ పథకాలు',
          schemesFound: 'పథకాలు దొరికాయి',
          noSchemes: 'పథకాలు దొరకలేదు',
          tryDifferent: 'దయచేసి వేరే పదాలతో ప్రయత్నించండి',
          savedSchemes: 'సేవ్ చేసిన పథకాలు',
          noSavedSchemes: 'సేవ్ చేసిన పథకాలు లేవు',
          remove: 'తొలగించు',
          selectState: 'రాష్ట్రం ఎంచుకోండి'
        }[key];
      case 'hi-IN': // Hindi
        return {
          search: 'खोजें',
          viewPopular: '← लोकप्रिय योजनाएं देखें',
          popularSchemes: 'लोकप्रिय सरकारी योजनाएं',
          resultsFor: 'के लिए परिणाम',
          matchingSchemes: 'मैचिंग योजनाएं',
          schemesFound: 'योजनाएं मिलीं',
          noSchemes: 'कोई योजना नहीं मिली',
          tryDifferent: 'कृपया अलग शब्दों के साथ प्रयास करें',
          savedSchemes: 'सहेजे गए योजनाएं',
          noSavedSchemes: 'कोई सहेजे गए योजना नहीं',
          remove: 'हटाएं',
          selectState: 'राज्य चुनें'
        }[key];
      case 'ta-IN': // Tamil
        return {
          search: 'தேடு',
          viewPopular: '← பிரபலமான திட்டங்களைப் பார்க்கவும்',
          popularSchemes: 'பிரபலமான அரசு திட்டங்கள்',
          resultsFor: 'க்கான முடிவுகள்',
          matchingSchemes: 'பொருந்தக்கூடிய திட்டங்கள்',
          schemesFound: 'திட்டங்கள் கிடைத்தன',
          noSchemes: 'திட்டங்கள் கிடைக்கவில்லை',
          tryDifferent: 'வேறு சொற்களை முயற்சிக்கவும்',
          savedSchemes: 'சேமிக்கப்பட்ட திட்டங்கள்',
          noSavedSchemes: 'சேமிக்கப்பட்ட திட்டங்கள் இல்லை',
          remove: 'அகற்று',
          selectState: 'மாநிலத்தைத் தேர்ந்தெடுக்கவும்'
        }[key];
      case 'kn-IN': // Kannada
        return {
          search: 'ಹುಡುಕಿ',
          viewPopular: '← ಜನಪ್ರಿಯ ಯೋಜನೆಗಳನ್ನು ವೀಕ್ಷಿಸಿ',
          popularSchemes: 'ಜನಪ್ರಿಯ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು',
          resultsFor: 'ಗಾಗಿ ಫಲಿತಾಂಶಗಳು',
          matchingSchemes: 'ಹೊಂದಾಣಿಕೆಯ ಯೋಜನೆಗಳು',
          schemesFound: 'ಯೋಜನೆಗಳು ಕಂಡುಬಂದಿವೆ',
          noSchemes: 'ಯಾವುದೇ ಯೋಜನೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ',
          tryDifferent: 'ದಯವಿಟ್ಟು ವಿಭಿನ್ನ ಪದಗಳನ್ನು ಪ್ರಯತ್ನಿಸಿ',
          savedSchemes: 'ಉಳಿಸಿದ ಯೋಜನೆಗಳು',
          noSavedSchemes: 'ಯಾವುದೇ ಉಳಿಸಿದ ಯೋಜನೆಗಳಿಲ್ಲ',
          remove: 'ತೆಗೆದುಹಾಕಿ',
          selectState: 'ರಾಜ್ಯವನ್ನು ಆಯ್ಕೆಮಾಡಿ'
        }[key];
      case 'ml-IN': // Malayalam
        return {
          search: 'തിരയുക',
          viewPopular: '← ജനപ്രിയ സ്കീമുകൾ കാണുക',
          popularSchemes: 'ജനപ്രിയ സർക്കാർ സ്കീമുകൾ',
          resultsFor: 'എന്നതിനുള്ള ഫലങ്ങൾ',
          matchingSchemes: 'പൊരുത്തപ്പെടുന്ന സ്കീമുകൾ',
          schemesFound: 'സ്കീമുകൾ കണ്ടെത്തി',
          noSchemes: 'സ്കീമുകൾ കണ്ടെത്തിയില്ല',
          tryDifferent: 'ദയവായി വ്യത്യസ്ത വാക്കുകൾ ഉപയോഗിക്കുക',
          savedSchemes: 'സംരക്ഷിച്ച സ്കീമുകൾ',
          noSavedSchemes: 'സംരക്ഷിച്ച സ്കീമുകൾ ഇല്ല',
          remove: 'നീക്കം ചെയ്യുക',
          selectState: 'സംസ്ഥാനം തിരഞ്ഞെടുക്കുക'
        }[key];
      case 'gu-IN': // Gujarati
        return {
          search: 'શોધો',
          viewPopular: '← લોકપ્રિય યોજનાઓ જુઓ',
          popularSchemes: 'લોકપ્રિય સરકારી યોજનાઓ',
          resultsFor: 'માટેના પરિણામો',
          matchingSchemes: 'મેળ ખાતી યોજનાઓ',
          schemesFound: 'યોજનાઓ મળી',
          noSchemes: 'કોઈ યોજના મળી નથી',
          tryDifferent: 'કૃપા કરીને અલગ શબ્દો વાપરો',
          savedSchemes: 'સાચવેલ યોજનાઓ',
          noSavedSchemes: 'કોઈ સાચવેલ યોજના નથી',
          remove: 'દૂર કરો',
          selectState: 'રાજ્ય પસંદ કરો'
        }[key];
      case 'bn-IN': // Bengali
        return {
          search: 'অনুসন্ধান করুন',
          viewPopular: '← জনপ্রিয় স্কিম দেখুন',
          popularSchemes: 'জনপ্রিয় সরকারি স্কিম',
          resultsFor: 'জন্য ফলাফল',
          matchingSchemes: 'ম্যাচিং স্কিম',
          schemesFound: 'স্কিম পাওয়া গেছে',
          noSchemes: 'কোন স্কিম পাওয়া যায়নি',
          tryDifferent: 'অনুগ্রহ করে বিভিন্ন শব্দ ব্যবহার করুন',
          savedSchemes: 'সংরক্ষিত স্কিম',
          noSavedSchemes: 'কোন সংরক্ষিত স্কিম নেই',
          remove: 'অপসারণ',
          selectState: 'রাজ্য নির্বাচন করুন'
        }[key];
      case 'mr-IN': // Marathi
        return {
          search: 'शोधा',
          viewPopular: '← लोकप्रिय योजना पहा',
          popularSchemes: 'लोकप्रिय सरकारी योजना',
          resultsFor: 'साठी निकाल',
          matchingSchemes: 'जुळणार्या योजना',
          schemesFound: 'योजना सापडल्या',
          noSchemes: 'कोणतीही योजना सापडली नाही',
          tryDifferent: 'कृपया वेगवेगळे शब्द वापरा',
          savedSchemes: 'जतन केलेली योजना',
          noSavedSchemes: 'जतन केलेली योजना नाही',
          remove: 'काढून टाका',
          selectState: 'राज्य निवडा'
        }[key];
      default: // English
        return {
          search: 'Search',
          viewPopular: '← View Popular Schemes',
          popularSchemes: 'Popular Government Schemes',
          resultsFor: 'Results for',
          matchingSchemes: 'Matching Schemes',
          schemesFound: 'schemes found',
          noSchemes: 'No schemes found',
          tryDifferent: 'Try using different words or phrases',
          savedSchemes: 'Saved Schemes',
          noSavedSchemes: 'No saved schemes yet',
          remove: 'Remove',
          selectState: 'Select State'
        }[key];
    }
  };

  const getPlaceholderText = () => {
    switch (language) {
      case 'te-IN': return 'లేదా ఇక్కడ టైప్ చేయండి...';
      case 'hi-IN': return 'या यहाँ टाइप करें...';
      case 'ta-IN': return 'அல்லது இங்கே தட்டச்சு செய்யவும்...';
      case 'kn-IN': return 'ಅಥವಾ ಇಲ್ಲಿ ಟೈಪ್ ಮಾಡಿ...';
      case 'ml-IN': return 'അല്ലെങ്കിൽ ഇവിടെ ടൈപ്പ് ചെയ്യുക...';
      case 'gu-IN': return 'અથવા અહીં ટાઇપ કરો...';
      case 'bn-IN': return 'অথবা এখানে টাইপ করুন...';
      case 'mr-IN': return 'किंवा इथे टाइप करा...';
      default: return 'Or type your need here...';
    }
  };

  const handleTextSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchText.trim()) return;

    setIsLoading(true);
    setShowPopular(false);

    setTimeout(() => {
      const matches = matchSchemes(searchText, language, stateFilter);
      setMatchedSchemes(matches);
      setIsLoading(false);
    }, 500);
  };

  const resetToPopular = () => {
    setMatchedSchemes(getPopularSchemes(stateFilter));
    setSearchText('');
    setShowPopular(true);
  };

  const handleViewDetails = (scheme: Scheme) => {
    setSelectedScheme(scheme);
  };

  const handleSaveScheme = (scheme: Scheme) => {
    if (!savedSchemes.find(s => s.id === scheme.id)) {
      setSavedSchemes([...savedSchemes, scheme]);
    }
  };

  const handleRemoveSavedScheme = (schemeId: string) => {
    setSavedSchemes(savedSchemes.filter(s => s.id !== schemeId));
  };

  // Filter schemes by category type (State/Central/Other/All)
  const getFilteredSchemes = () => {
    let filtered = matchedSchemes;
    
    // First filter by category
    if (categoryFilter !== 'All') {
      filtered = filtered.filter(s => (s as any).categoryType === categoryFilter);
    }
    
    // Then filter by state if not 'All'
    if (stateFilter !== 'All') {
      filtered = filtered.filter(s => 
        s.applicableStates.includes('All') || 
        s.applicableStates.includes(stateFilter)
      );
    }
    
    return filtered;
  };

  // For carousel, pick 3 schemes for side-by-side display
  const getCarouselSchemes = () => {
    const filtered = getFilteredSchemes();
    if (filtered.length <= 3) return filtered;
    const start = carouselIndex;
    return [0, 1, 2].map(i => filtered[(start + i) % filtered.length]);
  };

  // Handle state filter change
  const handleStateChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newState = e.target.value;
    setStateFilter(newState);
    
    if (showPopular) {
      setMatchedSchemes(getPopularSchemes(newState));
    } else if (searchText) {
      setIsLoading(true);
      setTimeout(() => {
        const matches = matchSchemes(searchText, language, newState);
        setMatchedSchemes(matches);
        setIsLoading(false);
      }, 500);
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-cover bg-center flex flex-col items-center justify-center" style={{ backgroundImage: "url('/images/INDIA.jpg')" }}>
        <FirebaseOtpLogin onLogin={handleLogin} />
      </div>
    );
  }

  const welcomeText = getWelcomeText();

  return (
    <div className="min-h-screen bg-cover bg-center" style={{ backgroundImage: "url('/images/INDIA.jpg')" }}>
     <header className="bg-white shadow-sm border-b border-gray-200">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-1">
        <img 
          src="/images/logo.png" 
          alt="Voice to Help Logo" 
          className="w-16 h-16 object-contain"
        />
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{welcomeText.title}</h1>
          <p className="text-sm text-gray-600">{welcomeText.subtitle}</p>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <LanguageSelector currentLanguage={language} onLanguageChange={setLanguage} />
        <button
          onClick={() => setShowProfile(!showProfile)}
          className="flex items-center gap-2 px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
        >
          <User className="w-5 h-5 text-gray-600" />
          <span className="hidden sm:inline text-sm text-gray-700">{user?.name}</span>
        </button>
      </div>
    </div>
  </div>
</header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex gap-8">
        <div className="flex-1">
          {/* Carousel for advertising schemes */}
          <div className="mb-8">
            <div className="flex gap-4 overflow-x-auto">
              {getCarouselSchemes().map((scheme) => (
                <div key={scheme.id} className="bg-gradient-to-r from-blue-200 to-blue-100 rounded-xl shadow p-6 min-w-[320px] flex-1 transition-all duration-500">
                  <h4 className="font-bold text-lg mb-2 text-blue-900">{scheme.name}</h4>
                  <p className="text-gray-700 mb-3">{scheme.description}</p>
                  <a href={scheme.applicationLink} target="_blank" rel="noopener noreferrer" className="text-blue-700 font-medium underline">
                    {getUIText('search')}
                  </a>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center mb-12">
            <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto leading-relaxed">
              {welcomeText.description}
            </p>

            <div className="bg-white rounded-2xl shadow-lg p-8 mb-8 max-w-2xl mx-auto">
              <VoiceInput onResult={handleVoiceResult} language={language} />
            </div>

            <div className="max-w-2xl mx-auto mb-8">
              <form onSubmit={handleTextSearch} className="flex gap-3">
                <input
                  type="text"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder={getPlaceholderText()}
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg"
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  {getUIText('search')}
                </button>
              </form>
            </div>

            {!showPopular && (
              <button
                onClick={resetToPopular}
                className="inline-flex items-center px-4 py-2 text-blue-600 hover:text-blue-700 font-medium"
              >
                {getUIText('viewPopular')}
              </button>
            )}
          </div>

          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                {showPopular
                  ? getUIText('popularSchemes')
                  : searchText
                  ? `"${searchText}" ${getUIText('resultsFor')}`
                  : getUIText('matchingSchemes')}
              </h2>
              <div className="flex gap-3 items-center">
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-gray-500" />
                  <select
                    className="border rounded px-2 py-1 text-sm"
                    value={stateFilter}
                    onChange={handleStateChange}
                  >
                    {states.map(state => (
                      <option key={state} value={state}>{state}</option>
                    ))}
                  </select>
                </div>
                <select
                  className="border rounded px-2 py-1 text-sm"
                  value={categoryFilter}
                  onChange={e => setCategoryFilter(e.target.value)}
                >
                  <option value="All">All</option>
                  <option value="Central">Central</option>
                  <option value="State">State</option>
                  <option value="Other">Other</option>
                </select>
                <button
                  className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600 text-sm font-medium"
                  onClick={() => setShowSavedSchemes(true)}
                >
                  {getUIText('savedSchemes')}
                </button>
              </div>
              {matchedSchemes.length > 0 && (
                <div className="text-sm text-gray-600">
                  {getFilteredSchemes().length} {getUIText('schemesFound')}
                </div>
              )}
            </div>

            {isLoading && (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                <p className="mt-4 text-gray-600">
                  {language === 'te-IN' ? 'పథకాలను వెతుకుతున్నాము...' :
                   language === 'hi-IN' ? 'योजनाओं की खोज की जा रही है...' :
                   language === 'ta-IN' ? 'திட்டங்களைத் தேடுகிறது...' :
                   language === 'kn-IN' ? 'ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಲಾಗುತ್ತಿದೆ...' :
                   language === 'ml-IN' ? 'സ്കീമുകൾ തിരയുന്നു...' :
                   language === 'gu-IN' ? 'યોજનાઓ શોધી રહ્યા છીએ...' :
                   language === 'bn-IN' ? 'স্কিম অনুসন্ধান করা হচ্ছে...' :
                   language === 'mr-IN' ? 'योजना शोधत आहे...' :
                   'Finding matching schemes...'}
                </p>
              </div>
            )}

            {!isLoading && getFilteredSchemes().length > 0 && (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {getFilteredSchemes().map((scheme) => (
                  <SchemeCard 
                    key={scheme.id} 
                    scheme={scheme} 
                    language={language} 
                    onViewDetails={handleViewDetails}
                    onSaveScheme={handleSaveScheme}
                  />
                ))}
              </div>
            )}

            {!isLoading && !showPopular && getFilteredSchemes().length === 0 && searchText && (
              <div className="text-center py-12 bg-gray-50 rounded-lg">
                <Info className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  {getUIText('noSchemes')}
                </h3>
                <p className="text-gray-600 mb-4">
                  {getUIText('tryDifferent')}
                </p>
                <button
                  onClick={resetToPopular}
                  className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  {getUIText('viewPopular')}
                </button>
              </div>
            )}
          </div>
        </div>

        {showProfile && (
          <div className="w-80 flex-shrink-0">
            <UserProfile 
              user={user!} 
              onLogout={handleLogout} 
              language={language}
            />
          </div>
        )}
      </main>

      {selectedScheme && (
        <SchemeDetailModal
          scheme={selectedScheme}
          language={language}
          isOpen={!!selectedScheme}
          onClose={() => setSelectedScheme(null)}
        />
      )}

      {/* Saved Schemes Modal/Section */}
      {showSavedSchemes && (
        <div className="fixed inset-0 bg-black bg-opacity-40 z-50 flex items-center justify-center">
          <div className="bg-white rounded-xl shadow-lg p-8 max-w-2xl w-full relative">
            <button className="absolute top-4 right-4 text-gray-500 hover:text-gray-800" onClick={() => setShowSavedSchemes(false)}>&times;</button>
            <h2 className="text-xl font-bold mb-4">{getUIText('savedSchemes')}</h2>
            {savedSchemes.length === 0 ? (
              <p className="text-gray-600">{getUIText('noSavedSchemes')}</p>
            ) : (
              <ul className="divide-y divide-gray-200">
                {savedSchemes.map(scheme => (
                  <li key={scheme.id} className="py-3 flex justify-between items-center">
                    <div>
                      <span className="font-medium">{scheme.name}</span>
                      <span className="ml-2 text-xs text-gray-500">({scheme.category})</span>
                    </div>
                    <button className="px-2 py-1 bg-red-500 text-white rounded text-xs" onClick={() => handleRemoveSavedScheme(scheme.id)}>
                      {getUIText('remove')}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="bg-blue-50 rounded-2xl p-8">
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div>
              <Smartphone className="w-8 h-8 text-blue-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-2">
                {language === 'te-IN' ? 'మాట్లాడండి' :
                 language === 'hi-IN' ? 'बोलें' :
                 language === 'ta-IN' ? 'பேசுங்கள்' :
                 language === 'kn-IN' ? 'ಮಾತನಾಡಿ' :
                 language === 'ml-IN' ? 'സംസാരിക്കുക' :
                 language === 'gu-IN' ? 'બોલો' :
                 language === 'bn-IN' ? 'কথা বলুন' :
                 language === 'mr-IN' ? 'बोला' :
                 'Speak Naturally'}
              </h3>
              <p className="text-sm text-gray-600">
                {language === 'te-IN' ? 'మీ భాషలో మీ అవసరాన్ని చెప్పండి' :
                 language === 'hi-IN' ? 'अपनी भाषा में अपनी आवश्यकता बताएं' :
                 language === 'ta-IN' ? 'உங்கள் தேவையை உங்கள் மொழியில் சொல்லுங்கள்' :
                 language === 'kn-IN' ? 'ನಿಮ್ಮ ಅಗತ್ಯವನ್ನು ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಹೇಳಿ' :
                 language === 'ml-IN' ? 'നിങ്ങളുടെ ആവശ്യം നിങ്ങളുടെ ഭാഷയിൽ പറയുക' :
                 language === 'gu-IN' ? 'તમારી જરૂરિયાત તમારી ભાષામાં જણાવો' :
                 language === 'bn-IN' ? 'আপনার প্রয়োজন আপনার ভাষায় বলুন' :
                 language === 'mr-IN' ? 'तुमची गरज तुमच्या भाषेत सांगा' :
                 'Tell us what you need in your language'}
              </p>
            </div>
            <div>
              <Users className="w-8 h-8 text-blue-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-2">
                {language === 'te-IN' ? 'మ్యాచింగ్ పథకాలు పొందండి' :
                 language === 'hi-IN' ? 'मैचिंग योजनाएं प्राप्त करें' :
                 language === 'ta-IN' ? 'பொருந்தக்கூடிய திட்டங்களைப் பெறவும்' :
                 language === 'kn-IN' ? 'ಹೊಂದಾಣಿಕೆಯ ಯೋಜನೆಗಳನ್ನು ಪಡೆಯಿರಿ' :
                 language === 'ml-IN' ? 'പൊരുത്തപ്പെടുന്ന സ്കീമുകൾ നേടുക' :
                 language === 'gu-IN' ? 'મેળ ખાતી યોજનાઓ મેળવો' :
                 language === 'bn-IN' ? 'ম্যাচিং স্কিম পান' :
                 language === 'mr-IN' ? 'जुळणार्या योजना मिळवा' :
                 'Get Matching Schemes'}
              </h3>
              <p className="text-sm text-gray-600">
                {language === 'te-IN' ? 'మీకు అనుకూలమైన ప్రభుత్వ పథకాలను కనుగొనండి' :
                 language === 'hi-IN' ? 'अपने लिए उपयुक्त सरकारी योजनाओं को खोजें' :
                 language === 'ta-IN' ? 'உங்களுக்கு ஏற்ற அரசு திட்டங்களைக் கண்டறியவும்' :
                 language === 'kn-IN' ? 'ನಿಮಗೆ ಸೂಕ್ತವಾದ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ' :
                 language === 'ml-IN' ? 'നിങ്ങൾക്ക് അനുയോജ്യമായ സർക്കാർ സ്കീമുകൾ കണ്ടെത്തുക' :
                 language === 'gu-IN' ? 'તમારા માટે યોગ્ય સરકારી યોજનાઓ શોધો' :
                 language === 'bn-IN' ? 'আপনার জন্য উপযুক্ত সরকারি স্কিম খুঁজুন' :
                 language === 'mr-IN' ? 'तुमच्यासाठी योग्य सरकारी योजना शोधा' :
                 'Discover government schemes suitable for you'}
              </p>
            </div>
            <div>
              <Heart className="w-8 h-8 text-blue-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-2">
                {language === 'te-IN' ? 'తక్షణ సహాయం పొందండి' :
                 language === 'hi-IN' ? 'तुरंत सहायता प्राप्त करें' :
                 language === 'ta-IN' ? 'உடனடி உதவி பெறவும்' :
                 language === 'kn-IN' ? 'ತ್ವರಿತ ಸಹಾಯ ಪಡೆಯಿರಿ' :
                 language === 'ml-IN' ? 'ദ്രുത സഹായം നേടുക' :
                 language === 'gu-IN' ? 'ઝડપી મદદ મેળવો' :
                 language === 'bn-IN' ? 'তাৎক্ষণিক সাহায্য পান' :
                 language === 'mr-IN' ? 'त्वरित मदत मिळवा' :
                 'Get Instant Help'}
              </h3>
              <p className="text-sm text-gray-600">
                {language === 'te-IN' ? 'దరఖాస్తు లింక్‌లు మరియు సంప్రదింపు వివరాలను పొందండి' :
                 language === 'hi-IN' ? 'आवेदन लिंक और संपर्क विवरण प्राप्त करें' :
                 language === 'ta-IN' ? 'விண்ணப்ப இணைப்புகள் மற்றும் தொடர்பு விவரங்களைப் பெறவும்' :
                 language === 'kn-IN' ? 'ಅರ್ಜಿ ಲಿಂಕ್ಗಳು ಮತ್ತು ಸಂಪರ್ಕ ವಿವರಗಳನ್ನು ಪಡೆಯಿರಿ' :
                 language === 'ml-IN' ? 'അപേക്ഷ ലിങ്കുകളും കോൺടാക്ട് വിശദാംശങ്ങളും നേടുക' :
                 language === 'gu-IN' ? 'અરજી લિંક્સ અને સંપર્ક વિગતો મેળવો' :
                 language === 'bn-IN' ? 'আবেদন লিঙ্ক এবং যোগাযোগের বিবরণ পান' :
                 language === 'mr-IN' ? 'अर्ज दुवे आणि संपर्क तपशील मिळवा' :
                 'Get application links and contact details'}
              </p>
            </div>
          </div>
        </div>
      </div>

      <footer className="bg-gray-900 text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">
            {language === 'te-IN' ? 'ప్రభుత్వ పథకాలను సులభంగా కనుగొనడంలో సహాయపడుతోంది' :
             language === 'hi-IN' ? 'सरकारी योजनाओं को आसानी से खोजने में मदद करना' :
             language === 'ta-IN' ? 'அரசு திட்டங்களை எளிதாகக் கண்டறிய உதவுகிறது' :
             language === 'kn-IN' ? 'ಸರ್ಕಾರಿ ಯೋಜನೆಗಳನ್ನು ಸುಲಭವಾಗಿ ಕಂಡುಹಿಡಿಯಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ' :
             language === 'ml-IN' ? 'സർക്കാർ സ്കീമുകൾ എളുപ്പത്തിൽ കണ്ടെത്താൻ സഹായിക്കുന്നു' :
             language === 'gu-IN' ? 'સરકારી યોજનાઓ સરળતાથી શોધવામાં મદદ કરે છે' :
             language === 'bn-IN' ? 'সরকারি স্কিম সহজে খুঁজে পেতে সাহায্য করছে' :
             language === 'mr-IN' ? 'सरकारी योजना सहजपणे शोधण्यास मदत करत आहे' :
             'Helping you discover government schemes easily'}
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Voice to Help • Made with ❤️ for rural communities
          </p>
        </div>
      </footer>
    </div>
  );
} 