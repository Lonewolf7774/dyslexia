import React, { useState, useEffect } from 'react';
import Auth from './Auth';
import './App.css';
import StudentBanner from './components/StudentBanner';
import SpeechReader from './components/SpeechReader';
import Footer from './components/Footer';
import PricingPlans from './components/PricingPlans';
import ReadingFocusTools from './components/ReadingFocusTools';
import ExamCategories from './components/ExamCategories';

const API_CLASSROOM_URL = 'http://localhost:5000/api/classroom';

// Fallback Curated Passages for Dyslexia Hubs
const hubSampleTexts = {
  'early-readers': 'The cat sat on the soft mat. The sun is up. It is a bright and happy day for a walk in the park.',
  'primary-school': 'The curious squirrel searched high and low for acorns before winter arrived. It stored them safely inside a hollow oak tree.',
  'middle-school': 'Photosynthesis is the process by which green plants convert light energy into chemical energy to create food using sunlight and water.',
  'high-school': 'In a biological cell, DNA carries essential genetic instructions used in the growth, development, and functioning of all living organisms.',
  'phonics-speech': 'She sells seashells by the seashore. The shells she sells are seashells, I am sure.',
  'teacher-resources': 'Dyslexia accommodations include extra reading time, colored overlays, text-to-speech tools, and high-contrast typography.'
};

