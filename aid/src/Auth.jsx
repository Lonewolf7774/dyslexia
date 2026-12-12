import React, { useState } from 'react';

const API_AUTH_URL = 'http://localhost:5000/api/auth';

function Auth({ onLoginSuccess }) {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student');
  const [error, setError] = useState('');

  // Reset form inputs when switching between Login & Signup
  const resetForm = () => {
    setUsername('');
    setEmail('');
    setPassword('');
    setRole('student');
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const endpoint = isLogin ? '/login' : '/register';
    const payload = isLogin 
      ? { email, password } 
      : { username, email, password, role };

    try {
      const response = await fetch(`${API_AUTH_URL}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong');
      }

      if (isLogin) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        onLoginSuccess(data.user);
      } else {
        alert('Account created successfully! Please log in with your credentials.');
        setIsLogin(true);
        // Clear password so user explicitly logs in with fresh credentials
        setPassword('');
      }
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card-modern">
        {/* Left Side Banner */}
        <div className="auth-banner">
          <h1>PW Dyslexia Aid</h1>
          <p>An accessible EdTech workspace designed to connect students and educators seamlessly.</p>
          
          <ul className="auth-banner-features">
            <li>👨‍🏫 Educator Assignment Portal</li>
            <li>🎓 Custom Dyslexia Reading Tools</li>
            <li>☁️ Saved Personal Preferences</li>
          </ul>
        </div>

        {/* Right Form Side */}
        <div className="auth-form-container">
          <div className="auth-header">
            <h2>{isLogin ? 'Welcome Back' : 'Create an Account'}</h2>
            <p>{isLogin ? 'Please enter your details to sign in.' : 'Choose your role and start learning.'}</p>
          </div>

          {error && <div className="error-badge-modern">⚠️ {error}</div>}

          <form onSubmit={handleSubmit} className="auth-form-modern">
            {!isLogin && (
              <>
                {/* Username Input */}
                <div className="input-field-group">
                  <label>Full Name / Username</label>
                  <div className="input-wrapper">
                    <input 
                      type="text" 
                      placeholder="e.g. Vansh Pokale"
                      value={username} 
                      onChange={(e) => setUsername(e.target.value)} 
                      required 
                    />
                  </div>
                </div>

                {/* Role Selector */}
                <div className="input-field-group">
                  <label>I am registering as:</label>
                  <div className="role-selector-container">
                    <button
                      type="button"
                      className={`role-option-btn ${role === 'student' ? 'selected' : ''}`}
                      onClick={() => setRole('student')}
                    >
                      🎓 Student
                    </button>
                    <button
                      type="button"
                      className={`role-option-btn ${role === 'teacher' ? 'selected' : ''}`}
                      onClick={() => setRole('teacher')}
                    >
                      👨‍🏫 Teacher
                    </button>
                  </div>
                </div>
              </>
            )}

            {/* Email Input */}
            <div className="input-field-group">
              <label>Email Address</label>
              <div className="input-wrapper">
                <input 
                  type="email" 
                  placeholder="name@gmail.com"
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                  required 
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="input-field-group">
              <label>Password</label>
              <div className="input-wrapper">
                <input 
                  type="password" 
                  placeholder="••••••••"
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)} 
                  required 
                />
              </div>
            </div>

            <button type="submit" className="auth-btn-primary">
              {isLogin ? 'Sign In' : 'Get Started'}
            </button>
          </form>

          <p className="auth-switch-text">
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <button 
              type="button" 
              className="auth-switch-btn" 
              onClick={() => { setIsLogin(!isLogin); resetForm(); }}
            >
              {isLogin ? 'Sign up' : 'Log in'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Auth;