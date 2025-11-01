import styles from './FinalCta.module.css';

const FinalCta = () => {
  return (
    <section className={styles.finalCta} id='start'>
      <h2>Start speaking today — the fun way</h2>
      <p>Join thousands learning English through stories they actually enjoy</p>
      <a href='#' className={styles.btnCtaLarge}>
        Start Free
      </a>
      <p className={styles.ctaNote}>
        No credit card required • Takes 30 seconds
      </p>
    </section>
  );
};

export default FinalCta;
