import styles from './Why.module.css';

const WhyItWorks = () => {
  return (
    <section className='section' id='benefits'>
      <div className='section-header'>
        <h2>Why It Works</h2>
        <p>The science-backed way to master English</p>
      </div>
      <div className={styles.benefitsGrid}>
        <div className={styles.benefitCard}>
          <h3>
            <span className={styles.benefitIcon}>🎯</span> Learn by Doing
          </h3>
          <p>
            No more boring drills. Practice real conversations in context, just
            like native speakers learn.
          </p>
        </div>
        <div className={styles.benefitCard}>
          <h3>
            <span className={styles.benefitIcon}>🗣️</span> Natural Conversations
          </h3>
          <p>
            Build confidence speaking English in realistic scenarios before
            facing real-world situations.
          </p>
        </div>
        <div className={styles.benefitCard}>
          <h3>
            <span className={styles.benefitIcon}>🤖</span> AI That Adapts
          </h3>
          <p>
            The story changes based on your choices. Every conversation is
            unique and matches your level.
          </p>
        </div>
        <div className={styles.benefitCard}>
          <h3>
            <span className={styles.benefitIcon}>🧠</span> Memory Through
            Emotion
          </h3>
          <p>
            Stories create emotional connections. You'll remember words and
            phrases naturally, not through repetition.
          </p>
        </div>
      </div>
    </section>
  );
};

export default WhyItWorks;
