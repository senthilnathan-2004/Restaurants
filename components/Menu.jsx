'use client';

import React, { useState } from 'react';
import styles from './Menu.module.css';
import { menuItems as mockMenuItems } from '@/data/mockData';

export default function Menu() {
  const [selectedCategory, setSelectedCategory] = useState('appetizers');

  const categories = [
    { key: 'appetizers', label: 'Appetizers' },
    { key: 'mainCourses', label: 'Main Courses' },
    { key: 'desserts', label: 'Desserts' }
  ];

  const items = mockMenuItems[selectedCategory] || [];

  return (
    <section className={styles.menu} id="menu">
      <div className={styles.container}>
        <div className={styles.header}>
          <h2>Our Menu</h2>
          <p>Curated dishes crafted with premium ingredients and exceptional technique</p>
        </div>

        <div className={styles.categories}>
          {categories.map((cat) => (
            <button
              key={cat.key}
              className={`${styles.categoryBtn} ${selectedCategory === cat.key ? styles.active : ''}`}
              onClick={() => setSelectedCategory(cat.key)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className={styles.itemsContainer}>
          {items.map((item) => (
            <div key={item.id} className={styles.menuItem}>
              <div className={styles.itemHeader}>
                <div>
                  <h3>{item.name}</h3>
                  <p className={styles.description}>{item.description}</p>
                </div>
                <span className={styles.price}>{item.price}</span>
              </div>
              {item.rating && (
                <div className={styles.rating}>
                  <span className={styles.stars}>★</span> {item.rating}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
