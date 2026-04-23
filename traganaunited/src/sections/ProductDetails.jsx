import { useParams } from 'react-router-dom';
import { useState } from 'react';
import Navbar from '../components/Navbar';
import { useTranslation } from 'react-i18next';

import exac2 from '../assets/images/aboutus.jpg';
import excavatorImg from '../assets/images/chargeurs compacts.jpg';
import truckImg from '../assets/images/wheel-loader1.jpg';
import truckImg1 from '../assets/images/wheel-loader2.jpg';
import truckImg2 from '../assets/images/wheel-loader3.jpg';
import tractopelles from '../assets/images/tractopelles.jpg';
import pelles from '../assets/images/pelles.jpg';
import chargeuses from '../assets/images/wheel_loaders1.jpg';
import chargeuses1 from '../assets/images/wheel_loaders2.jpg';
import pellesche from '../assets/images/excavators2.jpg';
import pellesche1 from '../assets/images/excavators1.jpg';
import pellesche2 from '../assets/images/excavators3.jpg';

const machines = [
  {
    id: 1,
    name: 'Chargeur Compact',
    price: '$95,000',
    descriptionKey: 'details.descriptions.machine1',
    brand: 'Caterpillar',
    km: '1200 h',
    type: 'Compact Loader',
    hp: '150 HP',
    condition: 'Used',
    weight: '21 Tons',
    colorKey: 'details.colors.yellow',
    images: [excavatorImg, exac2, excavatorImg],
  },
  {
    id: 2,

    nameKey: 'details.names.machine2',
    price: '$120,000',

    descriptionKey: 'details.descriptions.machine2',

    brandKey: 'details.brands.volvo',

    usage: 800,
    usageUnitKey: 'details.units.hours',

    typeKey: 'details.types.backhoe',

    hp: 180,

    conditionKey: 'details.conditions.new',

    weight: 18,
    weightUnitKey: 'details.units.tons',

    colorKey: 'details.colors.yellow',

    images: [truckImg, truckImg1, truckImg2],
  },
  {
    id: 3,
    nameKey: 'details.names.machine3',
    price: '$88,000',

    descriptionKey: 'details.descriptions.machine3',

    brandKey: 'details.brands.komatsu',

    usage: 900,
    usageUnitKey: 'details.units.hours',

    typeKey: 'details.types.crawler',

    hp: 200,
    conditionKey: 'details.conditions.used',

    weight: 24,
    weightUnitKey: 'details.units.tons',

    colorKey: 'details.colors.yellow',

    images: [pellesche, pellesche1, pellesche2],
  },

  {
    id: 4,
    nameKey: 'details.names.machine4',
    price: '$88,000',

    descriptionKey: 'details.descriptions.machine4',

    brandKey: 'details.brands.komatsu',

    usage: 900,
    usageUnitKey: 'details.units.hours',

    typeKey: 'details.types.backhoe',

    hp: 200,
    conditionKey: 'details.conditions.used',

    weight: 24,
    weightUnitKey: 'details.units.tons',

    colorKey: 'details.colors.yellow',

    images: [tractopelles],
  },

  {
    id: 5,
    nameKey: 'details.names.machine5',
    price: '$88,000',

    descriptionKey: 'details.descriptions.machine5',

    brandKey: 'details.brands.komatsu',

    usage: 900,
    usageUnitKey: 'details.units.hours',

    typeKey: 'details.types.excavator',

    hp: 200,
    conditionKey: 'details.conditions.used',

    weight: 24,
    weightUnitKey: 'details.units.tons',

    colorKey: 'details.colors.yellow',

    images: [pelles],
  },

  {
    id: 6,
    nameKey: 'details.names.machine6',
    price: '$88,000',

    descriptionKey: 'details.descriptions.machine6',

    brandKey: 'details.brands.komatsu',

    usage: 900,
    usageUnitKey: 'details.units.hours',

    typeKey: 'details.types.wheel',

    hp: 200,
    conditionKey: 'details.conditions.used',

    weight: 24,
    weightUnitKey: 'details.units.tons',

    colorKey: 'details.colors.yellow',

    images: [chargeuses, chargeuses1],
  },
];

