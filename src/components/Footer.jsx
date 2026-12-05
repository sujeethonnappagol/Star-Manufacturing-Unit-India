import React from 'react';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}><div className={`container ${styles.inner}`}>
      <p className={styles.name}>Star Manufacturing India</p>
      <nav className={styles.nav} aria-label="Footer navigation">
        <a href="#capabilities">Capabilities</a><span aria-hidden="true">•</span>
        <a href="#contact">Contact</a><span aria-hidden="true">•</span>
        <a href="./project-checklist.html">Project planning</a>
      </nav>
    </div></footer>
  );
}
