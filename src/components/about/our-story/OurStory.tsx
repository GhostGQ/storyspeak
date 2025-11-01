import styles from './OurStory.module.css';

const OurStory = () => {
  return (
    <section className='section'>
      <div className='content-grid'>
        <div className='content-block'>
          <h2>Our Story</h2>
          <p>
            StorySpeak was born from a simple frustration: traditional language
            learning apps felt like homework, not an adventure. Our founders,
            language learners themselves, discovered that they remembered
            conversations from movies and books far better than vocabulary
            lists.
          </p>
          <p>
            That's when the idea clicked: What if learning English could feel
            like playing your favorite story-driven game? What if every
            conversation mattered, every choice shaped your journey, and every
            mistake was just part of the narrative?
          </p>
          <p>
            We combined cutting-edge AI technology with proven storytelling
            techniques to create an experience where you don't study English —
            you live it.
          </p>
        </div>

        <div className='content-block'>
          <h2>Why Interactive Stories?</h2>
          <p>
            Research shows that emotional engagement is the key to memory
            formation. When you care about what happens next in a story, your
            brain naturally absorbs the language used to tell it.
          </p>
          <p>
            Our interactive stories put you in the driver's seat. You're not
            just reading or listening — you're making decisions, solving
            problems, and shaping outcomes. This active participation creates
            the perfect environment for language acquisition.
          </p>
          <p>
            Plus, it's actually fun. Our learners tell us they forget they're
            even studying.
          </p>
        </div>

        <div className='content-block'>
          <h2>The Technology Behind StorySpeak</h2>
          <p>
            Our AI doesn't just follow scripts — it understands context, adapts
            to your level, and creates unique conversational experiences.
            Whether you're ordering coffee or negotiating a business deal, the
            AI responds naturally to your choices.
          </p>
          <p>
            We've trained our models on thousands of real conversations across
            dozens of scenarios, ensuring that the English you learn is
            practical, modern, and culturally relevant.
          </p>
        </div>
      </div>
    </section>
  );
};

export default OurStory;
