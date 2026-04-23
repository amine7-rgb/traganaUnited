import React from 'react';
import { FaWhatsapp, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';
import logo from '../assets/images/logoTG.png';

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer id="footer">
      <div className="footer-top container">
        <div className="footer-col brand">
          <img src={logo} alt="Logo" className="footer-logo" />
          <p>{t('footer.description')}</p>
        </div>

        <div className="footer-col nav">
          <h4>{t('footer.navigation')}</h4>
          <a href="#hero">{t('nav.home')}</a>
          <a href="#about">{t('nav.about')}</a>
          <a href="#products">{t('nav.machines')}</a>
          <a href="#services">{t('nav.services')}</a>
          <a href="#contact">{t('nav.contact')}</a>
        </div>

        <div className="footer-col contact">
          <div className="social-card">
            <div className="social-bg"></div>
            <div className="social-logo">{t('footer.connect')}</div>

            <a href="https://wa.me/97455526799" target="_blank" rel="noreferrer">
              <div className="box box1">
                <FaWhatsapp />
              </div>
            </a>

            <a
              href="https://www.linkedin.com/company/tragana/?viewAsMember=true"
              target="_blank"
              rel="noreferrer"
            >
              <div className="box box2">
                <FaLinkedin />
              </div>
            </a>

            <a href="mailto:info@tragana-united.com?subject=Contact%20Tragana%20United">
              <div className="box box3">
                <FaEnvelope />
              </div>
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} TRAGANA UNITED — {t('footer.rights')}
      </div>
    </footer>
  );
}