export default function ProductDetails() {
  const { id } = useParams();
  const { t } = useTranslation();

  const normalizeNumber = (str) => str.replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));

  const machine = machines.find((m) => m.id === Number(normalizeNumber(id)));

  const [activeImg, setActiveImg] = useState(0);
  const [tab, setTab] = useState('overview');

  if (!machine) return <div>Machine not found</div>;

  return (
    <>
      <Navbar />

      <section className="product-details">
        <div className="container">
          {/* TOP */}
          <div className="details-top">
            <div className="gallery">
              <img
                className="main-img"
                src={machine.images[activeImg]}
                alt={t(machine.nameKey)}
              />

              <div className="thumbs">
                {machine.images.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    className={`thumb-btn ${i === activeImg ? 'active' : ''}`}
                    onClick={() => setActiveImg(i)}
                  >
                    <img src={img} alt={`${t(machine.nameKey)} ${i + 1}`} />
                  </button>
                ))}
              </div>
            </div>

            <div className="info">
              <h1>{t(machine.nameKey)}</h1>

              <div className="rating">★★★★★ (127 {t('details.reviews')})</div>

              <div className="price">{machine.price}</div>

              <div className="available">✔ {t('details.available')}</div>

              <p className="desc">{t(machine.descriptionKey)}</p>

              <div className="delivery-box">
                🚛 {t('details.delivery')} <br />
                🛠 {t('details.inspection')} <br />
                📞 {t('details.support')}
              </div>
            </div>
          </div>

          <div className="details-tabs-wrapper">
            <div className="details-tabs">
              <button
                className={tab === 'overview' ? 'active' : ''}
                onClick={() => setTab('overview')}
              >
                {t('details.overview')}
              </button>

              <button
                className={tab === 'technical' ? 'active' : ''}
                onClick={() => setTab('technical')}
              >
                {t('details.technical')}
              </button>

              <button
                className={tab === 'reviews' ? 'active' : ''}
                onClick={() => setTab('reviews')}
              >
                {t('details.reviewsTab')}
              </button>
            </div>
          </div>

          <div className="details-content">
            {tab === 'overview' && (
              <div className="overview-grid">
                <div className="overview-left">
                  <h2 className="overview-title">{t('details.machineOverview')}</h2>

                  <p className="overview-text">{t('details.overviewText')}</p>

                  <ul className="overview-list">
                    <li>
                      <span>⚙</span> {t('details.heavy')}
                    </li>
                    <li>
                      <span>🛡</span> {t('details.safety')}
                    </li>
                    <li>
                      <span>⛽</span> {t('details.fuel')}
                    </li>
                    <li>
                      <span>🌍</span> {t('details.export')}
                    </li>
                  </ul>
                </div>

                <div className="overview-right">
                  <h3>{t('details.package')}</h3>
                  <ul>
                    <li>✓ {t('details.inspect')}</li>
                    <li>✓ {t('details.docs')}</li>
                    <li>✓ {t('details.warranty')}</li>
                    <li>✓ {t('details.manual')}</li>
                    <li>✓ {t('details.support2')}</li>
                  </ul>
                </div>
              </div>
            )}

            {tab === 'technical' && (
              <div className="technical-wrapper">
                <div className="tech-section">
                  <h3 className="tech-title">{t('details.specs')}</h3>

                  <div className="tech-card">
                    <div className="tech-row">
                      <span>{t('details.brand')}</span>
                      <span>{t(machine.brandKey)}</span>
                    </div>
                    <div className="tech-row">
                      <span>{t('details.type')}</span>
                      <span>{t(machine.typeKey)}</span>
                    </div>
                    <div className="tech-row">
                      <span>{t('details.condition')}</span>
                      <span>{t(machine.conditionKey)}</span>
                    </div>
                    <div className="tech-row">
                      <span>{t('details.power')}</span>
                      <span>
                        {' '}
                        {machine.hp} {t('details.units.hp')}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="tech-section">
                  <h3 className="tech-title">{t('details.operational')}</h3>

                  <div className="tech-card">
                    <div className="tech-row">
                      <span>{t('details.usage')}</span>
                      <span>
                        {' '}
                        {machine.usage} {t(machine.usageUnitKey)}
                      </span>
                    </div>
                    <div className="tech-row">
                      <span>{t('details.weight')}</span>
                      <span>
                        {' '}
                        {machine.weight} {t(machine.weightUnitKey)}
                      </span>
                    </div>
                    <div className="tech-row">
                      <span>{t('details.color')}</span>
                      <span>{t(machine.colorKey)}</span>
                    </div>
                    <div className="tech-row">
                      <span>{t('details.exportStatus')}</span>
                      <span>{t('details.ready')}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {tab === 'reviews' && (
              <div className="reviews-section">
                <h3 className="reviews-title">{t('details.customerReviews')}</h3>
                <div className="reviews-summary">
                  <div className="score">
                    <h1>4.6</h1>
                    <div className="rating-stars">★★★★★</div>
                    <p>{t('details.reviewsCount')}</p>
                  </div>

                  <div className="bars">
                    {[5, 4, 3, 2, 1].map((star) => (
                      <div key={star} className="bar-row">
                        <span>{star}★</span>
                        <div className="bar">
                          <div className="fill" style={{ width: `${star * 15}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                ;
                <div className="review-card-modern">
                  <div className="review-header">
                    <img src="https://i.pravatar.cc/60?img=5" alt={t('details.user1')} />

                    <div className="review-user">
                      <h5>{t('details.user1')}</h5>

                      <div className="review-meta">
                        <span className="stars">★★★★★</span>
                        <span>{t('details.date1')}</span>
                      </div>
                    </div>
                  </div>

                  <h4>{t('details.review1')}</h4>
                  <p>{t('details.review1Text')}</p>

                  <div className="review-actions">
                    <button>👍 {t('details.helpful')} (12)</button>
                    <button>💬 {t('details.reply')}</button>
                  </div>
                </div>
                <div className="review-card-modern">
                  <div className="review-header">
                    <img src="https://i.pravatar.cc/60?img=32" alt="" />

                    <div className="review-user">
                      <h5>{t('details.user2')}</h5>

                      <div className="review-meta">
                        <span className="stars">★★★★★</span>
                        <span>{t('details.date2')}</span>
                      </div>
                    </div>
                  </div>

                  <h4>{t('details.review2')}</h4>
                  <p>{t('details.review2Text')}</p>

                  <div className="review-actions">
                    <button>👍 {t('details.helpful')} (5)</button>
                    <button>💬 {t('details.reply')}</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
