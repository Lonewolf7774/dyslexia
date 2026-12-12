import React from 'react';

const dyslexiaCategoriesData = [
  {
    id: 'early-readers',
    title: 'Early Readers Hub',
    tags: ['Phonics', 'Sight Words', 'Letter Recognition'],
    accentBg: '#fbe8e8',
    accentColor: '#e53e3e',
    icon: '🔤',
    speechText: 'Early Readers Hub. Topics include Phonics, Sight Words, and Letter Recognition.',
  },
  {
    id: 'primary-school',
    title: 'Primary School (Class 1-5)',
    tags: ['Short Stories', 'Vocabulary Builder', 'Audio Sync'],
    accentBg: '#fef3c7',
    accentColor: '#d97706',
    icon: '📖',
    speechText: 'Primary School Hub for Class 1 to 5. Topics include Short Stories, Vocabulary Builder, and Audio Sync.',
  },
  {
    id: 'middle-school',
    title: 'Middle School (Class 6-8)',
    tags: ['Comprehension', 'Guided Reading', 'Focus Tools'],
    accentBg: '#e0f2fe',
    accentColor: '#0284c7',
    icon: '📚',
    speechText: 'Middle School Hub for Class 6 to 8. Topics include Comprehension, Guided Reading, and Focus Tools.',
  },
  {
    id: 'high-school',
    title: 'High School & Boards',
    tags: ['CBSE Notes', 'Chapter Summaries', 'Concept Maps'],
    accentBg: '#ccfbf1',
    accentColor: '#0d9488',
    icon: '🎓',
    speechText: 'High School and Boards Hub. Topics include CBSE Notes, Chapter Summaries, and Concept Maps.',
  },
  {
    id: 'phonics-speech',
    title: 'Speech & Pronunciation',
    tags: ['Syllable Splitter', 'Read Aloud Practice', 'Audio Speed'],
    accentBg: '#f3e8ff',
    accentColor: '#7e22ce',
    icon: '🗣️',
    speechText: 'Speech and Pronunciation Hub. Features Syllable Splitter, Read Aloud Practice, and Audio Speed controls.',
  },
  {
    id: 'teacher-resources',
    title: 'Educator & Parent Guide',
    tags: ['Teaching Aids', 'Progress Tracking', 'Custom Worksheets'],
    accentBg: '#f1f5f9',
    accentColor: '#475569',
    icon: '👨‍🏫',
    speechText: 'Educator and Parent Guide. Features Teaching Aids, Progress Tracking, and Custom Worksheets.',
  },
];

export default function ExamCategories({ handleSpeak, onSelectCategory }) {
  return (
    <div className="dyslexia-hubs-container" style={{ padding: '20px 0' }}>
      <div className="hub-header" style={{ textAlign: 'center', marginBottom: '30px' }}>
        <h2 
          onMouseEnter={() => handleSpeak && handleSpeak('Explore Learning Hubs')}
          onFocus={() => handleSpeak && handleSpeak('Explore Learning Hubs')}
          tabIndex="0"
          style={{ fontSize: '1.8rem', color: '#121212', marginBottom: '8px' }}
        >
          Explore Accessible Learning Hubs
        </h2>
        <p 
          onMouseEnter={() => handleSpeak && handleSpeak('Select a learning pathway tailored to your reading level and goals.')}
          onFocus={() => handleSpeak && handleSpeak('Select a learning pathway tailored to your reading level and goals.')}
          tabIndex="0"
          style={{ color: '#475569', fontSize: '1rem' }}
        >
          Select a specialized pathway tailored to your grade level and accessible reading goals.
        </p>
      </div>

      <div 
        className="hub-grid" 
        style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '24px' 
        }}
      >
        {dyslexiaCategoriesData.map((cat) => (
          <article 
            key={cat.id} 
            className="hub-card"
            tabIndex="0"
            onMouseEnter={() => handleSpeak && handleSpeak(cat.speechText)}
            onFocus={() => handleSpeak && handleSpeak(cat.speechText)}
            style={{ 
              background: '#ffffff', 
              border: '2px solid #e2e0d8', 
              borderRadius: '16px', 
              padding: '24px', 
              textAlign: 'left',
              position: 'relative',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              minHeight: '200px',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.03)'
            }}
          >
            <div className="card-content" style={{ position: 'relative', zIndex: 2, maxWidth: '75%' }}>
              <h3 style={{ fontSize: '1.3rem', color: '#1a365d', marginBottom: '14px' }}>
                {cat.title}
              </h3>
              
              {cat.tags.length > 0 && (
                <div 
                  className="tag-group" 
                  style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '20px' }}
                >
                  {cat.tags.map((tag) => (
                    <button 
                      key={tag} 
                      className="hub-tag"
                      style={{ 
                        background: '#f0eee6', 
                        border: '1px solid #d0cecf', 
                        color: '#121212',
                        padding: '5px 12px', 
                        borderRadius: '20px', 
                        fontSize: '0.85rem',
                        fontWeight: 'bold',
                        cursor: 'pointer'
                      }}
                      onClick={() => onSelectCategory && onSelectCategory(cat.id, tag)}
                      onMouseEnter={(e) => {
                        e.stopPropagation();
                        handleSpeak && handleSpeak(tag);
                      }}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              )}
              
              <button 
                className="explore-btn"
                style={{ 
                  background: 'none', 
                  border: 'none', 
                  color: '#2b569a', 
                  fontWeight: 'bold', 
                  fontSize: '0.95rem',
                  cursor: 'pointer', 
                  padding: 0,
                  textDecoration: 'underline',
                  textUnderlineOffset: '4px'
                }}
                onClick={() => onSelectCategory && onSelectCategory(cat.id, null)}
                onMouseEnter={(e) => {
                  e.stopPropagation();
                  handleSpeak && handleSpeak(`Explore ${cat.title}`);
                }}
              >
                Explore Hub →
              </button>
            </div>

            {/* Circular Accent Icon */}
            <div 
              style={{
                position: 'absolute',
                right: '-20px',
                bottom: '-20px',
                width: '130px',
                height: '130px',
                borderRadius: '50%',
                backgroundColor: cat.accentBg,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '2rem',
                paddingRight: '15px',
                paddingBottom: '15px',
                zIndex: 1,
                userSelect: 'none'
              }}
              aria-hidden="true"
            >
              {cat.icon}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}