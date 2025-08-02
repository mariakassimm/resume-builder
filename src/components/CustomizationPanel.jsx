import React from 'react';

const CustomizationPanel = ({ customization, setCustomization }) => {
  const handleThemeChange = (e) => {
    setCustomization({ ...customization, theme: e.target.value });
  };

  const handleFontChange = (e) => {
    setCustomization({ ...customization, font: e.target.value });
  };

  return (
    <div className="bg-black text-white p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-bold mb-4 text-white">Customize Appearance</h3>

    
      <div className="mb-6">
        <label className="block text-gray-300 font-medium mb-2">Theme</label>
        <select
          value={customization.theme}
          onChange={handleThemeChange}
          className="w-full px-4 py-2 border border-gray-600 bg-black text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
        >
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>
      </div>

      <div className="mb-6">
        <label className="block text-gray-300 font-medium mb-2">Font</label>
        <select
          value={customization.font}
          onChange={handleFontChange}
          className="w-full px-4 py-2 border border-gray-600 bg-black text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
        >
          <option value="sans-serif">Sans Serif</option>
          <option value="serif">Serif</option>
          <option value="monospace">Monospace</option>
        </select>
      </div>
    </div>
  );
};

export default CustomizationPanel;
