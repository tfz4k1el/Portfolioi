import React from 'react';
import styles from './Card.module.css';

export default function Card({ label, image, title, meta, description }) {
  return (
    <article className={styles.card}>
      <div className={styles.cardHeader}>{label || '✦ Card'}</div>
      
      <div className={styles.imageContainer}>
        {image ? (
          <img src={image} alt={title} className={styles.image} />
        ) : (
          <div className={styles.image} style={{background: '#222'}} />
        )}
      </div>

      <div className={styles.content}>
        <div className={styles.title}>{title}</div>
        
        {meta && meta.length > 0 && (
          <div className={styles.meta}>
            {meta.map((item, index) => (
              <div key={index}>
                {item.label && <span className={styles.metaLabel}>{item.label}: </span>}
                {item.value}
              </div>
            ))}
          </div>
        )}

        <div className={styles.description}>
          {description}
        </div>
      </div>
    </article>
  );
}
