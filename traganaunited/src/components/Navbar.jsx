import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import logo from '../assets/images/logoTG.png';
import flagEN from '../assets/images/gb.svg';
import flagAR from '../assets/images/sa.svg';

export default function Navbar() {
  const { t, i18n } = useTranslation();

  const [activeSection, setActiveSection] = useState('hero');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { id: 'hero', label: t('nav.home') },
    { id: 'about', label: t('nav.about') },
    { id: 'products', label: t('nav.machines') },
    { id: 'services', label: t('nav.services') },
    { id: 'contact', label: t('nav.contact') },
  ];

  const languages = [
    { code: 'en', label: 'English', flag: flagEN },
    { code: 'ar', label: 'العربية', flag: flagAR },
  ];

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  const changeLang = (lng) => {
    i18n.changeLanguage(lng);
  };

  const scrollToSection = (id) => {
    closeMenu();

    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const sections = document.querySelectorAll('section');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-80px 0px 0px 0px', threshold: 0.3 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 0);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const close = () => setLangOpen(false);
    window.addEventListener('click', close);
    return () => window.removeEventListener('click', close);
  }, []);

  useEffect(() => {
    document.documentElement.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
  }, [i18n.language]);

  const activeLang = languages.find((l) => l.code === i18n.language);

  return (
    <nav className={`custom-navbar ${scrolled ? 'navbar-solid' : 'navbar-transparent'}`}>
      <div className="container">
        <button
          type="button"
          className="navbar-brand"
          onClick={() => scrollToSection('hero')}
        >
          <div className={`logo-wrapper ${scrolled ? 'scrolled' : ''}`}>
            <img src={logo} alt="Logo" />
          </div>
        </button>

        <button className={`menu-toggle ${menuOpen ? 'open' : ''}`} onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul className={`menu-bar ${menuOpen ? 'show' : ''}`}>
          {navItems.map((item) => (
            <li key={item.id} className={activeSection === item.id ? 'active-link' : ''}>
              <button onClick={() => scrollToSection(item.id)}>{item.label}</button>
            </li>
          ))}

          <li className="lang-switch">
            <button
              type="button"
              className="lang-btn"
              onClick={(e) => {
                e.stopPropagation();
                setLangOpen(!langOpen);
              }}
            >
              {' '}
              <img src={activeLang.flag} alt="flag" className="flag" />
              <span className="arrow-down">▾</span>
            </button>

            <div className={`lang-dropdown ${langOpen ? 'show' : ''}`}>
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  className={i18n.language === lang.code ? 'active' : ''}
                  onClick={() => {
                    changeLang(lang.code);
                    setLangOpen(false);
                  }}
                >
                  <span className="lang-option">
                    <img src={lang.flag} alt="" className="flag" />
                    {lang.label}
                  </span>

                  {i18n.language === lang.code && <span>✔</span>}
                </button>
              ))}
            </div>
          </li>
        </ul>
      </div>
    </nav>
  );
}
