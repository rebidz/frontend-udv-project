import React from 'react';
import { useNavigate } from 'react-router-dom';
import { apiService } from '../../services/api';
import { toast } from 'react-toastify';
import './Header.css';

interface HeaderProps {
    onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ onLogout }) => {
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await apiService.logout();
            toast.info('Вы вышли из системы');
            onLogout();
        } catch (error) {
            console.error('Logout error:', error);
            toast.error('Ошибка при выходе из системы');
        }
    };

    return (
        <header className="app-header">
            <div className="header-container">
                <div
                    className="logo-section"
                    onClick={() => navigate('/dashboard')}
                >
                    <img src="./Logo.svg" alt="UDV Group" className="logo-icon" />
                </div>

                <div className="nav-icons">
                    <button className="icon-button bell-icon"
                            onClick={() => toast.info('Уведомления в разработке')}
                            title="Уведомления">

                        <img src="./Alarm.svg" alt="Уведомления" />
                    </button>

                    <button className="icon-button profile-icon"
                            onClick={() => navigate('/profile')}
                            title="Профиль">
                        <img src="./Profile.svg" alt="Профиль" />
                    </button>

                    <button className="icon-button logout-icon"
                            onClick={handleLogout}
                            title="Выход">
                        <img src="./Logout.svg" alt="Выход" />
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;