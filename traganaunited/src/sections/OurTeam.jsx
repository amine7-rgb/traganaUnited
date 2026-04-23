import React from 'react';
import { useTranslation } from 'react-i18next';

import fadhel from '../assets/images/fadhel.jfif';
import ceo from '../assets/images/mokdad.jfif';
import hassan from '../assets/images/hassan.jfif';

const OurTeam = () => {
  const { t } = useTranslation();

  return (
    <section id="team" className="team-section">
      <h2 className="section-title">{t('team.title')}</h2>
      <p className="section-desc">{t('team.desc')}</p>

      <div className="team-gold-band"></div>

      <div className="team-container">
        <div className="team-card">
          <div className="image-layer" style={{ backgroundImage: `url(${fadhel})` }} />
          <div className="border">
            <h3>{t('team.members.fadhel.name')}</h3>
            <span className="roles">{t('team.members.fadhel.role')}</span>
          </div>
        </div>

        <div className="team-card ceo">
          <div className="image-layer" style={{ backgroundImage: `url(${ceo})` }} />
          <div className="border">
            <h3>{t('team.members.ceo.name')}</h3>
            <span className="roles">{t('team.members.ceo.role')}</span>
          </div>
        </div>

        <div className="team-card">
          <div className="image-layer" style={{ backgroundImage: `url(${hassan})` }} />
          <div className="border">
            <h3>{t('team.members.hassan.name')}</h3>
            <span className="roles">{t('team.members.hassan.role')}</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurTeam;
