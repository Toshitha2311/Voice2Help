import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Volume2 } from 'lucide-react';

interface VoiceInputProps {
  onResult: (text: string) => void;
  language: string;
}

const VoiceInput: React.FC<VoiceInputProps> = ({ onResult, language }) => {
  const [isListening, setIsListening] = useState(false);
  const [isSupported, setIsSupported] = useState(false);
  const [volumeLevel, setVolumeLevel] = useState(0);
  const animationRef = useRef<number>();
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const microphoneRef = useRef<MediaStreamAudioSourceNode | null>(null);

  // Language display texts
  const languageTexts: Record<string, { instruction: string; speakText: string }> = {
    'en-US': { instruction: 'Speak in English', speakText: 'Hello! I can help you find government schemes. Please speak your need.' },
    'hi-IN': { instruction: 'हिंदी में बोलें', speakText: 'नमस्ते! मैं आपको सरकारी योजनाएं खोजने में मदद कर सकता हूँ। कृपया अपनी आवश्यकता बताएं।' },
    'te-IN': { instruction: 'తెలుగులో మాట్లాడండి', speakText: 'హలో! నేను మీరు ప్రభుత్వ పథకాలను కనుగొనడంలో సహాయపడగలను. దయచేసి మీ అవసరాన్ని మాట్లాడండి.' },
    'ta-IN': { instruction: 'தமிழில் பேசுங்கள்', speakText: 'வணக்கம்! நான் உங்களுக்கு அரசு திட்டங்களைக் கண்டுபிடிக்க உதவ முடியும். தயவுசெய்து உங்கள் தேவையைப் பேசுங்கள்.' },
    'kn-IN': { instruction: 'ಕನ್ನಡದಲ್ಲಿ ಮಾತನಾಡಿ', speakText: 'ನಮಸ್ಕಾರ! ನಾನು ನಿಮಗೆ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಲು ಸಹಾಯ ಮಾಡಬಲ್ಲೆ. ದಯವಿಟ್ಟು ನಿಮ್ಮ ಅಗತ್ಯವನ್ನು ಮಾತನಾಡಿ.' },
    'ml-IN': { instruction: 'മലയാളത്തിൽ സംസാരിക്കുക', speakText: 'ഹലോ! സർക്കാർ പദ്ധതികൾ കണ്ടെത്താൻ എനിക്ക് നിങ്ങളെ സഹായിക്കാനാകും. ദയവായി നിങ്ങളുടെ ആവശ്യം സംസാരിക്കുക.' },
    'gu-IN': { instruction: 'ગુજરાતીમાં બોલો', speakText: 'હેલો! હું તમને સરકારી યોજનાઓ શોધવામાં મદદ કરી શકું છું. કૃપા કરીને તમારી જરૂરિયાત બોલો.' },
    'bn-IN': { instruction: 'বাংলায় কথা বলুন', speakText: 'হ্যালো! আমি আপনাকে সরকারী স্কিম খুঁজে পেতে সাহায্য করতে পারি। অনুগ্রহ করে আপনার প্রয়োজন বলুন.' },
    'mr-IN': { instruction: 'मराठीत बोला', speakText: 'नमस्कार! मी तुम्हाला सरकारी योजना शोधण्यात मदत करू शकतो. कृपया तुमची गरज बोला.' }
  };

  useEffect(() => {
    // Check if speech recognition is supported
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    setIsSupported(!!SpeechRecognition);

    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = language;

      recognition.onstart = () => {
        setIsListening(true);
        startVolumeAnimation();
      };

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        onResult(transcript);
        setIsListening(false);
        stopVolumeAnimation();
      };

      recognition.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
        stopVolumeAnimation();
      };

      recognition.onend = () => {
        setIsListening(false);
        stopVolumeAnimation();
      };

      recognitionRef.current = recognition;
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      stopVolumeAnimation();
      cleanupAudio();
    };
  }, [language, onResult]);

  const startVolumeAnimation = async () => {
    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
        analyserRef.current = audioContextRef.current.createAnalyser();
        analyserRef.current.fftSize = 32;
      }

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      microphoneRef.current = audioContextRef.current.createMediaStreamSource(stream);
      microphoneRef.current.connect(analyserRef.current);

      const updateVolume = () => {
        if (!analyserRef.current) return;

        const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
        analyserRef.current.getByteFrequencyData(dataArray);
        const average = dataArray.reduce((sum, value) => sum + value, 0) / dataArray.length;
        setVolumeLevel(Math.min(100, average));

        animationRef.current = requestAnimationFrame(updateVolume);
      };

      animationRef.current = requestAnimationFrame(updateVolume);
    } catch (error) {
      console.error('Error accessing microphone:', error);
    }
  };

  const stopVolumeAnimation = () => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
      animationRef.current = undefined;
    }
    setVolumeLevel(0);
    cleanupAudio();
  };

  const cleanupAudio = () => {
    if (microphoneRef.current) {
      microphoneRef.current.disconnect();
      microphoneRef.current = null;
    }
  };

  const toggleListening = () => {
    if (!recognitionRef.current) return;

    if (isListening) {
      recognitionRef.current.stop();
      stopVolumeAnimation();
    } else {
      recognitionRef.current.start();
    }
  };

  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      speechSynthesis.cancel(); // Cancel any ongoing speech
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language;
      speechSynthesis.speak(utterance);
    }
  };

  if (!isSupported) {
    return (
      <div className="text-center p-6 bg-yellow-50 border border-yellow-200 rounded-lg">
        <p className="text-yellow-800">
          Voice recognition is not supported in this browser. Please use a modern browser like Chrome or Firefox.
        </p>
      </div>
    );
  }

  return (
    <div className="text-center">
      <div className="relative inline-block">
        <button
          onClick={toggleListening}
          className={`relative inline-flex items-center justify-center w-24 h-24 rounded-full text-white font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 ${
            isListening
              ? 'bg-red-500 hover:bg-red-600'
              : 'bg-blue-600 hover:bg-blue-700'
          }`}
          disabled={!isSupported}
        >
          {isListening ? (
            <MicOff className="w-8 h-8" />
          ) : (
            <Mic className="w-8 h-8" />
          )}
        </button>
        
        {isListening && (
          <div 
            className="absolute inset-0 rounded-full border-4 border-red-300 opacity-70"
            style={{
              transform: `scale(${1 + volumeLevel / 100})`,
              transition: 'transform 0.1s ease-out'
            }}
          ></div>
        )}
      </div>
      
      <div className="mt-4">
        <p className="text-lg font-medium text-gray-700 mb-2">
          {isListening ? 'Listening... Speak now!' : 'Tap to speak your need'}
        </p>
        <p className="text-sm text-gray-500">
          {languageTexts[language]?.instruction || languageTexts['en-US'].instruction}
        </p>
      </div>

      <button
        onClick={() => speakText(languageTexts[language]?.speakText || languageTexts['en-US'].speakText)}
        className="mt-4 inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
      >
        <Volume2 className="w-4 h-4 mr-2" />
        Test Speaker
      </button>
    </div>
  );
};

export default VoiceInput;