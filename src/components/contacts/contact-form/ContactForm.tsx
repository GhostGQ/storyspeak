import styles from './Form.module.css';

const ContactForm = () => {
  return (
    <section className='section'>
      <div className={styles.formContainer}>
        <h2>Send us a Message</h2>
        <p className={styles.subtitle}>
          Fill out the form below and we'll get back to you within 24 hours
        </p>
        <form id='contactForm'>
          <div className={styles.formGroup}>
            <label htmlFor='name'>Full Name *</label>
            <input
              type='text'
              id='name'
              name='name'
              required
              placeholder='John Doe'
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor='email'>Email Address *</label>
            <input
              type='email'
              id='email'
              name='email'
              required
              placeholder='john@example.com'
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor='subject'>Subject *</label>
            <select id='subject' name='subject' required>
              <option value=''>Select a topic</option>
              <option value='general'>General Inquiry</option>
              <option value='support'>Technical Support</option>
              <option value='billing'>Billing Question</option>
              <option value='partnership'>Partnership Opportunity</option>
              <option value='feedback'>Feedback</option>
              <option value='other'>Other</option>
            </select>
          </div>
          <div className={styles.formGroup}>
            <label htmlFor='message'>Message *</label>
            <textarea
              id='message'
              name='message'
              required
              placeholder='Tell us how we can help you...'
            ></textarea>
          </div>
          <button type='submit' className={styles.submitBtn}>
            Send Message
          </button>
          <div className={styles.successMessage} id='successMessage'>
            ✓ Thank you! Your message has been sent successfully. We'll get back
            to you soon.
          </div>
        </form>
      </div>
    </section>
  );
};

export default ContactForm;
