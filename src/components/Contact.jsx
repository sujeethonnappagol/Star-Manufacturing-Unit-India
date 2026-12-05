import React from 'react';
import styles from './Contact.module.css';

export default function Contact() {
  return (
    <section className={styles.section} id="contact" aria-labelledby="contact-title">
      <div className="container"><div className={styles.banner}>
        <h2 className={styles.title} id="contact-title">Plan your next project.</h2>
        <p className={styles.description}>Explore the capability checklist.</p>
        <a className={styles.button} href="./project-checklist.html">View project checklist</a>
      </div></div>
    </section>
  );
}
