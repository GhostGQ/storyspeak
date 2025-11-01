import {blogArticles} from '@/src/shared/lib/blog-articles';
import BlogCard from './BlogCard';
import styles from './BlogGrid.module.css';

const BlogGrid = () => {
  return (
    <section className={styles.blogSection}>
      <div className={styles.blogGrid}>
        {blogArticles.map(article => (
          <BlogCard
            key={article.title}
            category={article.category}
            readingTime={article.readingTime}
            title={article.title}
            description={article.description}
            author={article.author}
            date={article.date}
          />
        ))}
      </div>
    </section>
  );
};

export default BlogGrid;
