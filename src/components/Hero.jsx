import React from 'react';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.grid}`}>
        <div>
          <p className={styles.eyebrow}>INDUSTRIAL SOLUTIONS</p>
          <h1 className={styles.title} id="hero-title">Built for the work ahead.</h1>
          <p className={styles.description}>Manufacturing support for teams that value precision, planning and dependable execution.</p>
          <a className={styles.button} href="#capabilities">Explore capabilities</a>
        </div>
        <div className={styles.art}><img src="/assets/factory.svg" alt="Illustrated factory production line" /></div>
      </div>
    </section>
  );
}
