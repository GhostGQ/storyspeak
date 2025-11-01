import Link from 'next/link';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <div className={styles.footerSection}>
          <h4>StorySpeak</h4>
          <p style={{color: '#CCCCCC', fontSize: '14px', marginTop: '12px'}}>
            Learn English through the power of interactive stories.
          </p>
        </div>
        <div className={styles.footerSection}>
          <h4>Product</h4>
          <ul className={styles.footerLinks}>
            <li>
              <Link href='/#how'>How It Works</Link>
            </li>
            <li>
              <Link href='/#benefits'>Benefits</Link>
            </li>
            <li>
              <Link href='/#pricing'>Pricing</Link>
            </li>
            <li>
              <Link href='/#preview'>Try Demo</Link>
            </li>
          </ul>
        </div>
        <div className={styles.footerSection}>
          <h4>Company</h4>
          <ul className={styles.footerLinks}>
            <li>
              <Link href='/about'>About Us</Link>
            </li>
            <li>
              <Link href='/blog'>Blog</Link>
            </li>
            <li>
              <Link href='/contacts'>Contact</Link>
            </li>
          </ul>
        </div>
        <div className={styles.footerSection}>
          <h4>Legal</h4>
          <ul className={styles.footerLinks}>
            <li>
              <a href='#'>Privacy Policy</a>
            </li>
            <li>
              <a href='#'>Terms of Service</a>
            </li>
            <li>
              <a href='#'>Cookie Policy</a>
            </li>
          </ul>
        </div>
      </div>
      <div className={styles.footerBottom}>
        <p>&copy; 2025 StorySpeak. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
