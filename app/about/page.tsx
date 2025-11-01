import Hero from '@/src/components/about/hero/Hero';
import OurStory from '@/src/components/about/our-story/OurStory';
import Stats from '@/src/components/about/Stats/Stats';
import Values from '@/src/components/about/values/Values';
import Team from './../../src/components/about/team/Team';
import FinalCta from '@/src/shared/ui/final-cta/FinalCta';

const About = () => {
  return (
    <main>
      <Hero />
      <OurStory />
      <Stats />
      <Values />
      <Team />
      <FinalCta />
    </main>
  );
};

export default About;
