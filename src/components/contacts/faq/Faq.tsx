import styles from './Faq.module.css';

const Faq = () => {
  return (
    <section className='section'>
      <div className='section-header'>
        <h2>Quick Answers</h2>
        <p style={{color: '#666666'}}>Common questions we receive</p>
      </div>
      <div className={styles.faqItem}>
        <h3>What's your response time?</h3>
        <p>
          We typically respond to all inquiries within 24 hours during business
          days. For urgent technical issues, our support team is available via
          live chat.
        </p>
      </div>
      <div className={styles.faqItem}>
        <h3>Do you offer phone support?</h3>
        <p>
          Currently, we provide support via email and live chat. This allows us
          to better document solutions and provide detailed responses to your
          questions.
        </p>
      </div>
      <div className={styles.faqItem}>
        <h3>Can I schedule a demo?</h3>
        <p>
          Absolutely! Select "Partnership Opportunity" in the contact form
          above, and we'll arrange a personalized demo of StorySpeak for your
          team or organization.
        </p>
      </div>
      <div className={styles.faqItem}>
        <h3>How do I report a bug?</h3>
        <p>
          Please use the contact form with "Technical Support" selected. Include
          details about what happened, which device/browser you're using, and
          any error messages you saw.
        </p>
      </div>
    </section>
  );
};

export default Faq;
