import React from 'react';
import RefreshIcon from './icons/RefreshIcon';

interface CaptchaProps {
  captchaText: string;
  onRefresh: () => void;
}

const Captcha: React.FC<CaptchaProps> = ({ captchaText, onRefresh }) => {
  return (
    <div className="flex items-center space-x-2 bg-gray-900/50 p-2 rounded-lg border border-gray-600">
      <span 
        className="font-mono text-2xl tracking-widest text-primary-300 select-none italic"
        style={{ textDecoration: 'line-through', textDecorationColor: 'rgba(var(--color-primary-400), 0.5)' }}
        aria-label="CAPTCHA code"
      >
        {captchaText}
      </span>
      <button
        type="button"
        onClick={onRefresh}
        className="p-1 text-gray-400 hover:text-primary-400 transition-colors"
        aria-label="Refresh CAPTCHA"
      >
        <RefreshIcon className="w-5 h-5" />
      </button>
    </div>
  );
};

export default Captcha;
