import React from 'react';
import { ExternalLink, Phone, User, CreditCard, Heart, GraduationCap, Home, Wheat, Info, Bookmark } from 'lucide-react';

interface Scheme {
  id: string;
  name: string;
  nameHindi: string;
  nameTelugu: string;
  nameTamil: string;
  nameKannada: string;
  nameMalayalam: string;
  nameGujarati: string;
  nameBengali: string;
  nameMarathi: string;
  category: string;
  description: string;
  descriptionHindi: string;
  descriptionTelugu: string;
  descriptionTamil: string;
  descriptionKannada: string;
  descriptionMalayalam: string;
  descriptionGujarati: string;
  descriptionBengali: string;
  descriptionMarathi: string;
  keywords: string[];
  eligibility: string;
  eligibilityHindi: string;
  eligibilityTelugu: string;
  eligibilityTamil: string;
  eligibilityKannada: string;
  eligibilityMalayalam: string;
  eligibilityGujarati: string;
  eligibilityBengali: string;
  eligibilityMarathi: string;
  benefits: string;
  benefitsHindi: string;
  benefitsTelugu: string;
  benefitsTamil: string;
  benefitsKannada: string;
  benefitsMalayalam: string;
  benefitsGujarati: string;
  benefitsBengali: string;
  benefitsMarathi: string;
  applicationLink: string;
  contactNumber: string;
}

interface SchemeCardProps {
  scheme: Scheme;
  language: string;
  onViewDetails: (scheme: Scheme) => void;
  onSaveScheme?: (scheme: Scheme) => void;
}

const categoryIcons = {
  Agriculture: Wheat,
  Business: CreditCard,
  Education: GraduationCap,
  Health: Heart,
  Savings: User,
  Pension: User,
  Housing: Home,
};

