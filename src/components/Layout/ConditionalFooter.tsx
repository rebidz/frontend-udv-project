import React from 'react';
import { useLocation } from 'react-router-dom';
import Footer from './Footer';

interface ConditionalFooterProps {
    isAuthenticated: boolean;
}

const ConditionalFooter: React.FC<ConditionalFooterProps> = ({ isAuthenticated }) => {
    const location = useLocation();

    if (!isAuthenticated || location.pathname === '/profile') {
        return null;
    }

    return <Footer />;
};

export default ConditionalFooter;