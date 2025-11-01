import {stories} from '@/src/shared/lib/stories';
import StoryCard from './StoryCard';
import styles from './Story.module.css';

const StoryLibrary = () => {
  return (
    <section className='section' id='stories'>
      <div className='section-header'>
        <h2>Explore Our Story Library</h2>
        <p>Choose your adventure and start learning</p>
      </div>
      <div className={styles.storiesGrid}>
        {stories.map((story, index) => (
          <StoryCard key={index} {...story} />
        ))}
      </div>
    </section>
  );
};

export default StoryLibrary;
