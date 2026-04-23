import React, { useState } from 'react';
import { FaMapMarkerAlt, FaWhatsapp, FaEnvelope } from 'react-icons/fa';
import { successToast, errorToast } from '../utils/toast';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import ReactCountryFlag from 'react-country-flag';
import { useTranslation } from 'react-i18next';

export default function Contact() {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: '',
    message: '',
  });
  const [mapSrc, setMapSrc] = useState(
    'https://www.google.com/maps?q=Doha,Qatar&output=embed',
  );
  const locations = [
    {
      country: 'GB',
      cityKey: 'contact.locations.london',
      phone: '+44 7846073393',
      map: 'https://www.google.com/maps?q=London,UK&output=embed',
    },
    {
      country: 'GB',
      cityKey: 'contact.locations.hull',
      phone: '+44 7427379472',
      map: 'https://www.google.com/maps?q=Hull,UK&output=embed',
    },
    {
      country: 'QA',
      cityKey: 'contact.locations.doha',
      phone: '+974 55526799',
      map: 'https://www.google.com/maps?q=Doha,Qatar&output=embed',
    },
    {
      country: 'NL',
      cityKey: 'contact.locations.rotterdam',
      phone: '+31 6 57333592',
      map: 'https://www.google.com/maps?q=Rotterdam,Netherlands&output=embed',
    },
    {
      country: 'US',
      cityKey: 'contact.locations.houston',
      phone: 'USA Office',
      map: 'https://www.google.com/maps?q=Houston,USA&output=embed',
    },
    {
      country: 'SY',
      cityKey: 'contact.locations.damascus',
      phone: 'Syria Office',
      map: 'https://www.google.com/maps?q=Damascus,Syria&output=embed',
    },
  ];

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || formData.name.length < 2) {
      errorToast('Name must be at least 2 characters');
      return;
    }

    if (!formData.email) {
      errorToast('Email is required');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(formData.email)) {
      errorToast('Invalid email');
      return;
    }

    if (!formData.subject || formData.subject.length < 3) {
      errorToast('Subject must be at least 3 characters');
      return;
    }

    if (!formData.message || formData.message.length < 3) {
      errorToast('Message must be at least 3 characters');
      return;
    }

    if (formData.phone && !/^\+\d{8,15}$/.test(formData.phone)) {
      errorToast('Invalid phone number');
      return;
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        errorToast(data.errors?.[0]?.msg || 'Error sending message');
        return;
      }

      successToast('Message sent successfully ✅');

      setFormData({
        name: '',
        phone: '',
        email: '',
        subject: '',
        message: '',
      });
    } catch {
      errorToast('Server error');
    }
  };

  return (
    <section id="contact">
      <div className="container">
        <h2 className="section-title">{t('contact.title')}</h2>

        <p className="section-description">{t('contact.description')}</p>

        <div className="form-container">
          <div className="left-container">
            <iframe title="map" className="map-bg-iframe" src={mapSrc} loading="lazy" />

            {/* <div className="contact-card">
              <h3>{t('contact.direct')}</h3>

              <div className="contact-scroll">
                {locations.map((loc, i) => (
                  <button
                    key={i}
                    type="button"
                    className="contact-item clickable"
                    onClick={() => setMapSrc(loc.map)}
                  >
                    <FaMapMarkerAlt />

                    <ReactCountryFlag
                      svg
                      countryCode={loc.country}
                      style={{ width: '20px', height: '20px', borderRadius: '3px' }}
                    />

                    <span>{t(loc.cityKey)}</span>
                    <small>{loc.phone}</small>
                  </button>
                ))}

                <div className="contact-item">
                  <FaEnvelope />
                  <span>{t('contact.email')}</span>
                </div>
              </div>
            </div> */}
          </div>

          <div className="right-container">
            <form onSubmit={handleSubmit}>
              <h3>{t('contact.formTitle')}</h3>

              <div className="row-inputs">
                <input
                  type="text"
                  name="name"
                  placeholder={t('contact.name')}
                  value={formData.name}
                  onChange={handleChange}
                />

                <PhoneInput
                  country={'qa'}
                  value={formData.phone}
                  onChange={(value) => {
                    const formatted = '+' + value.replace(/\D/g, '');
                    setFormData({ ...formData, phone: formatted });
                  }}
                  inputProps={{ name: 'phone', required: true }}
                  containerClass="phone-container"
                  inputClass="phone-input"
                />
              </div>

              <input
                type="email"
                name="email"
                placeholder={t('contact.emailPlaceholder')}
                value={formData.email}
                onChange={handleChange}
              />
              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
              />
              <textarea
                name="message"
                placeholder={t('contact.message')}
                rows="5"
                value={formData.message}
                onChange={handleChange}
              />

              <button type="submit">{t('contact.send')}</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
