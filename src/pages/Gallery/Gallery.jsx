import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import styles from './Gallery.module.css';
import { Play, Eye, X, Image as ImageIcon, Video as VideoIcon } from 'lucide-react';

const Gallery = () => {
  const [mediaItems, setMediaItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');
  
  // Modal states
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [selectedVideo, setSelectedVideo] = useState(null);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const response = await api.get('/gallery');
        setMediaItems(response.data);
      } catch (err) {
        console.error('Failed to load gallery items:', err);
        setError('Unable to load gallery collection. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchGallery();
  }, []);

  const filteredItems = mediaItems.filter(item => {
    if (activeFilter === 'all') return true;
    return item.type === activeFilter;
  });

  return (
    <div className={`${styles.gallery} container fade-in`}>
      {/* Header */}
      <div className={styles.header}>
        <h1 className={`${styles.title} text-gradient`}>Media Gallery</h1>
        <p className={styles.subtitle}>
          Visual snippets showcasing my coding workspaces, design files, hackathons, and vlog snippets.
        </p>
      </div>

      {/* Filter Options */}
      <div className={styles.filters}>
        <button 
          className={`${styles.filterBtn} ${activeFilter === 'all' ? styles.activeFilter : ''}`}
          onClick={() => setActiveFilter('all')}
        >
          All Items
        </button>
        <button 
          className={`${styles.filterBtn} ${activeFilter === 'photo' ? styles.activeFilter : ''}`}
          onClick={() => setActiveFilter('photo')}
        >
          Photos
        </button>
        <button 
          className={`${styles.filterBtn} ${activeFilter === 'video' ? styles.activeFilter : ''}`}
          onClick={() => setActiveFilter('video')}
        >
          Videos
        </button>
      </div>

      {/* Content Renderers */}
      {loading ? (
        <div className={styles.loading}>
          <div className="pulse" style={{ fontSize: '1.1rem' }}>Curating media archive...</div>
        </div>
      ) : error ? (
        <div className={styles.error}>{error}</div>
      ) : filteredItems.length === 0 ? (
        <div className={styles.loading}>
          <div>No media items found in this section.</div>
        </div>
      ) : (
        <div className={styles.grid}>
          {filteredItems.map((item) => (
            <div 
              key={item.id} 
              className={styles.mediaCard}
              onClick={() => item.type === 'photo' ? setSelectedPhoto(item) : setSelectedVideo(item)}
            >
              <div className={styles.mediaWrapper}>
                {item.type === 'photo' ? (
                  <>
                    <img src={item.url} alt={item.title} className={styles.image} loading="lazy" />
                    <div className={styles.playOverlay}>
                      <div className={styles.playBtn} style={{ background: 'rgba(255,255,255,0.08)', backdropFilter: 'blur(8px)', color: 'white', border: '1px solid rgba(255,255,255,0.1)' }}>
                        <Eye size={20} />
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    {/* Emulating Video Thumbnail using Unsplash placeholder + Video Badge */}
                    <img 
                      src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80" 
                      alt={item.title} 
                      className={styles.image} 
                    />
                    <div className={styles.videoBadge}>
                      <VideoIcon size={12} />
                      Video
                    </div>
                    <div className={styles.playOverlay}>
                      <div className={styles.playBtn}>
                        <Play size={20} style={{ marginLeft: '2px' }} />
                      </div>
                    </div>
                  </>
                )}
              </div>

              <div className={styles.cardContent}>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardDesc}>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* PHOTO LIGHTBOX MODAL */}
      {selectedPhoto && (
        <div className={styles.lightbox} onClick={() => setSelectedPhoto(null)}>
          <div className={styles.lightboxContent} onClick={(e) => e.stopPropagation()}>
            <button className={styles.lightboxClose} onClick={() => setSelectedPhoto(null)} aria-label="Close Lightbox">
              <X size={20} />
            </button>
            <img src={selectedPhoto.url} alt={selectedPhoto.title} className={styles.lightboxImage} />
            <div className={styles.lightboxMeta}>
              <h3 className={styles.lightboxTitle}>{selectedPhoto.title}</h3>
              <p className={styles.lightboxDesc}>{selectedPhoto.description}</p>
            </div>
          </div>
        </div>
      )}

      {/* VIDEO PLAYER MODAL */}
      {selectedVideo && (
        <div className={styles.videoModal} onClick={() => setSelectedVideo(null)}>
          <div className={styles.videoWrapper} onClick={(e) => e.stopPropagation()}>
            <button className={styles.videoClose} onClick={() => setSelectedVideo(null)} aria-label="Close Video Player">
              <X size={20} />
            </button>
            <video 
              src={selectedVideo.url} 
              controls 
              autoPlay 
              className={styles.videoPlayer}
            />
            <div className={styles.videoMeta}>
              <h3 className={styles.cardTitle} style={{ fontSize: '1.2rem' }}>{selectedVideo.title}</h3>
              <p className={styles.cardDesc} style={{ marginTop: '0.25rem' }}>{selectedVideo.description}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
