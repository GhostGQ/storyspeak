import styles from './Values.module.css';

const Values = () => {
  return (
    <section className={styles.valuesSection}>
      <div className='section-header'>
        <h2>Our Values</h2>
        <p>The principles that guide everything we do</p>
      </div>
      <div className={styles.valuesGrid}>
        <div className={styles.valueCard}>
          <div className={styles.valueIcon}>🎯</div>
          <h3>Learning First</h3>
          <p>
            Every feature we build, every story we create, must serve one
            purpose: helping you learn English better and faster.
          </p>
        </div>
        <div className={styles.valueCard}>
          <div className={styles.valueIcon}>🌍</div>
          <h3>Accessible to All</h3>
          <p>
            Great education shouldn't be expensive. We're committed to keeping
            core features free and pricing fair.
          </p>
        </div>
        <div className={styles.valueCard}>
          <div className={styles.valueIcon}>✨</div>
          <h3>Joy in Learning</h3>
          <p>
            Learning should spark curiosity and excitement, not dread. We design
            experiences that make you want to come back.
          </p>
        </div>
        <div className={styles.valueCard}>
          <div className={styles.valueIcon}>🚀</div>
          <h3>Constant Innovation</h3>
          <p>
            Language and technology evolve. We're always exploring new ways to
            make learning more effective and engaging.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Values;
