import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import './contact.css';

const NEWS_API_URL = 'https://hn.algolia.com/api/v1/search?tags=front_page&hitsPerPage=12';

const Contact = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    const loadNews = async () => {
      setLoading(true);
      setError('');

      try {
        const response = await fetch(NEWS_API_URL, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`News request failed (${response.status})`);
        }

        const data = await response.json();
        const stories = (Array.isArray(data.hits) ? data.hits : [])
          .filter((story) => story.title || story.story_title)
          .map((story) => ({
            id: story.objectID,
            title: story.title || story.story_title,
            url: story.url || `https://news.ycombinator.com/item?id=${story.objectID}`,
            author: story.author,
            publishedAt: story.created_at,
            points: story.points,
            comments: story.num_comments,
          }));

        setArticles(stories);
      } catch (requestError) {
        if (requestError.name !== 'AbortError') {
          setError('News is temporarily unavailable. Please try again.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadNews();
    return () => controller.abort();
  }, [refresh]);

  return (
    <main className="contact">
      <Helmet>
        <title>Subrata | Tech News</title>
      </Helmet>
      <header className="page-header">
        <p className="page-eyebrow">From the developer community</p>
        <h1 className="page-heading">Latest tech stories</h1>
        <p className="page-description">A fresh selection from Hacker News, updated whenever you visit.</p>
      </header>

      {loading && (
        <div className="news-loading" role="status">
          <span className="spinner-border" aria-hidden="true" />
          <span>Loading the latest stories…</span>
        </div>
      )}

      {!loading && error && (
        <div className="news-message" role="alert">
          <p>{error}</p>
          <button className="news-retry" type="button" onClick={() => setRefresh((value) => value + 1)}>
            Try again
          </button>
        </div>
      )}

      {!loading && !error && articles.length === 0 && (
        <div className="news-message" role="status">No stories are available right now.</div>
      )}

      {!loading && !error && articles.length > 0 && (
        <section className="news-grid" aria-label="Latest tech stories">
          {articles.map((article) => {
            const publishedDate = new Date(article.publishedAt);
            const dateLabel = Number.isNaN(publishedDate.getTime())
              ? ''
              : publishedDate.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });

            return (
              <article className="news-card" key={article.id}>
                <div className="news-card-meta">
                  <span className="news-source">Hacker News</span>
                  {dateLabel && <time dateTime={article.publishedAt}>{dateLabel}</time>}
                </div>
                <h2>{article.title}</h2>
                <p className="news-byline">
                  {article.author ? `Posted by ${article.author}` : 'Community story'}
                  {typeof article.points === 'number' && ` · ${article.points} points`}
                  {typeof article.comments === 'number' && ` · ${article.comments} comments`}
                </p>
                <a className="news-link" href={article.url} target="_blank" rel="noopener noreferrer">
                  Read story <span aria-hidden="true">→</span>
                </a>
              </article>
            );
          })}
        </section>
      )}
    </main>
  );
};

export default Contact;
