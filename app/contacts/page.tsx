import ContactForm from '@/src/components/contacts/contact-form/ContactForm';
import ContactSection from '@/src/components/contacts/contact-section/ContactSection';
import Faq from '@/src/components/contacts/faq/Faq';
import Hero from '@/src/components/contacts/hero/Hero';
import FinalCta from '@/src/shared/ui/final-cta/FinalCta';

const Contacts = () => {
  return (
    <main>
      <Hero />
      <ContactSection />
      <ContactForm />
      <Faq />
      <FinalCta />
    </main>
  );
};

export default Contacts;
