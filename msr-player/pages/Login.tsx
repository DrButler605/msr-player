import React, { useState, useEffect, useCallback } from 'react';
import MailIcon from '../components/icons/MailIcon';
import LockIcon from '../components/icons/LockIcon';
import Captcha from '../components/Captcha';
import type { User } from '../types';
import LogoIcon from '../components/icons/LogoIcon';

interface LoginProps {
  onLogin: (credentials: Pick<User, 'email'> & { password_plain: string }) => Promise<{ success: boolean, message?: string }>;
  onNavigateToSignup: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin, onNavigateToSignup }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [captchaInput, setCaptchaInput] = useState('');
  const [captchaText, setCaptchaText] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const generateCaptcha = useCallback(() => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let captcha = '';
    for (let i = 0; i < 6; i++) {
      captcha += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptchaText(captcha);
  }, []);

  useEffect(() => {
    generateCaptcha();
  }, [generateCaptcha]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!email || !password) {
      setError('Email and password are required.');
      setLoading(false);
      return;
    }
    if (captchaInput.toLowerCase() !== captchaText.toLowerCase()) {
      setError('CAPTCHA does not match. Please try again.');
      generateCaptcha();
      setCaptchaInput('');
      setLoading(false);
      return;
    }

    const result = await onLogin({ email, password_plain: password });
    if (!result.success) {
      setError(result.message || 'An unknown error occurred.');
      generateCaptcha();
      setCaptchaInput('');
    }
    setLoading(false);
  };

  return (
    <div className="w-full max-w-md bg-gray-800/50 backdrop-blur-sm rounded-xl shadow-2xl p-8 border border-gray-700">
      <a href="https://www.messengerstudies.com" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center mb-6 group">
        <LogoIcon className="w-40 h-40 transition-transform group-hover:scale-105" />
        <h1 className="text-2xl font-bold text-primary-400 tracking-wider mt-4">Messenger Studies La'Shir</h1>
      </a>
      <h2 className="text-3xl font-bold text-center text-primary-400 mb-2">Welcome Back</h2>
      <p className="text-center text-gray-400 mb-8">Log in to your account</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3">
            <MailIcon className="w-5 h-5 text-gray-400" />
          </span>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full pl-10 pr-3 py-2 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
            aria-label="Email"
          />
        </div>
        <div className="relative">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3">
            <LockIcon className="w-5 h-5 text-gray-400" />
          </span>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full pl-10 pr-3 py-2 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
            aria-label="Password"
          />
        </div>
        
        <div className="space-y-2">
            <label className="text-sm text-gray-400">Please enter the text below to verify you're human.</label>
            <div className="flex items-center gap-4">
                <Captcha captchaText={captchaText} onRefresh={generateCaptcha} />
                <input
                    type="text"
                    placeholder="Enter CAPTCHA"
                    value={captchaInput}
                    onChange={(e) => setCaptchaInput(e.target.value)}
                    className="flex-grow pl-3 pr-3 py-2 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                    aria-label="CAPTCHA Input"
                />
            </div>
        </div>

        {error && <p className="text-red-400 text-sm text-center">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 bg-primary-500 text-gray-900 font-bold rounded-lg hover:bg-primary-400 transition-colors duration-300 shadow-lg mt-2 disabled:bg-gray-600 disabled:cursor-not-allowed"
        >
          {loading ? 'Logging In...' : 'Log In'}
        </button>
      </form>

      <p className="text-center text-gray-400 mt-6">
        Don't have an account?{' '}
        <button onClick={onNavigateToSignup} className="font-medium text-primary-400 hover:underline">
          Sign Up
        </button>
      </p>
    </div>
  );
};

export default Login;