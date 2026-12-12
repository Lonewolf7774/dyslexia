import React, { useState, useEffect } from 'react';
import './StudentBanner.css';

import img1 from '../assets/dyslexia 1.png';
import img2 from '../assets/dyslexia 2.png';
import img3 from '../assets/dyslexia 3.png';
import img4 from '../assets/dyslexia 4.png';

const images = [img1, img2, img3, img4];

function StudentBanner() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index) => setCurrentIndex(index);
  const goToNext = () => setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  const goToPrev = () => setCurrentIndex((prevIndex) => (prevIndex === 0 ? images.length - 1 : prevIndex - 1));

  return (
    <div className="banner-carousel-container">
      <div 
        className="banner-track" 
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {images.map((imgSrc, index) => (
          <div className="banner-slide" key={index}>
            <img src={imgSrc} alt={`PW Announcement ${index + 1}`} />
          </div>
        ))}
      </div>

      <button className="carousel-arrow prev-arrow" onClick={goToPrev} aria-label="Previous">
        &#10094;
      </button>
      <button className="carousel-arrow next-arrow" onClick={goToNext} aria-label="Next">
        &#10095;
      </button>

      <div className="carousel-dots">
        {images.map((_, index) => (
          <button
            key={index}
            className={`dot ${currentIndex === index ? 'active' : ''}`}
            onClick={() => goToSlide(index)}
          />
        ))}
      </div>
    </div>
  );
}

export default StudentBanner;