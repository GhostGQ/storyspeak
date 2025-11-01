'use client';

import {useState} from 'react';
import styles from './Faq.module.css';

const Faq = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const faqData = [
    {
      question: 'Do I need to speak English already?',
      answer:
        'No! Our AI adapts to your level, from complete beginner to advanced. You can start with simple phrases and gradually build complexity as you improve.',
    },
    {
      question: 'How is this different from other apps?',
      answer:
        'Unlike traditional apps with repetitive drills, we use interactive storytelling. Your choices matter, making every conversation unique and memorable. You learn through context and emotion, not memorization.',
    },
    {
      question: 'Can I practice speaking out loud?',
      answer:
        'Yes! PRO users get voice chat with AI characters for authentic speaking practice. Free users can type responses and read dialogue aloud.',
    },
    {
      question: 'How long until I see results?',
      answer:
        'Most learners notice improved confidence and vocabulary within 2-3 weeks of daily practice. The key is consistency — even 15 minutes a day makes a huge difference.',
    },
    {
      question: 'Can I cancel anytime?',
      answer:
        'Absolutely! You can cancel your PRO subscription anytime with no questions asked. Your free account remains active forever.',
    },
  ];

  return (
    <section className='section' id='faq'>
      <div className='section-header'>
        <h2>Frequently Asked Questions</h2>
      </div>
      <div className={styles.faqContainer}>
        {faqData.map((faq, index) => (
          <div
            key={index}
            className={`${styles.faqItem} ${
              activeIndex === index ? styles.active : ''
            }`}
          >
            <div
              className={styles.faqQuestion}
              onClick={() => toggleFaq(index)}
            >
              {faq.question}
              <span className={styles.faqIcon}>▼</span>
            </div>
            <div className={styles.faqAnswer}>{faq.answer}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Faq;