const SchemeCard: React.FC<SchemeCardProps> = ({ scheme, language, onViewDetails, onSaveScheme }) => {
  const IconComponent = categoryIcons[scheme.category as keyof typeof categoryIcons] || User;
  
  const getName = () => {
    switch (language) {
      case 'te-IN': return scheme.nameTelugu;
      case 'hi-IN': return scheme.nameHindi;
      case 'ta-IN': return scheme.nameTamil;
      case 'kn-IN': return scheme.nameKannada;
      case 'ml-IN': return scheme.nameMalayalam;
      case 'gu-IN': return scheme.nameGujarati;
      case 'bn-IN': return scheme.nameBengali;
      case 'mr-IN': return scheme.nameMarathi;
      default: return scheme.name;
    }
  };

  const getDescription = () => {
    switch (language) {
      case 'te-IN': return scheme.descriptionTelugu;
      case 'hi-IN': return scheme.descriptionHindi;
      case 'ta-IN': return scheme.descriptionTamil;
      case 'kn-IN': return scheme.descriptionKannada;
      case 'ml-IN': return scheme.descriptionMalayalam;
      case 'gu-IN': return scheme.descriptionGujarati;
      case 'bn-IN': return scheme.descriptionBengali;
      case 'mr-IN': return scheme.descriptionMarathi;
      default: return scheme.description;
    }
  };

  const getEligibility = () => {
    switch (language) {
      case 'te-IN': return scheme.eligibilityTelugu;
      case 'hi-IN': return scheme.eligibilityHindi;
      case 'ta-IN': return scheme.eligibilityTamil;
      case 'kn-IN': return scheme.eligibilityKannada;
      case 'ml-IN': return scheme.eligibilityMalayalam;
      case 'gu-IN': return scheme.eligibilityGujarati;
      case 'bn-IN': return scheme.eligibilityBengali;
      case 'mr-IN': return scheme.eligibilityMarathi;
      default: return scheme.eligibility;
    }
  };

  const getBenefits = () => {
    switch (language) {
      case 'te-IN': return scheme.benefitsTelugu;
      case 'hi-IN': return scheme.benefitsHindi;
      case 'ta-IN': return scheme.benefitsTamil;
      case 'kn-IN': return scheme.benefitsKannada;
      case 'ml-IN': return scheme.benefitsMalayalam;
      case 'gu-IN': return scheme.benefitsGujarati;
      case 'bn-IN': return scheme.benefitsBengali;
      case 'mr-IN': return scheme.benefitsMarathi;
      default: return scheme.benefits;
    }
  };

  const getButtonText = (key: 'viewDetails' | 'apply' | 'save') => {
    switch (language) {
      case 'te-IN': // Telugu
        return {
          viewDetails: 'వివరాలు చూడండి',
          apply: 'దరఖాస్తు చేయండి',
          save: 'సేవ్ చేయండి'
        }[key];
      case 'hi-IN': // Hindi
        return {
          viewDetails: 'विवरण देखें',
          apply: 'आवेदन करें',
          save: 'सहेजें'
        }[key];
      case 'ta-IN': // Tamil
        return {
          viewDetails: 'விவரங்களைக் காண்க',
          apply: 'விண்ணப்பிக்கவும்',
          save: 'சேமிக்கவும்'
        }[key];
      case 'kn-IN': // Kannada
        return {
          viewDetails: 'ವಿವರಗಳನ್ನು ವೀಕ್ಷಿಸಿ',
          apply: 'ಅರ್ಜಿ ಸಲ್ಲಿಸಿ',
          save: 'ಉಳಿಸಿ'
        }[key];
      case 'ml-IN': // Malayalam
        return {
          viewDetails: 'വിശദാംശങ്ങൾ കാണുക',
          apply: 'അപേക്ഷിക്കുക',
          save: 'സംരക്ഷിക്കുക'
        }[key];
      case 'gu-IN': // Gujarati
        return {
          viewDetails: 'વિગતો જુઓ',
          apply: 'અરજી કરો',
          save: 'સાચવો'
        }[key];
      case 'bn-IN': // Bengali
        return {
          viewDetails: 'বিস্তারিত দেখুন',
          apply: 'আবেদন করুন',
          save: 'সংরক্ষণ করুন'
        }[key];
      case 'mr-IN': // Marathi
        return {
          viewDetails: 'तपशील पहा',
          apply: 'अर्ज करा',
          save: 'जतन करा'
        }[key];
      default: // English
        return {
          viewDetails: 'View Details',
          apply: 'Apply Now',
          save: 'Save'
        }[key];
    }
  };

  const getSectionTitle = (key: 'eligibility' | 'benefits') => {
    switch (language) {
      case 'te-IN': // Telugu
        return {
          eligibility: 'అర్హత:',
          benefits: 'ప్రయోజనాలు:'
        }[key];
      case 'hi-IN': // Hindi
        return {
          eligibility: 'पात्रता:',
          benefits: 'लाभ:'
        }[key];
      case 'ta-IN': // Tamil
        return {
          eligibility: 'தகுதி:',
          benefits: 'நன்மைகள்:'
        }[key];
      case 'kn-IN': // Kannada
        return {
          eligibility: 'ಅರ್ಹತೆ:',
          benefits: 'ಲಾಭಗಳು:'
        }[key];
      case 'ml-IN': // Malayalam
        return {
          eligibility: 'യോഗ്യത:',
          benefits: 'നേട്ടങ്ങൾ:'
        }[key];
      case 'gu-IN': // Gujarati
        return {
          eligibility: 'પાત્રતા:',
          benefits: 'લાભો:'
        }[key];
      case 'bn-IN': // Bengali
        return {
          eligibility: 'যোগ্যতা:',
          benefits: 'সুবিধা:'
        }[key];
      case 'mr-IN': // Marathi
        return {
          eligibility: 'पात्रता:',
          benefits: 'फायदे:'
        }[key];
      default: // English
        return {
          eligibility: 'Eligibility:',
          benefits: 'Benefits:'
        }[key];
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 p-6 border border-gray-100 hover:border-blue-200">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
            <IconComponent className="w-6 h-6 text-blue-600" />
          </div>
        </div>
        
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            {getName()}
          </h3>
          
          <p className="text-gray-600 mb-4 leading-relaxed">
            {getDescription()}
          </p>
          
          <div className="space-y-3">
            <div>
              <h4 className="font-medium text-gray-800 mb-1">
                {getSectionTitle('eligibility')}
              </h4>
              <p className="text-sm text-gray-600">{getEligibility()}</p>
            </div>
            
            <div>
              <h4 className="font-medium text-gray-800 mb-1">
                {getSectionTitle('benefits')}
              </h4>
              <p className="text-sm text-gray-600">{getBenefits()}</p>
            </div>
          </div>
          
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => onViewDetails(scheme)}
              className="inline-flex items-center justify-center px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors text-sm font-medium"
            >
              <Info className="w-4 h-4 mr-2" />
              {getButtonText('viewDetails')}
            </button>
            
            <a
              href={scheme.applicationLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
            >
              <ExternalLink className="w-4 h-4 mr-2" />
              {getButtonText('apply')}
            </a>
            
            <a
              href={`tel:${scheme.contactNumber}`}
              className="inline-flex items-center justify-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
            >
              <Phone className="w-4 h-4 mr-2" />
              {scheme.contactNumber}
            </a>
            
            {onSaveScheme && (
              <button
                onClick={() => onSaveScheme(scheme)}
                className="inline-flex items-center justify-center px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors text-sm font-medium"
              >
                <Bookmark className="w-4 h-4 mr-2" />
                {getButtonText('save')}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SchemeCard;