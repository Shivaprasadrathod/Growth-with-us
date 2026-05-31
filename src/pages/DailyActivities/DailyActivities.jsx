import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import styles from './DailyActivities.module.css';
import { Calendar, Tag } from 'lucide-react';

const DailyActivities = () => {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');

  useEffect(() => {
    const fetchActivities = async () => {
      try {
        const response = await api.get('/activities');
        setActivities(response.data);
      } catch (err) {
        console.error('Failed to load activities:', err);
        setError('Unable to fetch activity feed. Please check back shortly.');
      } finally {
        setLoading(false);
      }
    };

    fetchActivities();
  }, []);

  const filteredActivities = activities.filter((act) => {
    if (activeFilter === 'all') return true;
    return act.category.toLowerCase() === activeFilter.toLowerCase();
  });

  const formatDate = (dateStr) => {
    try {
      const options = { year: 'numeric', month: 'long', day: 'numeric' };
      return new Date(dateStr).toLocaleDateString(undefined, options);
    } catch (e) {
      return dateStr;
    }
  };

  const getCategoryClass = (category) => {
    const cat = category.toLowerCase();
    if (cat === 'code') return styles.category_code;
    if (cat === 'project') return styles.category_project;
    if (cat === 'learning') return styles.category_learning;
    return styles.category_life;
  };

  const filters = ['All', 'Code', 'Project', 'Learning', 'Life'];

  return (
    <div className={`${styles.activitiesPage} container fade-in`}>
      {/* Header */}
      <div className={styles.header}>
        <h1 className={`${styles.title} text-gradient`}>Daily Developer Activities</h1>
        <p className={styles.subtitle}>
          A dynamic archive documenting my daily code deployments, project highlights, learning checkpoints, and tech summaries.
        </p>
      </div>

      {/* Filter Controls */}
      <div className={styles.filters}>
        {filters.map((filter) => (
          <button
            key={filter}
            className={`${styles.filterBtn} ${activeFilter.toLowerCase() === filter.toLowerCase() ? styles.activeFilter : ''}`}
            onClick={() => setActiveFilter(filter.toLowerCase())}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Activities Timeline */}
      {loading ? (
        <div className={styles.loading}>
          <div className="pulse" style={{ fontSize: '1.1rem' }}>Structuring activities archive...</div>
        </div>
      ) : error ? (
        <div className={styles.error}>{error}</div>
      ) : filteredActivities.length === 0 ? (
        <div className={styles.loading}>
          <div>No activity notes found matching this category.</div>
        </div>
      ) : (
        <div className={styles.timeline}>
          {filteredActivities.map((act) => (
            <article key={act.id} className={styles.card}>
              <div className={styles.cardHeader}>
                <h2 className={styles.cardTitle}>{act.title}</h2>
                <div className={styles.cardMeta}>
                  <div className={styles.cardDate}>
                    <Calendar size={14} />
                    <span>{formatDate(act.date)}</span>
                  </div>
                  <span className={`${styles.badge} ${getCategoryClass(act.category)}`}>
                    {act.category}
                  </span>
                </div>
              </div>
              <div className={styles.cardContent}>
                <p>{act.content}</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};

export default DailyActivities;
