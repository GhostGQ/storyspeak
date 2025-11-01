import Faq from '@/src/components/home/faq/Faq';
import FinalCta from '@/src/shared/ui/final-cta/FinalCta';
import Hero from '@/src/components/home/hero/Hero';
import {HowItWorks} from '@/src/components/home/how/HowItWorks';
import Preview from '@/src/components/home/preview/Preview';
import Pricing from '@/src/components/home/pricing/Pricing';
import SocialProof from '@/src/components/home/social-proof/SocialProof';
import StoryLibrary from '@/src/components/home/story-library/StoryLibrary';
import WhyItWorks from '@/src/components/home/why/WhyItWorks';

export default function Home() {
  return (
    <main>
      <Hero />
      <HowItWorks />
      <WhyItWorks />
      <StoryLibrary />
      <Preview />
      <SocialProof />
      <Pricing />
      <Faq />
      <FinalCta />
    </main>
  );
}
