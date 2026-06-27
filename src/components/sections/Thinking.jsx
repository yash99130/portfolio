import { blogPosts } from '../../data/blogData';
import Reveal from '../ui/Reveal';
import SectionHeader from '../ui/SectionHeader';

export default function Thinking() {
  return (
    <section className="thinking" id="thinking">
      <div className="container">
        <SectionHeader tag="Blog & Insights" title="Thinking in" accent="Code" />

        <div className="thinking-grid">
          {blogPosts.map((post) => (
            <Reveal key={post.id}>
              <article className="blog-card">
                <div className="blog-image" style={{ background: post.gradient }}>
                  <i className={post.icon} />
                </div>
                <div className="blog-body">
                  <span className="blog-date">
                    <i className="far fa-calendar-alt" /> {post.date}
                  </span>
                  <h3 className="blog-title">{post.title}</h3>
                  <p className="blog-excerpt">{post.excerpt}</p>
                  <div className="blog-tags">
                    {post.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <a href={post.href} className="blog-read-more">
                    Read Article <i className="fas fa-arrow-right" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
