import BlogGrid from '@/src/components/blog/blog-grid/BlogGrid';
import Hero from '@/src/components/blog/hero/Hero';
import FinalCta from '@/src/shared/ui/final-cta/FinalCta';

const Blog = () => {
  return (
    <main>
      <Hero />
      <BlogGrid />
      <FinalCta />
    </main>
  );
};

export default Blog;
