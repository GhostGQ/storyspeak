import Link from 'next/link';
import styles from './Pricing.module.css';

const Pricing = () => {
  return (
    <section className='section' id='pricing'>
      <div className='section-header'>
        <h2>Start Free, Upgrade Anytime</h2>
        <p>No credit card required to begin</p>
      </div>
      <div className={styles.pricingGrid}>
        <div className={styles.pricingCard}>
          <h3>Free</h3>
          <div className={styles.pricingPrice}>
            $0<span>/month</span>
          </div>
          <ul className={styles.pricingFeatures}>
            <li>3 story lessons per week</li>
            <li>Basic AI conversations</li>
            <li>Progress tracking</li>
            <li>Community access</li>
          </ul>
          <Link
            href='#start'
            className='btn-secondary'
            style={{width: '100%', textAlign: 'center'}}
          >
            Start Free
          </Link>
        </div>
        <div className={`${styles.pricingCard} ${styles.featured}`}>
          <span className={styles.pricingBadge}>MOST POPULAR</span>
          <h3>PRO</h3>
          <div className={styles.pricingPrice}>
            $12<span>/month</span>
          </div>
          <ul className={styles.pricingFeatures}>
            <li>Unlimited story lessons</li>
            <li>Advanced AI with voice chat</li>
            <li>Custom story creation</li>
            <li>Detailed analytics & reports</li>
            <li>Priority support</li>
            <li>Offline mode</li>
          </ul>
          <Link
            href='#start'
            className='btn-primary'
            style={{
              width: '100%',
              textAlign: 'center',
              background: '#00D9A3',
              color: '#000',
            }}
          >
            Start PRO Trial
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
