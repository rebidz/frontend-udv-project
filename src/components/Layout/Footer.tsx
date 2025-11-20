import React from 'react';
import './Footer.css';

const Footer: React.FC = () => {
    return (
        <footer className="app-footer">
            <div className="footer-content">
                <div className="footer-section">
                    <div className="footer-brand">
                            <img src="./Logo-w.svg" alt="UDV Group" className="logo-icon-f"/>
                    </div>
                </div>

                <div className="footer-section">
                    <h4>Контакты</h4>
                    <ul>
                        <li>Телеграмм</li>
                        <li>Почта</li>
                        <li>Телефон</li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h4>Меню</h4>
                    <ul>
                        <li>Оргструктура</li>
                        <li>Список сотрудников</li>
                    </ul>
                </div>
            </div>

            <div className="footer-bottom">
            </div>
        </footer>
    );
};

export default Footer;