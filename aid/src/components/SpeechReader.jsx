import React, { useState, useEffect } from 'react';

function SpeechReader({ textToRead }) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [rate, setRate] = useState(1); // Speech rate/speed
  const [pitch, setPitch] = useState(1);

  // Stop reading if component unmounts or text changes
  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();
    };
  }, [textToRead]);

  const handlePlay = () => {
    if (!('speechSynthesis' in window)) {
      alert('Sorry, your browser does not support Text-to-Speech.');
      return;
    }

    if (isPaused) {
      window.speechSynthesis.resume();
      setIsPaused(false);
      setIsSpeaking(true);
      return;
    }

    // Stop any ongoing speech first
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(textToRead);
    utterance.rate = rate;
    utterance.pitch = pitch;

    utterance.onend = () => {
      setIsSpeaking(false);
      setIsPaused(false);
    };

    utterance.onerror = () => {
      setIsSpeaking(false);
      setIsPaused(false);
    };

    window.speechSynthesis.speak(utterance);
    setIsSpeaking(true);
    setIsPaused(false);
  };

  const handlePause = () => {
    if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
      window.speechSynthesis.pause();
      setIsPaused(true);
      setIsSpeaking(false);
    }
  };

  const handleStop = () => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
    setIsPaused(false);
  };

  return (
    <div style={{
      background: '#f1f5f9',
      padding: '16px 20px',
      borderRadius: '12px',
      margin: '16px 0',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
      border: '1px solid #cbd5e1'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
        <h4 style={{ margin: 0, fontSize: '1rem', color: '#1e293b' }}>🔊 Audio Reader:</h4>

        {!isSpeaking || isPaused ? (
          <button 
            onClick={handlePlay} 
            style={{
              padding: '8px 16px',
              backgroundColor: '#2563eb',
              color: '#fff',
              border: 'none',
              borderRadius: '8px',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}
          >
            {isPaused ? '▶️ Resume' : '🔊 Read Aloud'}
          </button>
        ) : (
          <button 
            onClick={handlePause} 
            style={{
              padding: '8px 16px',
              backgroundColor: '#d97706',
              color: '#fff',
              border: 'none',
              borderRadius: '8px',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}
          >
            ⏸️ Pause
          </button>
        )}

        <button 
          onClick={handleStop} 
          disabled={!isSpeaking && !isPaused}
          style={{
            padding: '8px 16px',
            backgroundColor: isSpeaking || isPaused ? '#ef4444' : '#cbd5e1',
            color: '#fff',
            border: 'none',
            borderRadius: '8px',
            fontWeight: 'bold',
            cursor: isSpeaking || isPaused ? 'pointer' : 'not-allowed'
          }}
        >
          ⏹️ Stop
        </button>
      </div>

      {/* Speed Controls */}
      <div style={{ display: 'flex', gap: '20px', fontSize: '0.9rem', color: '#475569' }}>
        <label>
          Speed: <b>{rate}x</b>
          <input 
            type="range" 
            min="0.5" 
            max="1.5" 
            step="0.1" 
            value={rate} 
            onChange={(e) => setRate(Number(e.target.value))} 
            style={{ marginLeft: '8px' }}
          />
        </label>

        <label>
          Pitch: <b>{pitch}</b>
          <input 
            type="range" 
            min="0.5" 
            max="1.5" 
            step="0.1" 
            value={pitch} 
            onChange={(e) => setPitch(Number(e.target.value))} 
            style={{ marginLeft: '8px' }}
          />
        </label>
      </div>
    </div>
  );
}

export default SpeechReader;