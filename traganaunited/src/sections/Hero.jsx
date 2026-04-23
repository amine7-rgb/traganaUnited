import React from 'react';
import { useTranslation } from 'react-i18next';
import hero1 from '../assets/videos/hero8.mp4';
import hero2 from '../assets/videos/hero9.mp4';
import hero3 from '../assets/videos/hero8.mp4';

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section id="hero" className="hero-carousel">
      <div id="heroCarousel" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-inner">
          <div className="carousel-item active">
            <video
              src={hero2}
              autoPlay
              loop
              muted
              playsInline
              className="d-block w-100"
            />
            <div className="carousel-caption glass-caption">
              <h1>{t('hero.slide1.title')}</h1>
              <p>{t('hero.slide1.desc')}</p>
              <a href="#services" className="btn btn-gold">
                {t('hero.viewStock')}
              </a>
            </div>
          </div>

          {/* Slide 2 */}
          <div className="carousel-item">
            <video
              src={hero1}
              autoPlay
              loop
              muted
              playsInline
              className="d-block w-100"
            />
            <div className="carousel-caption glass-caption">
              <h1>{t('hero.slide2.title')}</h1>
              <p>{t('hero.slide2.desc')}</p>
              <a href="#services" className="btn btn-gold">
                {t('hero.viewStock')}
              </a>
            </div>
          </div>

          {/* Slide 3 */}
          <div className="carousel-item">
            <video
              src={hero3}
              autoPlay
              loop
              muted
              playsInline
              className="d-block w-100"
            />
            <div className="carousel-caption glass-caption">
              <h1>{t('hero.slide3.title')}</h1>
              <p>{t('hero.slide3.desc')}</p>
              <a href="#contact" className="btn btn-gold">
                {t('hero.quote')}
              </a>
            </div>
          </div>
        </div>

        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#heroCarousel"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon"></span>
        </button>

        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#heroCarousel"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon"></span>
        </button>
      </div>
    </section>
  );
}
