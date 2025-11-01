import styles from './Team.module.css';

const Team = () => {
  return (
    <section className={styles.teamSection}>
      <div className={styles.teamHeader}>
        <h2>Meet the Team</h2>
        <p>The people making it happen</p>
      </div>
      <div className={styles.teamGrid}>
        <div className={styles.teamCard}>
          <div className={styles.teamAvatar}></div>
          <h3>Sarah Chen</h3>
          <p className={styles.role}>Co-Founder & CEO</p>
          <p>
            Former ESL teacher turned edtech entrepreneur. Passionate about
            making language learning accessible to everyone.
          </p>
        </div>
        <div className={styles.teamCard}>
          <div className={styles.teamAvatar}></div>
          <h3>Marcus Williams</h3>
          <p className={styles.role}>Co-Founder & CTO</p>
          <p>
            AI researcher with a background in natural language processing.
            Loves building technology that feels human.
          </p>
        </div>
        <div className={styles.teamCard}>
          <div className={styles.teamAvatar}></div>
          <h3>Elena Popov</h3>
          <p className={styles.role}>Head of Content</p>
          <p>
            Award-winning storyteller and linguist. Creates narratives that
            teach while they entertain.
          </p>
        </div>
        <div className={styles.teamCard}>
          <div className={styles.teamAvatar}></div>
          <h3>David Kim</h3>
          <p className={styles.role}>Product Designer</p>
          <p>
            UX designer obsessed with creating intuitive, delightful learning
            experiences.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Team;
