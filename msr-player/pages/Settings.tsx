import React from 'react';
import BackIcon from '../components/icons/BackIcon';
import { useTheme } from '../context/ThemeContext';

interface SettingsProps {
  onBackToPlayer: () => void;
}

const colorOptions = [
  { name: 'teal', bg: 'bg-teal-400' },
  { name: 'blue', bg: 'bg-blue-400' },
  { name: 'purple', bg: 'bg-purple-400' },
  { name: 'rose', bg: 'bg-rose-400' },
  { name: 'green', bg: 'bg-green-400' },
  { name: 'yellow', bg: 'bg-yellow-400' },
  { name: 'orange', bg: 'bg-orange-400' },
] as const;


const Settings: React.FC<SettingsProps> = ({ onBackToPlayer }) => {
  const { theme, setTheme } = useTheme();

  const handleLogoTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTheme(prevTheme => ({ ...prevTheme, logoText: e.target.value }));
  };
  
  const handleColorChange = (colorName: typeof colorOptions[number]['name']) => {
    setTheme(prevTheme => ({ ...prevTheme, accentColor: colorName }));
  };

  return (
    <main className="flex-grow p-8 overflow-y-auto">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center mb-8">
          <button 
            onClick={onBackToPlayer}
            className="flex items-center space-x-2 text-gray-400 hover:text-primary-400 transition-colors duration-200 mr-4"
          >
            <BackIcon className="w-6 h-6" />
          </button>
          <h2 className="text-3xl font-bold text-primary-400">Settings</h2>
        </div>

        <div className="space-y-8">
          {/* Accent Color Settings */}
          <div className="bg-gray-800/50 p-6 rounded-lg shadow-xl border border-gray-700">
            <h3 className="text-xl font-semibold mb-4 text-primary-300">Accent Color</h3>
            <div className="flex flex-wrap gap-4">
                {colorOptions.map(color => (
                    <button
                        key={color.name}
                        onClick={() => handleColorChange(color.name)}
                        className={`w-10 h-10 rounded-full ${color.bg} transition-transform duration-200 transform hover:scale-110 ${theme.accentColor === color.name ? 'ring-2 ring-offset-2 ring-offset-gray-800 ring-white' : ''}`}
                        aria-label={`Set color to ${color.name}`}
                    />
                ))}
            </div>
          </div>

          {/* Logo Text Settings */}
          <div className="bg-gray-800/50 p-6 rounded-lg shadow-xl border border-gray-700">
            <h3 className="text-xl font-semibold mb-4 text-primary-300">Logo Text</h3>
            <form onSubmit={(e) => e.preventDefault()}>
                <label htmlFor="logoText" className="block text-sm font-medium text-gray-300 mb-1">
                    Enter the text to display in the header.
                </label>
                <input
                  id="logoText"
                  type="text"
                  value={theme.logoText}
                  onChange={handleLogoTextChange}
                  className="w-full pl-3 pr-3 py-2 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
            </form>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Settings;
