import styles from './Story.module.css';

interface StoryCardProps {
  title: string;
  description: string;
  meta: string;
  metaDuration: string;
  genre: string;
  image: string;
}

const StoryCard = (props: StoryCardProps) => {
  const {title, description, meta, metaDuration, genre, image} = props;

  return (
    <div className={styles.storyCard} data-genre={genre}>
      <div
        className={styles.storyImage}
        style={{
          background: `linear-gradient(135deg, rgba(0,217,163,0.9), rgba(0,179,134,0.9)), url('${image}'); background-size: cover; background-position: center`,
        }}
      >
        <span className={styles.storyBadge}>{genre}</span>
      </div>
      <div className={styles.storyContent}>
        <h3>{title}</h3>
        <p>{description}</p>
        <div className={styles.storyMeta}>
          <span>{meta}</span>
          <span>{metaDuration}</span>
        </div>
        <a href='#start' className={styles.btnStory}>
          Try This Story →
        </a>
      </div>
    </div>
  );
};

export default StoryCard;
