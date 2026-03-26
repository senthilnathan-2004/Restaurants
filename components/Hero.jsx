'use client';

import React from 'react';
import styles from './Hero.module.css';
import { restaurantInfo } from '@/data/mockData';

export default function Hero() {
  const handleReservationClick = () => {
    const element = document.getElementById('reservations');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className={styles.hero} id="home">
      <div className={styles.heroContent}>
        <h1 className={styles.title}>{restaurantInfo.name}</h1>
        <p className={styles.subtitle}>{restaurantInfo.tagline}</p>
        <button className={styles.ctaBtn} onClick={handleReservationClick}>
          Reserve Your Table
        </button>
      </div>
      <div className={styles.heroImage}>
        <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-S5SLuwGHj92PkDaStnIjky46i0bSKH.png" alt={restaurantInfo.name} />
      </div>
    </section>
  );
}
