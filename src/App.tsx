import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Auth/Login';
import Dashboard from './components/Dashboard/Dashboard';
import Profile from './components/Profile/Profile';
import Header from './components/Layout/Header';
import ConditionalFooter from './components/Layout/ConditionalFooter';
import { isTokenValid } from './utils/auth';
import { apiService } from './services/api';
import { User } from './types/user';


function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(isTokenValid());
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    if (isTokenValid()) {
      try {
        const userData = await apiService.getCurrentUser();
        setCurrentUser(userData);
        setIsAuthenticated(true);
      } catch (error) {
        console.error('Failed to fetch user data:', error);
        const userFromToken = getUserFromToken();
        if (userFromToken) {
          setCurrentUser({
            id: userFromToken.id,
            email: userFromToken.email,
            first_name: userFromToken.name,
            last_name: '',
            is_active: true,
            is_superuser: false,
          });
          setIsAuthenticated(true);
        }
      }
    }
    setLoading(false);
  };

  const getUserFromToken = () => {
    try {
      const token = document.cookie
          .split('; ')
          .find(row => row.startsWith('token='))
          ?.split('=')[1];

      if (token) {
        const payload = JSON.parse(atob(token.split('.')[1]));
        return {
          id: payload.id,
          name: payload.name,
          email: payload.email
        };
      }
    } catch (error) {
      console.error('Error parsing token:', error);
    }
    return null;
  };

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
    checkAuth();
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
  };

  if (loading) {
    return <div className="loading-container">Загрузка...</div>;
  }

  return (
      <Router>
        <div className="App">
          {isAuthenticated && <Header onLogout={handleLogout} />}

          <main className="main-content">
            <Routes>
              <Route
                  path="/login"
                  element={
                    isAuthenticated ?
                        <Navigate to="/dashboard" replace /> :
                        <Login onLoginSuccess={handleLoginSuccess} />
                  }
              />
              <Route
                  path="/dashboard"
                  element={
                    isAuthenticated ?
                        <Dashboard user={currentUser} /> :
                        <Navigate to="/login" replace />
                  }
              />
              <Route
                  path="/profile"
                  element={
                    isAuthenticated ?
                        <Profile /> :
                        <Navigate to="/login" replace />
                  }
              />
              <Route
                  path="/"
                  element={
                    <Navigate to={isAuthenticated ? "/dashboard" : "/login"} replace />
                  }
              />
            </Routes>
          </main>
          <ConditionalFooter isAuthenticated={isAuthenticated} />
        </div>
      </Router>
  );
}

export default App;
