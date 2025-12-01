import React from 'react';
import { Languages } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const LanguageToggle = () => {
    const { language, toggleLanguage } = useLanguage();

    return (
        <button
            onClick={toggleLanguage}
            className="language-toggle"
            aria-label="Toggle Language"
        >
            <Languages size={20} />
            <span>{language === 'en' ? 'ES' : 'EN'}</span>
        </button>
    );
};

export default LanguageToggle;
