import { Link } from 'react-router-dom';
import { formatDate, usePosts } from '../backend';
import { Icon, useReveal } from './ui';
import { Kicker } from './HomeSections';

export function BlogCard({ post, i = 0 }) {
  return (
    <Link to={`/blog/${post.slug}`} className="treatment post-card reveal" style={{ '--d': `${(i % 3) * 120}ms` }}>
      <span className="treatment__img">
        <img src={post.cover} alt="" loading="lazy" />
      </span>
      <span className="treatment__body">
        <span className="post-card__meta">
          <span className="post-card__cat">{post.category}</span>
          {formatDate(post.publishedAt)}
        </span>
        <span className="treatment__title">{post.title}</span>
        <span className="treatment__text">{post.excerpt}</span>
        <span className="treatment__link">
          Read article <Icon name="arrow" size={16} />
        </span>
      </span>
    </Link>
  );
}

/* "From our blog" strip with the latest articles, used on the home page */
export default function BlogPreview({ count = 3 }) {
  const { data } = usePosts();
  useReveal(data ? 'blog-preview' : null);
  if (!data?.length) return null;

  return (
    <section className="m-section m-blogprev">
      <div className="m-wrap">
        <header className="m-head m-head--split">
          <div>
            <Kicker>Health tips</Kicker>
            <h2 className="m-title" data-split>
              Straight answers, <em>written by our team</em>
            </h2>
          </div>
          <Link to="/blog" className="m-btn m-btn--ghost m-btn--sm">
            All articles <Icon name="arrow" size={16} />
          </Link>
        </header>
        <div className="treatments">
          {data.slice(0, count).map((p, i) => (
            <BlogCard key={p.slug} post={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
