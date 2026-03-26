'use client';

import React from 'react';
import styles from './About.module.css';
import { aboutContent, restaurantInfo } from '@/data/mockData';

export default function About() {
  return (
    <section className={styles.about} id="about">
      <div className={styles.container}>
        <div className={styles.headerSection}>
          <h2>Why Choose {restaurantInfo.name}</h2>
          <p>{restaurantInfo.description}</p>
        </div>

        <div className={styles.featuresGrid}>
          {aboutContent.map((feature, idx) => (
            <div key={feature.id} className={styles.featureCard}>
              <div className={styles.featureIcon}>{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>

        <div className={styles.storySection}>
          <div className={styles.storyImage}>
            <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-WaOCnHisz5Xby9YisTubygraQR0gtF.png" alt="Fine dining experience" />
          </div>
          <div className={styles.storyContent}>
            <h3>Our Legacy</h3>
            <p>At {restaurantInfo.name}, we believe that dining is more than just eating—it&apos;s an experience. Located at {restaurantInfo.address}, we have become a premier destination for food enthusiasts who appreciate culinary excellence and exceptional service.</p>
            <p>Our commitment to perfection extends from sourcing premium ingredients to training our staff to the highest standards. Every reservation matters. Every dish tells a story. Every guest is family.</p>
            <div className={styles.stats}>
              <div className={styles.statItem}>
                <h4>{restaurantInfo.rating}</h4>
                <p>Rating</p>
              </div>
              <div className={styles.statItem}>
                <h4>{restaurantInfo.reviews}</h4>
                <p>Reviews</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
