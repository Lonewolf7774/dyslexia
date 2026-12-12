import React, { useState, useEffect } from 'react';
import './ReadingFocusTools.css';

export default function ReadingFocusTools({ 
  bgColor, 
  setBgColor, 
  textColor, 
  setTextColor 
}) {
  const [rulerEnabled, setRulerEnabled] = useState(false);
  const [rulerHeight, setRulerHeight] = useState(40); // Height of the focal reading strip
  const [mouseY, setMouseY] = useState(0);

  // Overlay Tint Presets optimal for reducing Visual Stress / Meares-Irlen Syndrome
  const tintPresets = [
    { name: 'Peach', bg: '#faf0e6', text: '#121212' },
    { name: 'Warm Yellow', bg: '#fef9c3', text: '#1f2937' },
    { name: 'Soft Green', bg: '#dcfce7', text: '#14532d' },
    { name: 'Pastel Blue', bg: '#e0f2fe', text: '#0c4a6e' },
    { name: 'High Contrast', bg: '#18181b', text: '#f4f4f5' },
  ];

  // Track cursor position when ruler is active
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (rulerEnabled) {
        setMouseY(e.clientY);
      }
    };

    if (rulerEnabled) {
      window.addEventListener('mousemove', handleMouseMove);
    } else {
      window.removeEventListener('mousemove', handleMouseMove);
    }

    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [rulerEnabled]);

  return (
    <div className="focus-tools-container">
      <div className="tools-group">
        <span className="tool-label">🎨 Overlay Tint:</span>
        <div className="tint-buttons">
          {tintPresets.map((preset) => (
            <button
              key={preset.name}
              className={`tint-btn ${bgColor === preset.bg ? 'active' : ''}`}
              style={{ backgroundColor: preset.bg, color: preset.text }}
              onClick={() => {
                setBgColor(preset.bg);
                setTextColor(preset.text);
              }}
            >
              {preset.name}
            </button>
          ))}
        </div>
      </div>

      <div className="tools-group">
        <span className="tool-label">📏 Reading Ruler:</span>
        <button
          className={`ruler-toggle-btn ${rulerEnabled ? 'on' : 'off'}`}
          onClick={() => setRulerEnabled(!rulerEnabled)}
        >
          {rulerEnabled ? 'Disable Ruler' : 'Enable Reading Ruler'}
        </button>

        {rulerEnabled && (
          <label className="ruler-height-slider">
            Ruler Size:
            <input 
              type="range" 
              min="24" 
              max="80" 
              value={rulerHeight} 
              onChange={(e) => setRulerHeight(Number(e.target.value))} 
            />
          </label>
        )}
      </div>

      {/* Screen Overlay & Reading Strip */}
      {rulerEnabled && (
        <>
          {/* Top Mask */}
          <div 
            className="ruler-mask top-mask" 
            style={{ height: `${Math.max(0, mouseY - rulerHeight / 2)}px` }} 
          />
          
          {/* Focus Highlight Strip */}
          <div 
            className="ruler-highlight-strip" 
            style={{ 
              top: `${mouseY - rulerHeight / 2}px`, 
              height: `${rulerHeight}px` 
            }} 
          />
          
          {/* Bottom Mask */}
          <div 
            className="ruler-mask bottom-mask" 
            style={{ top: `${mouseY + rulerHeight / 2}px` }} 
          />
        </>
      )}
    </div>
  );
}