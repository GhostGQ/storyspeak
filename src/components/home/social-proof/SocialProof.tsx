import styles from './SocialProof.module.css';

const SocialProof = () => {
  return (
    <section className={styles.socialProof}>
      <div className='section-header'>
        <h2>Loved by Learners Worldwide</h2>
      </div>
      <div className={styles.testimonialsGrid}>
        <div className={styles.testimonialCard}>
          <div className={styles.testimonialHeader}>
            <div className={styles.avatar}></div>
            <div className={styles.testimonialInfo}>
              <h4>Maria Santos</h4>
              <p>Business Student, Brazil</p>
            </div>
          </div>
          <div className={styles.testimonialText}>
            "Finally, English learning that doesn't feel like studying! I'm
            actually excited to practice every day. My speaking improved so much
            in just 3 weeks."
          </div>
        </div>
        <div className={styles.testimonialCard}>
          <div className={styles.testimonialHeader}>
            <div className={styles.avatar}></div>
            <div className={styles.testimonialInfo}>
              <h4>Kenji Tanaka</h4>
              <p>Software Engineer, Japan</p>
            </div>
          </div>
          <div className={styles.testimonialText}>
            "The AI conversations feel so real. I used to be nervous speaking
            English at work, but now I feel confident joining meetings."
          </div>
        </div>
        <div className={styles.testimonialCard}>
          <div className={styles.testimonialHeader}>
            <div className={styles.avatar}></div>
            <div className={styles.testimonialInfo}>
              <h4>Sofia Popescu</h4>
              <p>Medical Student, Romania</p>
            </div>
          </div>
          <div className={styles.testimonialText}>
            "I've tried apps, books, and classes. This is the only method where
            I actually remember what I learn. The stories stick in my mind!"
          </div>
        </div>
        <div className={styles.testimonialCard}>
          <div className={styles.testimonialHeader}>
            <div className={styles.avatar}></div>
            <div className={styles.testimonialInfo}>
              <h4>Ahmed Hassan</h4>
              <p>Teacher, Egypt</p>
            </div>
          </div>
          <div className={styles.testimonialText}>
            "My students love it! They're learning faster because they're
            engaged. It's like gaming, but you're building real language
            skills."
          </div>
        </div>
      </div>
      <div className={styles.statsBanner}>
        <h3>✨ 1,000+ learners tested the beta</h3>
      </div>
    </section>
  );
};

export default SocialProof;
