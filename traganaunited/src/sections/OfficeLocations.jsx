import React from 'react';
import { FaPhone } from 'react-icons/fa';
import ReactCountryFlag from 'react-country-flag';
import { useTranslation } from 'react-i18next';

import london from '../assets/images/londonUnitedKingdom.jfif';
import hull from '../assets/images/bankuk.jpg';
import doha from '../assets/images/goldentowerdoha.jfif';
import rotterdam from '../assets/images/holland.jpg';
import usa from '../assets/images/usa.jpg';
import syria from '../assets/images/syria.jfif';

export default function OfficeLocations() {
  const { t } = useTranslation();

  const offices = [
    { key: 'london', img: london, country: 'GB', phone: '+44 7846073393' },
    { key: 'hull', img: hull, country: 'GB', phone: '+44 7846073393' },
    { key: 'doha', img: doha, country: 'QA', phone: '+974 55526799' },
    { key: 'rotterdam', img: rotterdam, country: 'NL', phone: '+31 6 57333592' },
    { key: 'usa', img: usa, country: 'US', phone: '' },
    { key: 'syria', img: syria, country: 'SY', phone: '' },
  ];

  return (
    <section className="offices-section">
      <h2 className="section-title">{t('offices.title')}</h2>

      <div className="offices-grid">
        {offices.map((o, i) => (
          <div key={i} className="office-card">
            <div className="office-image" style={{ backgroundImage: `url(${o.img})` }} />

            <div className="office-info">
              <h3>
                <ReactCountryFlag
                  svg
                  countryCode={o.country}
                  style={{ width: '22px', height: '22px', marginRight: '8px' }}
                />
                {t(`offices.${o.key}.title`)}
              </h3>

              <p style={{ whiteSpace: 'pre-line' }}>{t(`offices.${o.key}.address`)}</p>

              {o.phone && (
                <div className="office-phone">
                  <FaPhone />
                  <span className="phone-number" dir="ltr">
                    {o.phone}
                  </span>{' '}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
