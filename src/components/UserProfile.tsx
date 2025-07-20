import React, { useState } from 'react';
import { User, Settings, BookmarkCheck, Bell, LogOut, Edit3, Save, X } from 'lucide-react';

interface UserProfileProps {
  user: {
    email: string;
    name?: string;
  };
  onLogout: () => void;
  language: string;
}

const UserProfile: React.FC<UserProfileProps> = ({ user, onLogout, language }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user.name || user.email.split('@')[0]);
  const [notifications, setNotifications] = useState(true);

  const handleSave = () => {
    setIsEditing(false);
    // Here you would typically save to backend
  };

  const getLabels = () => {
    switch (language) {
      case 'te-IN': // Telugu
        return {
          profile: 'ప్రొఫైల్',
          editProfile: 'ప్రొఫైల్ సవరించండి',
          savedSchemes: 'సేవ్ చేసిన పథకాలు',
          notifications: 'నోటిఫికేషన్లు',
          settings: 'సెట్టింగ్స్',
          logout: 'లాగ్ అవుట్',
          name: 'పేరు',
          email: 'ఇమెయిల్',
          save: 'సేవ్ చేయండి',
          cancel: 'రద్దు చేయండి'
        };
      case 'hi-IN': // Hindi
        return {
          profile: 'प्रोफ़ाइल',
          editProfile: 'प्रोफ़ाइल संपादित करें',
          savedSchemes: 'सहेजी गई योजनाएं',
          notifications: 'सूचनाएं',
          settings: 'सेटिंग्स',
          logout: 'लॉग आउट',
          name: 'नाम',
          email: 'ईमेल',
          save: 'सहेजें',
          cancel: 'रद्द करें'
        };
      case 'ta-IN': // Tamil
        return {
          profile: 'சுயவிவரம்',
          editProfile: 'சுயவிவரத்தைத் திருத்து',
          savedSchemes: 'சேமித்த திட்டங்கள்',
          notifications: 'அறிவிப்புகள்',
          settings: 'அமைப்புகள்',
          logout: 'வெளியேறு',
          name: 'பெயர்',
          email: 'மின்னஞ்சல்',
          save: 'சேமிக்கவும்',
          cancel: 'ரத்து செய்'
        };
      case 'kn-IN': // Kannada
        return {
          profile: 'ಪ್ರೊಫೈಲ್',
          editProfile: 'ಪ್ರೊಫೈಲ್ ಸಂಪಾದಿಸಿ',
          savedSchemes: 'ಉಳಿಸಿದ ಯೋಜನೆಗಳು',
          notifications: 'ಅಧಿಸೂಚನೆಗಳು',
          settings: 'ಸೆಟ್ಟಿಂಗ್ಸ್',
          logout: 'ಲಾಗ್ ಔಟ್',
          name: 'ಹೆಸರು',
          email: 'ಇಮೇಲ್',
          save: 'ಉಳಿಸಿ',
          cancel: 'ರದ್ದುಮಾಡಿ'
        };
      case 'ml-IN': // Malayalam
        return {
          profile: 'പ്രൊഫൈൽ',
          editProfile: 'പ്രൊഫൈൽ എഡിറ്റ് ചെയ്യുക',
          savedSchemes: 'സംരക്ഷിച്ച സ്കീമുകൾ',
          notifications: 'അറിയിപ്പുകൾ',
          settings: 'സെറ്റിംഗുകൾ',
          logout: 'ലോഗ് ഔട്ട്',
          name: 'പേര്',
          email: 'ഇമെയിൽ',
          save: 'സംരക്ഷിക്കുക',
          cancel: 'റദ്ദാക്കുക'
        };
      case 'gu-IN': // Gujarati
        return {
          profile: 'પ્રોફાઇલ',
          editProfile: 'પ્રોફાઇલ સંપાદિત કરો',
          savedSchemes: 'સાચવેલ યોજનાઓ',
          notifications: 'સૂચનાઓ',
          settings: 'સેટિંગ્સ',
          logout: 'લોગ આઉટ',
          name: 'નામ',
          email: 'ઇમેઇલ',
          save: 'સાચવો',
          cancel: 'રદ કરો'
        };
      case 'bn-IN': // Bengali
        return {
          profile: 'প্রোফাইল',
          editProfile: 'প্রোফাইল সম্পাদনা করুন',
          savedSchemes: 'সংরক্ষিত স্কিম',
          notifications: 'বিজ্ঞপ্তি',
          settings: 'সেটিংস',
          logout: 'লগ আউট',
          name: 'নাম',
          email: 'ইমেইল',
          save: 'সংরক্ষণ করুন',
          cancel: 'বাতিল করুন'
        };
      case 'mr-IN': // Marathi
        return {
          profile: 'प्रोफाइल',
          editProfile: 'प्रोफाइल संपादित करा',
          savedSchemes: 'जतन केलेली योजना',
          notifications: 'सूचना',
          settings: 'सेटिंग्ज',
          logout: 'लॉग आउट',
          name: 'नाव',
          email: 'ईमेल',
          save: 'जतन करा',
          cancel: 'रद्द करा'
        };
      default: // English
        return {
          profile: 'Profile',
          editProfile: 'Edit Profile',
          savedSchemes: 'Saved Schemes',
          notifications: 'Notifications',
          settings: 'Settings',
          logout: 'Logout',
          name: 'Name',
          email: 'Email',
          save: 'Save',
          cancel: 'Cancel'
        };
    }
  };

  const labels = getLabels();

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 max-w-md mx-auto">
      {/* Profile Header */}
      <div className="flex items-center gap-4 mb-6">
        <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
          <User className="w-8 h-8 text-white" />
        </div>
        <div className="flex-1">
          {isEditing ? (
            <div className="space-y-2">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder={labels.name}
              />
              <p className="text-sm text-gray-600">{user.email}</p>
            </div>
          ) : (
            <div>
              <h2 className="text-xl font-bold text-gray-900">{name}</h2>
              <p className="text-gray-600">{user.email}</p>
            </div>
          )}
        </div>
        <div className="flex gap-2">
          {isEditing ? (
            <>
              <button
                onClick={handleSave}
                className="p-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                title={labels.save}
              >
                <Save className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsEditing(false)}
                className="p-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                title={labels.cancel}
              >
                <X className="w-4 h-4" />
              </button>
            </>
          ) : (
            <button
              onClick={() => setIsEditing(true)}
              className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              title={labels.editProfile}
            >
              <Edit3 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Profile Options */}
      <div className="space-y-3">
        <button className="w-full flex items-center gap-3 p-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
          <BookmarkCheck className="w-5 h-5 text-gray-600" />
          <span className="text-gray-700">{labels.savedSchemes}</span>
          <span className="ml-auto text-sm text-gray-500">3</span>
        </button>

        <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
          <div className="flex items-center gap-3">
            <Bell className="w-5 h-5 text-gray-600" />
            <span className="text-gray-700">{labels.notifications}</span>
          </div>
          <button
            onClick={() => setNotifications(!notifications)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              notifications ? 'bg-blue-600' : 'bg-gray-200'
            }`}
            aria-label={labels.notifications}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                notifications ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        <button className="w-full flex items-center gap-3 p-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
          <Settings className="w-5 h-5 text-gray-600" />
          <span className="text-gray-700">{labels.settings}</span>
        </button>

        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 p-3 text-left hover:bg-red-50 rounded-lg transition-colors text-red-600"
        >
          <LogOut className="w-5 h-5" />
          <span>{labels.logout}</span>
        </button>
      </div>
    </div>
  );
};

export default UserProfile;