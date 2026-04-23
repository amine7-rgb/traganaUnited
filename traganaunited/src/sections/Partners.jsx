import React from 'react';
import { useTranslation } from 'react-i18next';

const logos = [
  'https://ancarlo-maquinaria.com/wp-content/uploads/2025/12/caterpillar-2-1-2.png',
  'https://ancarlo-maquinaria.com/wp-content/uploads/2025/12/Volvo_logo-1-1.png',
  'https://ancarlo-maquinaria.com/wp-content/uploads/2025/12/john-deere-6-logo-svg-vector-1-2.png',
  'https://ancarlo-maquinaria.com/wp-content/uploads/2025/12/Case_Construction_logo-1-2.png',
  'https://ancarlo-maquinaria.com/wp-content/uploads/2025/12/jcb-4-logo-svg-vector-1-2.png',
  'https://ancarlo-maquinaria.com/wp-content/uploads/2025/12/Kubota-Logo-1.png',
];

export default function Partners() {
  const { t } = useTranslation();

  return (
    <section id="partners" className="partners-section">
      <h2 className="partners-title">{t('partners.title')}</h2>

      <div className="partners-marquee">
        <div className="track">
          {[...logos, ...logos].map((logo, i) => (
            <div key={i} className="logo-box">
              <img src={logo} alt="partner logo" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
