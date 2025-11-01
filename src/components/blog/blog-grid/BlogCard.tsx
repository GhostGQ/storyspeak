import styles from './BlogGrid.module.css';

interface BlogCardProps {
  category: string;
  readingTime: number;
  title: string;
  description: string;
  author: string;
  date: string;
}

const BlogCard = (props: BlogCardProps) => {
  const {category, readingTime, title, description, author, date} = props;

  return (
    <div className={styles.blogCard}>
      <div className={styles.blogImage}></div>
      <div className={styles.blogContent}>
        <div className={styles.blogMeta}>
          <span className={styles.blogCategory}>{category}</span>
          <span>{readingTime} min read</span>
        </div>
        <h2>{title}</h2>
        <p>{description}</p>
        <div className={styles.blogAuthor}>
          <div className={styles.authorAvatar}></div>
          <div className={styles.authorInfo}>
            <div className={styles.authorName}>{author}</div>
            <div className={styles.authorDate}>{date}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;
