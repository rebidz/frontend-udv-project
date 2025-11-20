import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiService } from '../../services/api';
import { isTokenValid } from '../../utils/auth';
import { toast } from "react-toastify";
import './Login.css';

interface LoginProps {
  onLoginSuccess: () => void;
}

const Login: React.FC<LoginProps> = ({ onLoginSuccess }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await apiService.login(formData);
      toast.success('Вы успешно авторизовались!');
      if (isTokenValid()) {
        onLoginSuccess();
        navigate('/');
      } else {
        setError('Ошибка аутентификации');
      }
    } catch (err) {
      setError('Неверный email или пароль');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleRememberMeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setRememberMe(e.target.checked);
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
      <div className="login-container">
        <div className="login-card">
          <div className="login-logo">
            <img src="./logo-login.svg" alt="udv group" className="logo-image" />
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-group-1">
              <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Email"
                  className="login-input-1"
              />
            </div>

            <div className="form-group-1 password-group">
              <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  placeholder="Пароль"
                  className="login-input-1"
              />
              <button
                  type="button"
                  className="password-toggle"
                  onClick={togglePasswordVisibility}
              >
                <img
                    src={showPassword ? "./eye-open.svg" : "./eye-closed.svg"}
                    alt={showPassword ? "Показать пароль" : "Скрыть пароль"}
                    className="eye-icon"
                />
              </button>
            </div>

            <div className="remember-me">
              <label className="checkbox-label">
                <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={handleRememberMeChange}
                    className="checkbox-input"
                />
                <span className="checkbox-custom"></span>
                Запомнить меня
              </label>
            </div>

            {error && <div className="error-message">{error}</div>}

            <button
                type="submit"
                disabled={loading}
                className="login-button"
            >
              {loading ? 'Вход...' : 'Вход'}
            </button>
          </form>
        </div>
      </div>
  );
};

export default Login;