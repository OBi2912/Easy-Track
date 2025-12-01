import React from 'react';
import { Github, Twitter, Linkedin, Mail, Instagram, Youtube } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import LanguageToggle from './LanguageToggle';

const Footer = () => {
    const currentYear = 2027;
    const { t } = useLanguage();

    return (
        <footer className="app-footer">
            <div className="footer-main">
                <div className="footer-left-section">
                    <div className="footer-brand">
                        <strong>{t('appName')}</strong>
                    </div>
                    <p className="footer-tagline">{t('footerTagline')}</p>
                </div>

                <div className="footer-center-section">
                    <div className="footer-links-group">
                        <a href="#track">{t('trackPackage')}</a>
                        <a href="#about">{t('aboutUs')}</a>
                        <a href="#help">{t('helpCenter')}</a>
                        <a href="#contact">{t('contact')}</a>
                    </div>
                </div>

                <div className="footer-right-section">
                    <p className="footer-social-label">{t('followUs')}</p>
                    <div className="footer-social">
                        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                            <Twitter size={16} />
                        </a>
                        <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                            <Github size={16} />
                        </a>
                        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                            <Linkedin size={16} />
                        </a>
                        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                            <Instagram size={16} />
                        </a>
                        <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                            <Youtube size={16} />
                        </a>
                        <a href="mailto:contact@easytrack.com" aria-label="Email">
                            <Mail size={16} />
                        </a>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="footer-copyright">
                    <span>&copy; {currentYear} {t('appName')}. {t('copyright')}</span>
                </div>
                <LanguageToggle />
                <div className="footer-legal-links">
                    <a href="#privacy">{t('privacyPolicy')}</a>
                    <span className="footer-divider">•</span>
                    <a href="#terms">{t('termsOfService')}</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
