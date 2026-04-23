import { useState, memo, useCallback } from 'react';
import { useTranslation } from 'react-i18next';

import image1 from '../assets/images/importexpot.jpg';
import image2 from '../assets/images/machine.jpg';
import image3 from '../assets/images/Solutions.jpg';
import image4 from '../assets/images/support.jpg';

const servicesData = [
  { id: 1, key: 'import', image: image1 },
  { id: 2, key: 'machines', image: image2 },
  { id: 3, key: 'solutions', image: image3 },
  { id: 4, key: 'support', image: image4 },
];

const ServiceCard = memo(function ServiceCard({ service, activeId, onToggle }) {
  const { t } = useTranslation();
  const isActive = activeId === service.id;

  return (
    <div className={`services-card ${isActive ? 'active' : ''}`}>
      <div className="services-image">
        <img
          src={service.image}
          alt={t(`services.items.${service.key}.title`)}
          loading="lazy"
        />
      </div>

      <div className="services-body">
        <h4>{t(`services.items.${service.key}.title`)}</h4>
        <p>{t(`services.items.${service.key}.desc`)}</p>

        <div className={`services-expand ${isActive ? 'open' : ''}`}>
          <p>{t('services.more')}</p>
        </div>

        <button
          className={`services-toggle ${isActive ? 'active' : ''}`}
          onClick={() => onToggle(service.id)}
        >
          {isActive ? t('services.hide') : t('services.details')}
        </button>
      </div>
    </div>
  );
});

export default function Services() {
  const { t } = useTranslation();
  const [activeId, setActiveId] = useState(null);

  const handleToggle = useCallback((id) => {
    setActiveId((prev) => (prev === id ? null : id));
  }, []);

  return (
    <section id="services">
      <h2 className="services-title">{t('services.title')}</h2>

      <p className="services-desc">{t('services.desc')}</p>

      <div className="services-grid">
        {servicesData.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            activeId={activeId}
            onToggle={handleToggle}
          />
        ))}
      </div>
    </section>
  );
}
