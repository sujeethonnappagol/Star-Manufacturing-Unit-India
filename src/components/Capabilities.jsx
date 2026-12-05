import React from 'react';
import styles from './Capabilities.module.css';

const capabilities = [
  { title: 'Precision components', description: 'Parts designed around your drawings and specifications.', icon: '/assets/feature_01.svg' },
  { title: 'Process planning', description: 'Coordinate materials, tooling and production requirements.', icon: '/assets/feature_02.svg' },
  { title: 'Quality inspection', description: 'Define inspection checkpoints before dispatch.', icon: '/assets/feature_03.svg' },
];

export default function Capabilities() {
  return (
    <section className={styles.section} id="capabilities" aria-labelledby="capabilities-title">
      <div className="container">
        <h2 className={styles.title} id="capabilities-title">Our capabilities</h2>
        <p className={styles.subtitle}>From specifications to dispatch.</p>
        <div className={styles.grid}>{capabilities.map((item) => (
          <article className={styles.card} key={item.title}>
            <img className={styles.icon} src={item.icon} alt="" aria-hidden="true" />
            <h3>{item.title}</h3><p>{item.description}</p>
          </article>
        ))}</div>
      </div>
    </section>
  );
}
