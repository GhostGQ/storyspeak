import styles from './Contact.module.css';

const ContactSection = () => {
  return (
    <section className='section'>
      <div className={styles.contactCards}>
        <div className={styles.contactCard}>
          <div className={styles.contactIcon}>📧</div>
          <h3>Email Us</h3>
          <p>For general inquiries and support</p>
          <a href='mailto:hello@storyspeak.com'>hello@storyspeak.com</a>
        </div>
        <div className={styles.contactCard}>
          <div className={styles.contactIcon}>💬</div>
          <h3>Live Chat</h3>
          <p>Chat with our team in real-time</p>
          <a href='#'>Start Live Chat</a>
        </div>
        <div className={styles.contactCard}>
          <div className={styles.contactIcon}>📱</div>
          <h3>Social Media</h3>
          <p>Follow us for updates and tips</p>
          <a href='#'>@StorySpeak</a>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
