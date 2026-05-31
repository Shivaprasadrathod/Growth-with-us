import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import styles from './AdminDashboard.module.css';
import { 
  BookOpen, 
  Image as ImageIcon, 
  Mail, 
  Plus, 
  Upload, 
  Trash2, 
  Calendar, 
  Phone, 
  User, 
  Inbox, 
  AlertCircle, 
  CheckCircle2, 
  Sparkles,
  ExternalLink
} from 'lucide-react';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('activities');
  
  // Status states
  const [status, setStatus] = useState(null); // 'success' | 'error' | null
  const [statusMessage, setStatusMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form states
  const [activityForm, setActivityForm] = useState({
    title: '',
    content: '',
    category: 'Code',
    date: new Date().toISOString().split('T')[0],
  });

  const [mediaForm, setMediaForm] = useState({
    type: 'photo',
    title: '',
    url: '',
    description: '',
  });

  // Contact requests state
  const [contacts, setContacts] = useState([]);
  const [loadingContacts, setLoadingContacts] = useState(false);

  // Load Contact Requests
  const fetchContacts = async () => {
    setLoadingContacts(true);
    try {
      const response = await api.get('/contacts');
      setContacts(response.data);
    } catch (err) {
      console.error('Failed to load contact records:', err);
    } finally {
      setLoadingContacts(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'inbox') {
      fetchContacts();
    }
  }, [activeTab]);

  const triggerAlert = (type, message) => {
    setStatus(type);
    setStatusMessage(message);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      setStatus(null);
      setStatusMessage('');
    }, 4000);
  };

  // Activity submit handler
  const handleActivitySubmit = async (e) => {
    e.preventDefault();
    if (!activityForm.title.trim() || !activityForm.content.trim()) {
      triggerAlert('error', 'Please fill in all required activity fields');
      return;
    }

    setIsSubmitting(true);
    try {
      await api.post('/activities', activityForm);
      triggerAlert('success', 'Daily activity post logged successfully!');
      setActivityForm({
        title: '',
        content: '',
        category: 'Code',
        date: new Date().toISOString().split('T')[0],
      });
    } catch (err) {
      console.error(err);
      triggerAlert('error', err.response?.data?.message || 'Failed to post activity');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Media submit handler
  const handleMediaSubmit = async (e) => {
    e.preventDefault();
    if (!mediaForm.title.trim() || !mediaForm.url.trim()) {
      triggerAlert('error', 'Please fill in all required media fields');
      return;
    }

    setIsSubmitting(true);
    try {
      await api.post('/gallery', mediaForm);
      triggerAlert('success', `New ${mediaForm.type} item added to Public Gallery!`);
      setMediaForm({
        type: 'photo',
        title: '',
        url: '',
        description: '',
      });
    } catch (err) {
      console.error(err);
      triggerAlert('error', err.response?.data?.message || 'Failed to post media');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Delete message record (client operation)
  const handleDeleteContact = (id) => {
    try {
      const dbContacts = JSON.parse(localStorage.getItem('db_contacts') || '[]');
      const filtered = dbContacts.filter((c) => c.id !== id);
      localStorage.setItem('db_contacts', JSON.stringify(filtered));
      setContacts(filtered);
      triggerAlert('success', 'Contact request removed from inbox.');
    } catch (err) {
      console.error(err);
      triggerAlert('error', 'Failed to delete message record.');
    }
  };

  const formatDate = (dateStr) => {
    try {
      return new Date(dateStr).toLocaleString(undefined, {
        dateStyle: 'medium',
        timeStyle: 'short',
      });
    } catch (e) {
      return dateStr;
    }
  };

  return (
    <div className={`${styles.dashboard} container fade-in`}>
      {/* Header */}
      <div className={styles.header}>
        <div>
          <h1 className={`${styles.title} text-gradient`}>Admin Portal</h1>
          <div className={styles.welcomeUser}>
            <Sparkles size={14} style={{ color: 'var(--secondary-accent)' }} />
            <span>Logged in as <strong>{user?.name}</strong> (Administrator)</span>
          </div>
        </div>
      </div>

      {/* Alert Banners */}
      {status === 'success' && (
        <div className={`${styles.alert} ${styles.alertSuccess}`}>
          <CheckCircle2 size={18} />
          <span>{statusMessage}</span>
        </div>
      )}
      {status === 'error' && (
        <div className={`${styles.alert} ${styles.alertError}`}>
          <AlertCircle size={18} />
          <span>{statusMessage}</span>
        </div>
      )}

      {/* Tabs Layout */}
      <div className={styles.tabsContainer}>
        <button 
          className={`${styles.tabBtn} ${activeTab === 'activities' ? styles.activeTab : ''}`}
          onClick={() => setActiveTab('activities')}
        >
          <BookOpen size={16} />
          Add Activity
        </button>
        <button 
          className={`${styles.tabBtn} ${activeTab === 'media' ? styles.activeTab : ''}`}
          onClick={() => setActiveTab('media')}
        >
          <Upload size={16} />
          Upload Media
        </button>
        <button 
          className={`${styles.tabBtn} ${activeTab === 'inbox' ? styles.activeTab : ''}`}
          onClick={() => setActiveTab('inbox')}
        >
          <Mail size={16} />
          Contact Requests ({contacts.length})
        </button>
      </div>

      {/* Main Content Panels */}
      <div className={styles.panel}>
        
        {/* PANEL 1: ADD ACTIVITY */}
        {activeTab === 'activities' && (
          <section className={`${styles.card} glass-panel`}>
            <h2 className={styles.cardTitle}>
              <BookOpen size={18} style={{ color: 'var(--primary-accent)' }} />
              Log New Daily Activity
            </h2>
            <form onSubmit={handleActivitySubmit} className={styles.form} noValidate>
              <div className={styles.formRow}>
                {/* Title */}
                <div className={styles.formGroup}>
                  <label className={styles.label}>Activity Title *</label>
                  <input
                    type="text"
                    value={activityForm.title}
                    onChange={(e) => setActivityForm({ ...activityForm, title: e.target.value })}
                    className={styles.input}
                    placeholder="e.g. Optimized GraphQL Client Cache"
                    disabled={isSubmitting}
                  />
                </div>

                {/* Category & Date Row */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Category</label>
                    <select
                      value={activityForm.category}
                      onChange={(e) => setActivityForm({ ...activityForm, category: e.target.value })}
                      className={styles.select}
                      disabled={isSubmitting}
                    >
                      <option value="Code">Code</option>
                      <option value="Project">Project</option>
                      <option value="Learning">Learning</option>
                      <option value="Life">Life</option>
                    </select>
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Post Date</label>
                    <input
                      type="date"
                      value={activityForm.date}
                      onChange={(e) => setActivityForm({ ...activityForm, date: e.target.value })}
                      className={styles.input}
                      disabled={isSubmitting}
                    />
                  </div>
                </div>
              </div>

              {/* Content Description */}
              <div className={styles.formGroup}>
                <label className={styles.label}>Log Details / Description *</label>
                <textarea
                  value={activityForm.content}
                  onChange={(e) => setActivityForm({ ...activityForm, content: e.target.value })}
                  className={styles.textarea}
                  placeholder="Describe your achievements, technical challenges, or takeaways..."
                  disabled={isSubmitting}
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-end' }} disabled={isSubmitting}>
                <Plus size={16} />
                Publish Log
              </button>
            </form>
          </section>
        )}

        {/* PANEL 2: UPLOAD MEDIA */}
        {activeTab === 'media' && (
          <section className={`${styles.card} glass-panel`}>
            <h2 className={styles.cardTitle}>
              <Upload size={18} style={{ color: 'var(--primary-accent)' }} />
              Upload Gallery Media Asset
            </h2>
            <form onSubmit={handleMediaSubmit} className={styles.form} noValidate>
              <div className={styles.formRow}>
                {/* Media Title */}
                <div className={styles.formGroup}>
                  <label className={styles.label}>Media Title *</label>
                  <input
                    type="text"
                    value={mediaForm.title}
                    onChange={(e) => setMediaForm({ ...mediaForm, title: e.target.value })}
                    className={styles.input}
                    placeholder="e.g. My Workspace Layout Setup"
                    disabled={isSubmitting}
                  />
                </div>

                {/* Media Type */}
                <div className={styles.formGroup}>
                  <label className={styles.label}>Asset Type</label>
                  <select
                    value={mediaForm.type}
                    onChange={(e) => setMediaForm({ ...mediaForm, type: e.target.value })}
                    className={styles.select}
                    disabled={isSubmitting}
                  >
                    <option value="photo">Photo / Image Card</option>
                    <option value="video">Video Clip Player</option>
                  </select>
                </div>
              </div>

              {/* Media URL */}
              <div className={styles.formGroup}>
                <label className={styles.label}>Asset Media Link URL *</label>
                <input
                  type="url"
                  value={mediaForm.url}
                  onChange={(e) => setMediaForm({ ...mediaForm, url: e.target.value })}
                  className={styles.input}
                  placeholder={mediaForm.type === 'photo' 
                    ? "e.g. https://images.unsplash.com/photo-..." 
                    : "e.g. https://www.w3schools.com/html/mov_bbb.mp4"}
                  disabled={isSubmitting}
                />
              </div>

              {/* Description */}
              <div className={styles.formGroup}>
                <label className={styles.label}>Short Description (Optional)</label>
                <textarea
                  value={mediaForm.description}
                  onChange={(e) => setMediaForm({ ...mediaForm, description: e.target.value })}
                  className={styles.textarea}
                  placeholder="Provide context or technical parameters about the file..."
                  disabled={isSubmitting}
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-end' }} disabled={isSubmitting}>
                <Plus size={16} />
                Add to Gallery
              </button>
            </form>
          </section>
        )}

        {/* PANEL 3: CONTACT REQUESTS INBOX */}
        {activeTab === 'inbox' && (
          <section className={`${styles.card} glass-panel`}>
            <h2 className={styles.cardTitle}>
              <Mail size={18} style={{ color: 'var(--primary-accent)' }} />
              Inbox Contact Messages ({contacts.length})
            </h2>

            {loadingContacts ? (
              <div className={styles.emptyInbox}>
                <div className="pulse">Retrieving mail items...</div>
              </div>
            ) : contacts.length === 0 ? (
              <div className={styles.emptyInbox}>
                <Inbox size={42} style={{ color: 'var(--text-muted)', marginBottom: '1rem', opacity: 0.6 }} />
                <h3>Your Mail Inbox is Completely Empty</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                  Submitted forms on the Contact page will manifest immediately here.
                </p>
              </div>
            ) : (
              <div className={styles.inboxList}>
                {contacts.map((req) => (
                  <div key={req.id} className={styles.inboxCard}>
                    
                    <div className={styles.inboxHeader}>
                      <div className={styles.senderName}>{req.name}</div>
                      <span className={styles.senderDomain}>{req.domain}</span>
                    </div>

                    <div className={styles.inboxMeta}>
                      <div className={styles.metaItem} title={req.email}>
                        <Mail size={13} style={{ color: 'var(--primary-accent)' }} />
                        <a href={`mailto:${req.email}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.2rem' }}>
                          {req.email}
                          <ExternalLink size={10} />
                        </a>
                      </div>
                      {req.phone && (
                        <div className={styles.metaItem}>
                          <Phone size={13} style={{ color: 'var(--primary-accent)' }} />
                          <span>{req.phone}</span>
                        </div>
                      )}
                      <div className={styles.metaItem}>
                        <Calendar size={13} style={{ color: 'var(--primary-accent)' }} />
                        <span>{formatDate(req.date)}</span>
                      </div>
                    </div>

                    <div className={styles.inboxMessage}>
                      {req.message}
                    </div>

                    <div className={styles.actionBtnRow}>
                      <button onClick={() => handleDeleteContact(req.id)} className={styles.deleteBtn} title="Archive Record">
                        <Trash2 size={13} />
                        Archive Request
                      </button>
                    </div>

                  </div>
                ))}
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
