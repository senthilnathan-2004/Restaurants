'use client';

import React from 'react';
import styles from './Footer.module.css';
import { restaurantInfo } from '@/data/mockData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer} id="contact">
      <div className={styles.container}>
        <div className={styles.footerContent}>
          <div className={styles.footerSection}>
            <h3>{restaurantInfo.name}</h3>
            <p>{restaurantInfo.description}</p>
            <div className={styles.socialLinks}>
              <a href="https://facebook.com" aria-label="Facebook" target="_blank" rel="noopener noreferrer">f</a>
              <a href="https://instagram.com" aria-label="Instagram" target="_blank" rel="noopener noreferrer">i</a>
              <a href="https://twitter.com" aria-label="Twitter" target="_blank" rel="noopener noreferrer">t</a>
            </div>
          </div>

          <div className={styles.footerSection}>
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#menu">Menu</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#reservations">Reservations</a></li>
            </ul>
          </div>

          <div className={styles.footerSection}>
            <h4>Hours</h4>
            <ul>
              <li>{restaurantInfo.hours.tuesday}</li>
              <li>{restaurantInfo.hours.friday}</li>
              <li>{restaurantInfo.hours.sunday}</li>
              <li>{restaurantInfo.hours.monday}</li>
            </ul>
          </div>

          <div className={styles.footerSection}>
            <h4>Contact</h4>
            <ul>
              <li><a href={`tel:${restaurantInfo.phone}`}>{restaurantInfo.phone}</a></li>
              <li><a href={`mailto:${restaurantInfo.email}`}>{restaurantInfo.email}</a></li>
              <li>{restaurantInfo.address}</li>
            </ul>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <p>&copy; {currentYear} {restaurantInfo.name}. All rights reserved.</p>
          <div className={styles.links}>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
