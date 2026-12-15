import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { API } from '../data/catalog';
import { setPageMetadata } from '../utils/seo';
import ShareLinks from '../components/ShareLinks';

export default function Blog() {
  const { id } = useParams();
  const [posts, setPosts] = useState([]);
  const [post, setPost] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    const url = id ? `${API}/api/blog/${id}` : `${API}/api/blog`;
    fetch(url).then(async (response) => {
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Could not load articles');
      if (active) id ? setPost(data) : setPosts(data);
    }).catch((err) => { if (active) setError(err.message); });
    return () => { active = false; };
  }, [id]);

  useEffect(() => {
    if (!post || !id) return;
    setPageMetadata({
      title: `${post.title} | POF Collections Journal`,
      description: (post.excerpt || post.content).slice(0, 300),
      image: post.image || '/pof-collections-logo.jpeg',
      path: `/blog/${id}`,
    });
  }, [id, post]);

  if (id) return <main className="page text-page blog-article">
    <Link to="/blog" className="blog-back">&larr; All articles</Link>
    {error ? <p>{error}</p> : post && <article>
      <header className="blog-article-hero"><p>LITTLE NOTES &middot; POF COLLECTIONS</p><h1>{post.title}</h1><span>{new Date(post.createdAt).toLocaleDateString()}</span></header>
      {post.image && <img className="blog-cover" src={post.image} alt="" />}
      {post.excerpt && <p className="blog-excerpt">{post.excerpt}</p>}
      <div className="blog-body">{post.content.split(/\n\s*\n/).map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
      <ShareLinks path={`/blog/${id}`} title={post.title} />
    </article>}
  </main>;

  return <main className="page blog-page">
    <header className="blog-hero"><p>FROM POF COLLECTIONS</p><h1>Little notes</h1><span>Style ideas, shopping tips and small moments from the POF kidswear edit.</span></header>
    <p className="blog-intro">Ideas, product guides and updates from the POF Collections team.</p>
    {error ? <p>{error}</p> : posts.length ? <div className="blog-grid">{posts.map((article) => <article className="blog-card" key={article._id}>
      <Link to={`/blog/${article._id}`}>
        <div className="blog-card-cover">{article.image ? <img src={article.image} alt="" /> : <div className="blog-image-placeholder" />}<span>{article.title}</span></div>
        <div className="blog-card-copy"><small>{new Date(article.createdAt).toLocaleDateString()}</small><h2>{article.title}</h2><p>{article.excerpt || article.content.slice(0, 150)}</p><span>READ ARTICLE &rarr;</span></div>
      </Link>
    </article>)}</div> : <div className="blog-empty"><h2>New stories are on the way</h2><p>Check back soon for style ideas, shopping tips and collection updates.</p><Link to="/shop" className="shop-now">EXPLORE THE SHOP</Link></div>}
  </main>;
}
