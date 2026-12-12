import React, { useState } from 'react';
import './PricingPlans.css';

const PricingPlans = () => {
  const [activeTab, setActiveTab] = useState('individuals');

  return (
    <div className="pricing-section">
      <h2 className="pricing-title">Plans for you or your classroom</h2>
      
      {/* Toggle Button Group */}
      <div className="toggle-wrapper">
        <div className="toggle-container">
          <button 
            className={`toggle-btn ${activeTab === 'individuals' ? 'active' : ''}`}
            onClick={() => setActiveTab('individuals')}
          >
            For Learners
          </button>
          <button 
            className={`toggle-btn ${activeTab === 'teams' ? 'active' : ''}`}
            onClick={() => setActiveTab('teams')}
          >
            For Schools
          </button>
        </div>
      </div>

      {/* Pricing Cards Grid */}
      <div className="cards-container">
        
        {/* Card 1: Free/Basic */}
        <div className="pricing-card basic-card">
          <div className="card-content">
            <h3 className="card-title">Student Basic</h3>
            <p className="card-desc">Essential reading tools, standard text-to-speech, and dyslexia-friendly fonts.</p>
            <div className="card-price">
              <span className="currency">₹</span>
              <span className="amount">0</span>
              <span className="period">/month</span>
            </div>
            <button className="secondary-btn">Current Plan</button>
            <p className="card-footer-text">Free forever for individual<br/>student accounts.</p>
          </div>
        </div>

        {/* Card 2: Premium (Highlighted) */}
        <div className="pricing-card highlighted-card">
          <div className="highlight-banner">Most popular for reading</div>
          <div className="card-content">
            <h3 className="card-title">Student Premium</h3>
            <p className="card-desc">Advanced natural voices, unlimited reading customizer profiles, and offline access.</p>
            <div className="card-price">
              <span className="currency">₹</span>
              <span className="amount">299</span>
              <span className="period">/month</span>
            </div>
            <button className="primary-btn">Start 7-day free trial</button>
            <p className="card-footer-text">Cancel anytime</p>
          </div>
        </div>

        {/* Card 3: Educator/Teacher */}
        <div className="pricing-card basic-card">
          <div className="card-content">
            <h3 className="card-title">Educator Plus</h3>
            <p className="card-desc">Unlock the Classroom Hub to post assignments, manage students, and track reading progress.</p>
            <div className="card-price">
              <span className="currency">₹</span>
              <span className="amount">999</span>
              <span className="period">/month</span>
            </div>
            <button className="secondary-btn">Upgrade to Educator</button>
            <p className="card-footer-text">14-day money-back guarantee</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default PricingPlans;