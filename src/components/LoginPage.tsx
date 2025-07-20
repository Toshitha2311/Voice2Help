import React, { useState } from 'react';
import { Mail, Eye, EyeOff, Shield, Home, Users } from 'lucide-react';

interface LoginPageProps {
  onLogin: (user: { email: string; name?: string }) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const userData = {
      name: name || email.split('@')[0],
      email,
    };
    onLogin(userData);
  };

  const handleSocialLogin = (provider: string) => {
    const userData = {
      email: `user@${provider}.com`,
      name: `${provider} User`,
    };
    onLogin(userData);
  };

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center p-4 font-['Baloo Bhai 2'],sans-serif">
      {/* Background with village imagery */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-emerald-100 to-teal-200">
        {/* Village landscape background */}
        <div className="absolute inset-0 opacity-20">
          <svg width="100%" height="100%" viewBox="0 0 800 600" className="w-full h-full">
            <rect width="800" height="400" fill="#87CEEB" />
            <path d="M0,300 L200,200 L400,250 L600,180 L800,220 L800,400 L0,400 Z" fill="#8B7355" />
            <rect x="100" y="250" width="60" height="40" fill="#D2691E" />
            <polygon points="100,250 130,220 160,250" fill="#8B4513" />
            <rect x="200" y="240" width="50" height="50" fill="#CD853F" />
            <polygon points="200,240 225,210 250,240" fill="#A0522D" />
            <rect x="300" y="260" width="70" height="30" fill="#DEB887" />
            <polygon points="300,260 335,230 370,260" fill="#8B4513" />
            <rect x="500" y="245" width="55" height="45" fill="#D2691E" />
            <polygon points="500,245 527,215 555,245" fill="#A0522D" />
            <circle cx="150" cy="200" r="25" fill="#228B22" />
            <rect x="145" y="200" width="10" height="30" fill="#8B4513" />
            <circle cx="350" cy="190" r="20" fill="#32CD32" />
            <rect x="345" y="190" width="10" height="25" fill="#8B4513" />
            <circle cx="450" cy="210" r="30" fill="#228B22" />
            <rect x="445" y="210" width="10" height="35" fill="#8B4513" />
            <rect x="0" y="290" width="800" height="110" fill="#DEB887" />
            <path d="M0,350 Q200,340 400,350 Q600,360 800,350 L800,370 Q600,380 400,370 Q200,360 0,370 Z" fill="#8B7355" />
            <circle cx="250" cy="320" r="15" fill="#4682B4" />
            <rect x="245" y="305" width="10" height="20" fill="#8B4513" />
            <rect x="0" y="400" width="800" height="50" fill="#9ACD32" />
            <rect x="0" y="450" width="800" height="50" fill="#8FBC8F" />
            <rect x="0" y="500" width="800" height="100" fill="#32CD32" />
          </svg>
        </div>

        <div className="absolute top-10 left-10 opacity-30">
          <div className="w-20 h-20 rounded-full bg-green-300 animate-pulse"></div>
        </div>
        <div className="absolute top-20 right-16 opacity-25">
          <div className="w-16 h-16 rounded-full bg-emerald-400 animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>
        <div className="absolute bottom-20 left-20 opacity-20">
          <div className="w-12 h-12 rounded-full bg-teal-400 animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="absolute inset-0 opacity-10">
          <div className="w-full h-full" style={{
            backgroundImage: `repeating-linear-gradient(
              45deg,
              transparent,
              transparent 10px,
              rgba(34, 139, 34, 0.1) 10px,
              rgba(34, 139, 34, 0.1) 20px
            )`
          }}></div>
        </div>
      </div>

      <div className="relative w-full max-w-md z-10">
        <div className="bg-white/95 backdrop-blur-lg rounded-3xl shadow-2xl border-2 border-green-200 p-8 relative">
          <div className="absolute -top-1 -left-1 -right-1 -bottom-1 bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 rounded-3xl -z-10"></div>

          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-green-600 to-emerald-600 rounded-full mb-4 shadow-lg">
              <Home className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-green-900 mb-2">
              {isSignUp ? 'Join Village Welfare' : 'Village Welfare Login'}
            </h1>
            <p className="text-green-800 text-lg font-medium mb-1">
              Rural Community Support
            </p>
            <p className="text-green-700 text-sm leading-relaxed">
              {isSignUp
                ? 'Create your account to explore government welfare schemes designed for rural communities'
                : 'Access government welfare schemes and support programs for village development'}
            </p>
          </div>

          <div className="space-y-5">
            {isSignUp && (
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Users className="h-5 w-5 text-green-700" />
                </div>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full Name"
                  className="w-full pl-12 pr-4 py-4 bg-green-50 border-2 border-green-200 rounded-xl focus:ring-2 focus:ring-green-400 focus:border-green-400 text-green-900 placeholder-green-600"
                />
              </div>
            )}

            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Mail className="h-5 w-5 text-green-700" />
              </div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address"
                className="w-full pl-12 pr-4 py-4 bg-green-50 border-2 border-green-200 rounded-xl focus:ring-2 focus:ring-green-400 focus:border-green-400 text-green-900 placeholder-green-600"
              />
            </div>

            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Shield className="h-5 w-5 text-green-700" />
              </div>
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="w-full pl-12 pr-12 py-4 bg-green-50 border-2 border-green-200 rounded-xl focus:ring-2 focus:ring-green-400 focus:border-green-400 text-green-900 placeholder-green-600"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-4 flex items-center"
              >
                {showPassword ? (
                  <EyeOff className="h-5 w-5 text-green-700 hover:text-green-900" />
                ) : (
                  <Eye className="h-5 w-5 text-green-700 hover:text-green-900" />
                )}
              </button>
            </div>

            <button
              onClick={handleSubmit}
              className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-4 rounded-xl font-bold text-lg hover:from-green-700 hover:to-emerald-700 transition-all duration-200 shadow-lg transform hover:scale-105"
            >
              {isSignUp ? 'Create Account' : 'Login'}
            </button>
          </div>

          <div className="my-6 flex items-center">
            <div className="flex-1 border-t border-green-300"></div>
            <span className="px-4 text-sm text-green-700 font-medium">Or continue with</span>
            <div className="flex-1 border-t border-green-300"></div>
          </div>

          <div className="flex gap-3">
            {['Google', 'Facebook', 'Apple'].map((provider) => (
              <button
                key={provider}
                onClick={() => handleSocialLogin(provider)}
                className="flex-1 flex items-center justify-center py-3 px-4 bg-white border-2 border-green-200 rounded-xl hover:bg-green-50 text-green-800 font-medium transition-all duration-200 hover:border-green-300"
              >
                {provider}
              </button>
            ))}
          </div>

          <div className="mt-6 text-center">
            <p className="text-sm text-green-700">
              {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
              <button
                type="button"
                onClick={() => setIsSignUp(!isSignUp)}
                className="text-green-800 hover:text-green-900 font-bold"
              >
                {isSignUp ? 'Sign in' : 'Sign up'}
              </button>
            </p>
          </div>
        </div>

        <div className="mt-6 text-center">
          <p className="text-sm text-green-800 flex items-center justify-center gap-2 font-medium">
            <Shield className="w-4 h-4" />
            Your data is secure and encrypted
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;