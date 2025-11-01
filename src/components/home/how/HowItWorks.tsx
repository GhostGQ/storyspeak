import styles from './HowItWorks.module.css';

export const HowItWorks = () => {
  return (
    <section className='section' id='how'>
      <div className='section-header'>
        <h2>How It Works</h2>
        <p>Three simple steps to fluent English</p>
      </div>
      <div className={styles.stepsGrid}>
        <div className={styles.stepCard}>
          <div className={styles.stepIcon}>📚</div>
          <h3>Choose a Story</h3>
          <p>
            Pick from adventures, mysteries, daily life scenarios, or create
            your own journey.
          </p>
        </div>
        <div className={styles.stepCard}>
          <div className={styles.stepIcon}>💬</div>
          <h3>Talk to AI Characters</h3>
          <p>
            Have real conversations that adapt to your level and respond to your
            choices.
          </p>
        </div>
        <div className={styles.stepCard}>
          <div className={styles.stepIcon}>🚀</div>
          <h3>Improve Naturally</h3>
          <p>
            Build vocabulary and speaking confidence through engaging stories,
            not memorization.
          </p>
        </div>
      </div>
    </section>
  );
};
