import React, { useState } from 'react';
import api from '../../services/api';
import styles from './Contact.module.css';
import { Mail, Phone, MapPin, Send, AlertCircle, CheckCircle2 } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    domain: 'Full-Stack Development',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null
  const [statusMessage, setStatusMessage] = useState('');

  const domains = [
    'Full-Stack Development',
    'Frontend Architecture',
    'UI/UX Design Consultation',
    'Mobile App Development',
    'General Inquiry',
  ];

  const validateForm = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required';
    
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Email format is invalid';
    }

    if (!formData.message.trim()) {
      tempErrors.message = 'Message content is required';
    } else if (formData.message.trim().length < 10) {
      tempErrors.message = 'Message must be at least 10 characters long';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // Clear validation error when user begins typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus(null);

    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      const response = await api.post('/contacts', formData);
      setSubmitStatus('success');
      setStatusMessage(response.data.message || 'Thank you! Your message was delivered successfully.');
      
      // Reset form controls
      setFormData({
        name: '',
        email: '',
        phone: '',
        domain: 'Full-Stack Development',
        message: '',
      });
    } catch (err) {
      console.error('Contact submission error:', err);
      setSubmitStatus('error');
      setStatusMessage(err.response?.data?.message || 'Failed to submit form. Please verify data and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={`${styles.contactPage} container fade-in`}>
      {/* Title Section */}
      <section className={styles.titleSection}>
        <h1 className={`${styles.mainTitle} text-gradient`}>Get In Touch</h1>
        <p className={styles.subtitle}>
          Have an exciting project layout or contract role in mind? Reach out and let's craft something remarkable!
        </p>
      </section>

      {/* Two Column Section */}
      <div className={styles.grid}>
        {/* Contact Info Column */}
        <section className={styles.infoColumn}>
          <h2 className={styles.infoIntro}>
            Let's build <br />
            <span className="accent-gradient">something spectacular</span> <br />
            together.
          </h2>
          <p className={styles.infoText}>
            I am currently open to freelance opportunities, frontend contract consulting, or permanent senior roles. Feel free to shoot a message using the form or connect through my email directly!
          </p>

          <div className={styles.infoCards}>
            <div className={styles.infoCard}>
              <div className={styles.iconWrapper}>
                <Mail size={20} />
              </div>
              <div className={styles.cardDetails}>
                <span className={styles.cardLabel}>Direct Email</span>
                <span className={styles.cardVal}>admin@portfolio.com</span>
              </div>
            </div>

            <div className={styles.infoCard}>
              <div className={styles.iconWrapper}>
                <Phone size={20} />
              </div>
              <div className={styles.cardDetails}>
                <span className={styles.cardLabel}>Telephone</span>
                <span className={styles.cardVal}>+1 (555) 234-5678</span>
              </div>
            </div>

            <div className={styles.infoCard}>
              <div className={styles.iconWrapper}>
                <MapPin size={20} />
              </div>
              <div className={styles.cardDetails}>
                <span className={styles.cardLabel}>Location Office</span>
                <span className={styles.cardVal}>San Francisco, CA (Remote Friendly)</span>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Form Column */}
        <section className={`${styles.formPanel} glass-panel`}>
          {submitStatus === 'success' && (
            <div className={`${styles.alert} ${styles.alert_success}`}>
              <CheckCircle2 size={18} />
              <span>{statusMessage}</span>
            </div>
          )}

          {submitStatus === 'error' && (
            <div className={`${styles.alert} ${styles.alert_error}`}>
              <AlertCircle size={18} />
              <span>{statusMessage}</span>
            </div>
          )}

          <form onSubmit={handleFormSubmit} noValidate>
            {/* Name */}
            <div className={styles.formGroup}>
              <label htmlFor="name" className={styles.label}>Your Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className={styles.input}
                placeholder="John Doe"
                disabled={isSubmitting}
              />
              {errors.name && <span className={styles.errorText}>{errors.name}</span>}
            </div>

            {/* Email */}
            <div className={styles.formGroup}>
              <label htmlFor="email" className={styles.label}>Email Address *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className={styles.input}
                placeholder="john@example.com"
                disabled={isSubmitting}
              />
              {errors.email && <span className={styles.errorText}>{errors.email}</span>}
            </div>

            {/* Phone */}
            <div className={styles.formGroup}>
              <label htmlFor="phone" className={styles.label}>Phone Number (Optional)</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className={styles.input}
                placeholder="+1 (555) 000-0000"
                disabled={isSubmitting}
              />
            </div>

            {/* Interested Domain */}
            <div className={styles.formGroup}>
              <label htmlFor="domain" className={styles.label}>Interested Domain</label>
              <select
                id="domain"
                name="domain"
                value={formData.domain}
                onChange={handleInputChange}
                className={styles.select}
                disabled={isSubmitting}
              >
                {domains.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            {/* Message */}
            <div className={styles.formGroup}>
              <label htmlFor="message" className={styles.label}>Your Message *</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                className={styles.textarea}
                placeholder="Describe your project, timeline, and requirements..."
                disabled={isSubmitting}
              />
              {errors.message && <span className={styles.errorText}>{errors.message}</span>}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="btn btn-primary styles submitBtn"
              style={{ width: '100%', marginTop: '1rem' }}
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <span className="pulse">Delivering message...</span>
              ) : (
                <>
                  <Send size={16} />
                  Send Message
                </>
              )}
            </button>
          </form>
        </section>
      </div>
    </div>
  );
};

export default Contact;
