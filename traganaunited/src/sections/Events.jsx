import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import excavatorImg from '../assets/images/chargeurs compacts.jpg';
import truckImg from '../assets/images/wheel-loader1.jpg';
import tractopelles from '../assets/images/tractopelles.jpg';
import pelles from '../assets/images/excavators2.jpg';
import chargeuses from '../assets/images/wheel_loaders1.jpg';
import pellesche from '../assets/images/pelles de chenilles.jpg';

import { successToast, errorToast } from '../utils/toast';

const products = [
  {
    id: 1,
    model: 'Caterpillar 320D',
    price: '$95,000',
    year: '2022',
    usageKey: 'construction',
    image: excavatorImg,
    category: 'compact',
  },
  {
    id: 2,
    model: 'Volvo FMX 500',
    price: '$120,000',
    year: '2021',
    usageKey: 'transport',
    image: truckImg,
    category: 'backhoe',
  },
  {
    id: 3,
    model: 'Komatsu WA470',
    price: '$88,000',
    year: '2023',
    usageKey: 'loading',
    image: pellesche,
    category: 'crawler',
  },
  {
    id: 4,
    model: 'Komatsu WA470',
    price: '$88,000',
    year: '2023',
    usageKey: 'loading',
    image: tractopelles,
    category: 'backhoe',
  },
  {
    id: 5,
    model: 'Komatsu WA470',
    price: '$88,000',
    year: '2023',
    usageKey: 'loading',
    image: pelles,
    category: 'excavator',
  },
  {
    id: 6,
    model: 'Komatsu WA470',
    price: '$88,000',
    year: '2023',
    usageKey: 'loading',
    image: chargeuses,
    category: 'wheel',
  },
];

export default function Products() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [filter, setFilter] = useState('all');
  const [openModal, setOpenModal] = useState(false);
  const [loading, setLoading] = useState(false);

  const [customForm, setCustomForm] = useState({
    type: '',
    model: '',
    year: '',
    weight: '',
    capacity: '',
    color: '',
    email: '',
    notes: '',
    images: [],
  });

  const filtered = useMemo(() => {
    if (filter === 'all') return products;
    return products.filter((p) => p.category === filter);
  }, [filter]);

  const handleCustomChange = (e) =>
    setCustomForm({ ...customForm, [e.target.name]: e.target.value });

  const handleImages = (e) => setCustomForm({ ...customForm, images: e.target.files });

  const submitCustom = async () => {
    setLoading(true);

    try {
      const formData = new FormData();

      Object.keys(customForm).forEach((key) => {
        if (key === 'images') {
          for (let file of customForm.images) {
            formData.append('images', file);
          }
        } else {
          formData.append(key, customForm[key]);
        }
      });

      const res = await fetch('/api/custom-machine', {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) throw new Error();

      successToast('Request sent successfully 🚀');
      setOpenModal(false);
    } catch {
      errorToast('Error sending request');
    }

    setLoading(false);
  };

  return (
    <section className="products-section" id="products">
      <div className="container">
        <h2 className="section-title">{t('products.title')}</h2>

        <div className="product-all">
          <button
            onClick={() => setFilter('all')}
            className={filter === 'all' ? 'active' : ''}
          >
            {t('products.showAll')}
          </button>

          <button className="customize-btn" onClick={() => setOpenModal(true)}>
            {t('products.customize')}
          </button>
        </div>

        <div className="product-filter">
          <button onClick={() => setFilter('wheel')}>
            <img
              src="https://ancarlo-maquinaria.com/wp-content/uploads/2026/01/Group-20.png"
              alt="wheel"
            />
            <span>{t('products.wheel')}</span>
          </button>

          <button onClick={() => setFilter('crawler')}>
            <img
              src="https://ancarlo-maquinaria.com/wp-content/uploads/2026/01/Group-15-1.png"
              alt="crawler"
            />
            <span>{t('products.crawler')}</span>
          </button>

          <button onClick={() => setFilter('backhoe')}>
            <img
              src="https://ancarlo-maquinaria.com/wp-content/uploads/2026/01/Backhoe-Loaders-1.png"
              alt="backhoe"
            />
            <span>{t('products.backhoe')}</span>
          </button>

          <button onClick={() => setFilter('grader')}>
            <img
              src="https://ancarlo-maquinaria.com/wp-content/uploads/2026/01/Group-17-1.png"
              alt="grader"
            />
            <span>{t('products.grader')}</span>
          </button>

          <button onClick={() => setFilter('excavator')}>
            <img
              src="https://ancarlo-maquinaria.com/wp-content/uploads/2026/01/Group-12-1.png"
              alt="excavator"
            />
            <span>{t('products.excavator')}</span>
          </button>

          <button onClick={() => setFilter('compact')}>
            <img
              src="https://ancarlo-maquinaria.com/wp-content/uploads/2026/01/Group-10-1.png"
              alt="compact"
            />
            <span>{t('products.compact')}</span>
          </button>
        </div>

        <div className="products-grid">
          {filtered.map((p) => (
            <div key={p.id} className="product-card">
              <div className="card-image" style={{ backgroundImage: `url(${p.image})` }}>
                <div className="price">{p.price}</div>
              </div>

              <div className="card-content">
                <h3>{p.model}</h3>

                <div className="meta">
                  <span>{p.year}</span>
                  <span>{t(`products.usage.${p.usageKey}`)}</span>
                </div>

                <button
                  className="details-btn"
                  onClick={() => navigate(`/machine/${p.id}`)}
                >
                  {t('products.more')}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {openModal && (
        <div className="custom-modal">
          <div className="custom-box">
            <h2>{t('products.customizeTitle')}</h2>

            <div className="form-grid">
              <input
                name="model"
                placeholder={t('custom.model')}
                onChange={handleCustomChange}
              />
              <input
                name="weight"
                placeholder={t('custom.weight')}
                onChange={handleCustomChange}
              />
              <input
                name="capacity"
                placeholder={t('custom.capacity')}
                onChange={handleCustomChange}
              />
              <input
                name="email"
                placeholder={t('custom.email')}
                onChange={handleCustomChange}
              />

              <textarea
                name="notes"
                placeholder={t('custom.notes')}
                onChange={handleCustomChange}
              />

              <label className="upload-btn">
                {t('custom.upload')}
                <input type="file" multiple hidden onChange={handleImages} />
              </label>

              <div className="preview">
                {Array.from(customForm.images).map((f, i) => (
                  <span key={i}>{f.name}</span>
                ))}
              </div>
            </div>

            <div className="modal-actions">
              <button onClick={submitCustom} disabled={loading}>
                {loading ? t('custom.sending') : t('custom.send')}
              </button>
              <button className="close" onClick={() => setOpenModal(false)}>
                {t('custom.cancel')}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