function App() {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [activeTab, setActiveTab] = useState('classroom');
  const [assignments, setAssignments] = useState([]);

  // Category Filtering State
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedTag, setSelectedTag] = useState(null);

  // Reading Preferences State
  const [fontFamily, setFontFamily] = useState('OpenDyslexic');
  const [fontSize, setFontSize] = useState(18);
  const [lineSpacing, setLineSpacing] = useState(1.5);
  const [letterSpacing, setLetterSpacing] = useState(1);
  const [bgColor, setBgColor] = useState('#faf0e6');
  const [textColor, setTextColor] = useState('#121212');

  // Reading Text Content
  const [sampleText, setSampleText] = useState(
    'Dyslexia is a learning difference that affects reading and writing. Adjust the settings to find your optimal reading comfort.'
  );

  // New Assignment Form State (For Teachers)
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [targetGrade, setTargetGrade] = useState('Class 1st - 8th');

  // Load assignments on mount
  useEffect(() => {
    fetchAssignments();
  }, []);

  const fetchAssignments = async () => {
    try {
      const res = await fetch(`${API_CLASSROOM_URL}/assignments`);
      const data = await res.json();
      if (Array.isArray(data)) setAssignments(data);
    } catch (err) {
      console.error('Failed to load assignments:', err);
    }
  };

  const handlePostAssignment = async (e) => {
    e.preventDefault();
    if (!newTitle || !newContent) return;

    try {
      const res = await fetch(`${API_CLASSROOM_URL}/assignments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: newTitle,
          content: newContent,
          teacherId: user.id,
          teacherName: user.username,
          targetGrade
        })
      });

      if (res.ok) {
        setNewTitle('');
        setNewContent('');
        fetchAssignments();
        alert('Assignment published for students!');
      } else {
        const errorData = await res.json();
        alert(errorData.message || 'Error posting assignment');
      }
    } catch (err) {
      console.error('Error posting assignment:', err);
    }
  };

  // Category selection handler (Triggered from ExamCategories component)
  const handleSelectCategory = (categoryId, tag = null) => {
    setSelectedCategory(categoryId);
    setSelectedTag(tag);

    // If there's a curated sample passage for this hub, load it into the reader
    if (hubSampleTexts[categoryId]) {
      setSampleText(hubSampleTexts[categoryId]);
    }

    // Scroll smoothly to top of Classroom Feed
    window.scrollTo({ top: 100, behavior: 'smooth' });
  };

  // Centralized Text-to-Speech handler for hover & focus events
  const handleSpeak = (text) => {
    if (!text || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  if (!user) {
    return <Auth onLoginSuccess={(loggedInUser) => setUser(loggedInUser)} />;
  }

  return (
    <div className="App">
      {/* Educational Top Bar */}
      <nav className="edtech-navbar">
        <div className="nav-brand">
          <span className="brand-logo">PW Dyslexia Aid</span>
          <span className={`role-pill ${user.role}`}>
            {user.role === 'teacher' ? '👨‍🏫 Educator' : '🎓 Student'}
          </span>
        </div>

        <div className="nav-links">
          <span 
            className={`nav-item ${activeTab === 'classroom' ? 'active' : ''}`}
            onClick={() => setActiveTab('classroom')}
          >
            Classroom Hub
          </span>
          <span 
            className={`nav-item ${activeTab === 'reader' ? 'active' : ''}`}
            onClick={() => setActiveTab('reader')}
          >
            Dyslexia Reader
          </span>
          <span 
            className={`nav-item ${activeTab === 'pricing' ? 'active' : ''}`}
            onClick={() => setActiveTab('pricing')}
          >
            Plans & Pricing
          </span>
        </div>

        <div className="user-badge">
          <span>{user.username}</span>
          <button onClick={handleLogout} className="logout-btn">Log Out</button>
        </div>
      </nav>

      {/* Main Interactive Workspace */}
      <div className="portal-container">
        
        {/* 1. STUDENT BANNER (FULL WIDTH ABOVE GRID) */}
        {activeTab === 'classroom' && user.role === 'student' && (
          <StudentBanner />
        )}

        {/* 2. MAIN GRID CONTENT */}
        {activeTab === 'classroom' && (
          <>
            <div className="portal-grid">
              {/* Teacher Panel / Student Message */}
              {user.role === 'teacher' ? (
                user.isApproved !== false ? (
                  /* APPROVED TEACHER: Assignment Creation Form */
                  <div className="teacher-card">
                    <h3>📝 Create Reading Assignment</h3>
                    <form onSubmit={handlePostAssignment} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      <input 
                        type="text" 
                        placeholder="Assignment Title (e.g., Chapter 1 Reading)"
                        value={newTitle}
                        onChange={(e) => setNewTitle(e.target.value)}
                        required
                      />
                      <select value={targetGrade} onChange={(e) => setTargetGrade(e.target.value)}>
                        <option value="Class 1st - 5th">Class 1st - 5th</option>
                        <option value="Class 6th - 8th">Class 6th - 8th</option>
                        <option value="Class 9th - 12th">Class 9th - 12th</option>
                      </select>
                      <textarea 
                        rows="6" 
                        placeholder="Enter reading content here..."
                        value={newContent}
                        onChange={(e) => setNewContent(e.target.value)}
                        required
                      />
                      <button type="submit" className="auth-btn-primary">Publish to Students</button>
                    </form>
                  </div>
                ) : (
                  /* UNAPPROVED TEACHER: Pending Notice */
                  <div className="teacher-card" style={{ textAlign: 'center', padding: '30px', background: '#fffbe8', border: '2px dashed #f59e0b', borderRadius: '12px' }}>
                    <h3 style={{ color: '#b45309', margin: '0 0 10px 0' }}>⏳ Account Pending Approval</h3>
                    <p style={{ color: '#475569', fontSize: '0.95rem', lineHeight: '1.5', margin: 0 }}>
                      Welcome, <strong>{user.username}</strong>! Your registration as an <strong>Educator</strong> is currently pending administrator verification. 
                      Once approved in MongoDB Atlas, your assignment creation workspace will automatically unlock.
                    </p>
                  </div>
                )
              ) : (
                /* STUDENT PORTAL CARD */
                <div className="teacher-card">
                  <h3>🎓 Student Portal</h3>
                  <p>Select any assignment from the reading feed on the right to load it directly into your accessible reader!</p>
                </div>
              )}

              {/* Assignments Feed with Category Filtering */}
              <div className="student-feed-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <h3 style={{ margin: 0 }}>📚 Class Reading Feed</h3>
                  {(selectedCategory || selectedTag) && (
                    <button 
                      onClick={() => { setSelectedCategory(null); setSelectedTag(null); }}
                      style={{ 
                        background: '#e2e8f0', 
                        border: 'none', 
                        padding: '4px 12px', 
                        borderRadius: '12px', 
                        cursor: 'pointer', 
                        fontSize: '0.8rem',
                        fontWeight: 'bold'
                      }}
                    >
                      Clear Filter ✖
                    </button>
                  )}
                </div>

                {/* Active Filter Pill */}
                {selectedCategory && (
                  <div style={{ background: '#e0f2fe', padding: '8px 12px', borderRadius: '8px', marginBottom: '12px', fontSize: '0.9rem', color: '#0369a1', fontWeight: 'bold' }}>
                    Active Hub: {selectedCategory} {selectedTag && `• Tag: ${selectedTag}`}
                  </div>
                )}

                {assignments.length === 0 ? (
                  <p>No assignments posted yet.</p>
                ) : (
                  assignments
                    .filter((item) => {
                      if (!selectedCategory) return true;
                      return true;
                    })
                    .map((item) => (
                      <div 
                        key={item._id} 
                        className="assignment-item"
                        onClick={() => {
                          setSampleText(item.content);
                          setActiveTab('reader');
                        }}
                      >
                        <h4 style={{ margin: '0 0 6px 0' }}>{item.title}</h4>
                        <p style={{ margin: 0, fontSize: '0.9rem', color: '#475569' }}>
                          {item.content.substring(0, 100)}...
                        </p>
                        <div className="assignment-meta">
                          <span>By: {item.teacherName}</span>
                          <span>Target: {item.targetGrade}</span>
                        </div>
                      </div>
                    ))
                )}
              </div>
            </div>

            {/* 3. EXAM CATEGORIES GRID */}
            <div style={{ marginTop: '40px' }}>
              <ExamCategories 
                handleSpeak={handleSpeak} 
                onSelectCategory={handleSelectCategory}
              />
            </div>
          </>
        )}

        {/* Reader Workspace */}        
        {activeTab === 'reader' && (
          <div>
            <div className="settings-panel" style={{ background: '#fff', padding: '20px', borderRadius: '12px', marginBottom: '20px' }}>
              <h2>📖 Reader Customizer</h2>
              <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center' }}>
                <label>
                  Font: 
                  <select value={fontFamily} onChange={(e) => setFontFamily(e.target.value)}>
                    <option value="OpenDyslexic">OpenDyslexic</option>
                    <option value="Arial">Arial</option>
                    <option value="Comic Sans MS">Comic Sans</option>
                    <option value="Verdana">Verdana</option>
                  </select>
                </label>
                <label>Size: {fontSize}px <input type="range" min="14" max="32" value={fontSize} onChange={(e) => setFontSize(Number(e.target.value))} /></label>
                <label>Spacing: {lineSpacing} <input type="range" min="1" max="2.5" step="0.1" value={lineSpacing} onChange={(e) => setLineSpacing(Number(e.target.value))} /></label>
              </div>

              {/* 🔊 Text-to-Speech Control Bar */}
              <SpeechReader textToRead={sampleText} />

              {/* 📏 Overlay Tints & Reading Ruler Tools */}
              <ReadingFocusTools 
                bgColor={bgColor} 
                setBgColor={setBgColor} 
                textColor={textColor} 
                setTextColor={setTextColor} 
              />
            </div>

            {/* ✏️ Editable Reader Workspace */}
            <textarea 
              className="text-preview" 
              value={sampleText}
              onChange={(e) => setSampleText(e.target.value)}
              placeholder="Type or paste any custom text here to practice reading..."
              rows={8}
              style={{ 
                width: '100%',
                fontFamily, 
                fontSize: `${fontSize}px`, 
                lineHeight: lineSpacing, 
                letterSpacing: `${letterSpacing}px`, 
                backgroundColor: bgColor,
                color: textColor,
                padding: '30px',
                borderRadius: '12px',
                textAlign: 'left',
                border: '2px dashed #cbd5e1',
                outline: 'none',
                resize: 'vertical',
                boxSizing: 'border-box',
                transition: 'background-color 0.3s ease, color 0.3s ease'
              }}
            />
          </div>
        )}

        {/* Pricing Workspace */}
        {activeTab === 'pricing' && (
          <PricingPlans />
        )}
      </div>

      {/* Footer component rendered at the bottom of the App */}
      <Footer />

    </div>  
  );
}

export default App;