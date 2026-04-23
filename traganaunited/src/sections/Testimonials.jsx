import React, { useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';

import user1 from '../assets/images/user1.jpg';
import user2 from '../assets/images/user2.jpg';
import user3 from '../assets/images/user3.png';

const testimonialsData = [
  { key: 'lucas', image: user1 },
  { key: 'maria', image: user3 },
  { key: 'ahmed', image: user2 },
];

export default function Testimonials() {
  const { t } = useTranslation();
  const [current, setCurrent] = useState(0);

  const prev = () =>
    setCurrent(current === 0 ? testimonialsData.length - 1 : current - 1);

  const next = () =>
    setCurrent(current === testimonialsData.length - 1 ? 0 : current + 1);

  const touchStart = useRef(0);
  const touchEnd = useRef(0);

  const handleTouchStart = (e) => {
    touchStart.current = e.changedTouches[0].screenY;
  };

  const handleTouchEnd = (e) => {
    touchEnd.current = e.changedTouches[0].screenY;

    if (touchStart.current - touchEnd.current > 50) next();
    if (touchEnd.current - touchStart.current > 50) prev();
  };

  return (
    <section className="testimonials-section" id="testimonials">
      <h2 className="global-title">{t('testimonials.title')}</h2>

      <div className="testimonials-layout">
        <div className="map-side">
          <img
            src="https://ancarlo-maquinaria.com/wp-content/uploads/2025/12/Frame-1000007566.png"
            alt="map"
          />
        </div>

        <div className="slider-side">
          <button className="arrow prev" onClick={prev}>
            ‹
          </button>

          <div
            className="cards"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {testimonialsData.map((tItem, i) => {
              let cls = 'card';

              if (i === current) cls = 'card center';
              else if (
                i ===
                (current - 1 + testimonialsData.length) % testimonialsData.length
              )
                cls = 'card side-top';
              else if (i === (current + 1) % testimonialsData.length)
                cls = 'card side-bottom';

              return (
                <div key={i} className={cls}>
                  <p className="text">{t(`testimonials.items.${tItem.key}.text`)}</p>

                  <div className="person">
                    <img
                      src={tItem.image}
                      alt={t(`testimonials.items.${tItem.key}.name`)}
                    />

                    <div className="info">
                      <span className="name">
                        {t(`testimonials.items.${tItem.key}.name`)}
                      </span>
                      <span className="role">
                        {t(`testimonials.items.${tItem.key}.role`)}
                      </span>

                      <div className="starss">★★★★★</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <button className="arrow next" onClick={next}>
            ›
          </button>
        </div>
      </div>
    </section>
  );
}
