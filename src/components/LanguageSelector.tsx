import React from 'react';
import { Globe } from 'lucide-react';

interface LanguageSelectorProps {
  currentLanguage: string;
  onLanguageChange: (language: string) => void;
}

const languages = [
  { code: 'en-US', native: 'English' },
  { code: 'hi-IN', native: 'हिन्दी' },
  { code: 'te-IN', native: 'తెలుగు' },
  { code: 'ta-IN', native: 'தமிழ்' },
  { code: 'ml-IN', native: 'മലയാളം' },
  { code: 'bn-IN', native: 'বাংলা' },
  { code: 'mr-IN', native: 'मराठी' },
  { code: 'kn-IN', native: 'ಕನ್ನಡ' },
  { code: 'gu-IN', native: 'ગુજરાતી' },
];

const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  currentLanguage,
  onLanguageChange,
}) => {
  return (
    <div className="flex items-center gap-2 absolute top-4 right-4">
      <Globe className="w-5 h-5 text-white" />
      <select
        value={currentLanguage}
        onChange={(e) => onLanguageChange(e.target.value)}
        className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      >
        {languages.map((lang) => (
          <option key={lang.code} value={lang.code}>
            {lang.native}
          </option>
        ))}
      </select>
    </div>
  );
};

export default LanguageSelector;
