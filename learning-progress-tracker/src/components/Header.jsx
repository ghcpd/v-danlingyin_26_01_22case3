import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

/**
 * Header Component
 * Displays the app header with navigation
 */
function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const isDetailPage = location.pathname.startsWith('/course/');

  return (
    <header className="header">
      <div className="header-nav">
        <h1>📚 Learning Progress Tracker</h1>
        {isDetailPage && (
          <button className="back-button" onClick={() => navigate('/')}>
            ← Back to Dashboard
          </button>
        )}
      </div>
    </header>
  );
}

export default Header;
