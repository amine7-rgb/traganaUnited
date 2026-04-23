import { useRef, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import CountUp from 'react-countup';
import aboutImg from '../assets/images/camionabout.jpg';
import ceoImg from '../assets/images/ceo.jpg';

export default function AboutSection() {
  const { t } = useTranslation();

  const aboutRef = useRef(null);
  const [showImage, setShowImage] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [showBadge, setShowBadge] = useState(false);
  const [showMore, setShowMore] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setShowImage(true);
            setTimeout(() => setShowContent(true), 600);
            setTimeout(() => setShowBadge(true), 1200);
          }
        });
      },
      { threshold: 0.3 },
    );

    if (aboutRef.current) observer.observe(aboutRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={aboutRef} className="about-section">
      <div className="container">
        <h2 className="section-title">{t('about.title')}</h2>

        <div className="about-grid">
          <div className={`about-image ${showImage ? 'show-image' : ''}`}>
            <img src={aboutImg} alt="about" />

            <div className={`badge badge-projects ${showContent ? 'show-content' : ''}`}>
              <h2 className="count-fix">
                <CountUp end={235} duration={2} /> <span>{t('about.k')}</span>
              </h2>
              <p>{t('about.followers')}</p>
            </div>

            <div className={`badge badge-exp ${showBadge ? 'show-badge' : ''}`}>
              <h2>
                +<CountUp end={12} duration={2} />
              </h2>
              <p>{t('about.experience')}</p>
            </div>
          </div>

          <div className={`about-content ${showContent ? 'show-content' : ''}`}>
            <h3>TRAGANA UNITED</h3>

            <p>{t('about.p1')}</p>
            <p>{t('about.p2')}</p>

            <p className={`about-hidden-text ${showMore ? 'open' : ''}`}>
              {t('about.p3')}
            </p>

            <button className="about-see-more" onClick={() => setShowMore(!showMore)}>
              {showMore ? t('about.less') : t('about.more')}
            </button>

            {/* <div
              className="about-ceo"
              role="button"
              tabIndex={0}
              onClick={() =>
                document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' })
              }
              onKeyDown={(e) =>
                e.key === 'Enter' &&
                document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' })
              }
            >
              <img src={ceoImg} alt="CEO" />

              <div className="ceo-info">
                <h4>{t('about.ceoName')}</h4>
                <p>{t('about.ceoTitle')}</p>
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
}
