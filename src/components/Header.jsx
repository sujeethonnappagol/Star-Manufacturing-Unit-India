import React, { useEffect, useState } from 'react';
import styles from './Header.module.css';

export default function Header() {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);

  useEffect(() => {
    const closeOnWideScreen = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener('resize', closeOnWideScreen);
    return () => window.removeEventListener('resize', closeOnWideScreen);
  }, []);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <a className={styles.brand} href="#top" aria-label="Star Manufacturing India home" onClick={closeMenu}>
          <img src="/assets/logo.svg" alt="Star Manufacturing India" />
        </a>
        <button className={styles.menuButton} type="button" aria-expanded={open} aria-controls="primary-navigation" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} onClick={() => setOpen((value) => !value)}>
          <span aria-hidden="true" /><span aria-hidden="true" /><span aria-hidden="true" />
        </button>
        <nav id="primary-navigation" className={`${styles.nav}${open ? ` ${styles.navOpen}` : ''}`} aria-label="Primary navigation">
          <a href="#capabilities" onClick={closeMenu}>Capabilities</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
          <a className={styles.cta} href="#contact" onClick={closeMenu}>Get in touch</a>
        </nav>
      </div>
    </header>
  );
}
