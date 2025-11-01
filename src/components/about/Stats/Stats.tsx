import styles from './Stats.module.css';

const Stats = () => {
  return (
    <section className={styles.statsSection}>
      <div className={styles.statsGrid}>
        <div className={styles.statItem}>
          <h3>1,000+</h3>
          <p>Active Learners</p>
        </div>
        <div className={styles.statItem}>
          <h3>50+</h3>
          <p>Interactive Stories</p>
        </div>
        <div className={styles.statItem}>
          <h3>25+</h3>
          <p>Countries Reached</p>
        </div>
        <div className={styles.statItem}>
          <h3>95%</h3>
          <p>Satisfaction Rate</p>
        </div>
      </div>
    </section>
  );
};

export default Stats;
