'use client';

import React, { useState } from 'react';
import styles from './Reservations.module.css';
import { restaurantInfo } from '@/data/mockData';

export default function Reservations() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    time: '',
    guests: '2'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      console.log('Reservation submitted:', formData);
      await new Promise(resolve => setTimeout(resolve, 1000));
      alert(`Thank you, ${formData.name}! Your reservation is confirmed. We look forward to serving you.`);
      setFormData({ name: '', email: '', date: '', time: '', guests: '2' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className={styles.reservations} id="reservations">
      <div className={styles.container}>
        <div className={styles.formWrapper}>
          <div className={styles.formHeader}>
            <h2>Reserve Your Table</h2>
            <p>Experience fine dining at its best</p>
          </div>

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your name"
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="your@email.com"
                />
              </div>
            </div>

            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label htmlFor="date">Date</label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="time">Time</label>
                <input
                  type="time"
                  id="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label htmlFor="guests">Number of Guests</label>
                <select
                  id="guests"
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  required
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                    <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                  ))}
                </select>
              </div>
              <div className={styles.formGroup}></div>
            </div>

            <button type="submit" className={styles.submitBtn} disabled={isSubmitting}>
              {isSubmitting ? 'Processing...' : 'Confirm Reservation'}
            </button>
          </form>
        </div>

        <div className={styles.info}>
          <h3>Visit Us</h3>
          <div className={styles.infoItem}>
            <h4>Address</h4>
            <p>{restaurantInfo.address}</p>
          </div>
          <div className={styles.infoItem}>
            <h4>Hours</h4>
            <p>
              Monday: {restaurantInfo.hours.monday}<br />
              Tuesday - Thursday: {restaurantInfo.hours.tuesday}<br />
              Friday - Saturday: {restaurantInfo.hours.friday}<br />
              Sunday: {restaurantInfo.hours.sunday}
            </p>
          </div>
          <div className={styles.infoItem}>
            <h4>Contact</h4>
            <p>Phone: <a href={`tel:${restaurantInfo.phone}`}>{restaurantInfo.phone}</a><br />Email: <a href={`mailto:${restaurantInfo.email}`}>{restaurantInfo.email}</a></p>
          </div>
        </div>
      </div>
    </section>
  );
}
