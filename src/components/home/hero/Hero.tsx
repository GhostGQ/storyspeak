import styles from './Hero.module.css';

const Hero = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.heroContent}>
        <h1>Learn English through interactive stories</h1>
        <p>
          Not boring lessons — but immersive conversations where your choices
          shape the story and teach you real language.
        </p>
        <div className={styles.heroButtons}>
          <a href='#start' className='btn-primary'>
            Start Free
          </a>
          <a href='#preview' className='btn-secondary'>
            See Example Story
          </a>
        </div>
      </div>
      <div className={styles.heroVisual}>
        <div className={styles.chatMockup}>
          <div className={styles.chatMessageAi}>
            Welcome to the café! What would you like to order?
          </div>
          <div className={styles.chatMessageUser}>
            I'd like a coffee, please.
          </div>
          <div className={styles.chatMessageAi}>
            Great choice! Would you prefer hot or iced?
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
