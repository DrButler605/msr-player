import React, { useState, useEffect, useCallback } from 'react';
import UserIcon from '../components/icons/UserIcon';
import MailIcon from '../components/icons/MailIcon';
import LockIcon from '../components/icons/LockIcon';
import Captcha from '../components/Captcha';
import type { User } from '../types';
import LogoIcon from '../components/icons/LogoIcon';

interface SignupProps {
  onSignup: (newUser: Omit<User, 'role' | 'password'> & { password_plain: string }) => Promise<{ success: boolean, message?: string }>;
  onNavigateToLogin: () => void;
}

const Signup: React.FC<SignupProps> = ({ onSignup, onNavigateToLogin }) => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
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

    if (!username || !email || !password || !confirmPassword) {
      setError('All fields are required.');
      setLoading(false);
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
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
    
    const result = await onSignup({ username, email, password_plain: password });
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
      <h2 className="text-3xl font-bold text-center text-primary-400 mb-2">Create Account</h2>
      <p className="text-center text-gray-400 mb-8">Join MSR La'shir!</p>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3">
            <UserIcon className="w-5 h-5 text-gray-400" />
          </span>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full pl-10 pr-3 py-2 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
            aria-label="Username"
          />
        </div>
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
        <div className="relative">
           <span className="absolute inset-y-0 left-0 flex items-center pl-3">
            <LockIcon className="w-5 h-5 text-gray-400" />
          </span>
          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full pl-10 pr-3 py-2 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
            aria-label="Confirm Password"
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
          {loading ? 'Signing Up...' : 'Sign Up'}
        </button>
      </form>
      
      <p className="text-center text-gray-400 mt-6">
        Already have an account?{' '}
        <button onClick={onNavigateToLogin} className="font-medium text-primary-400 hover:underline">
          Log In
        </button>
      </p>
    </div>
  );
};

export default Signup;