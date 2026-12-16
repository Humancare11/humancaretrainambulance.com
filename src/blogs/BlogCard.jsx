import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import { Calendar, ArrowRight } from "lucide-react";
import fallbackImage from "../assets/Blogs/rail-ambulance.webp";
import FAQSection from "../components/FAQSection";
import { sharedServiceFaqs } from "../components/sharedServiceFaqs";
import "./Blogs.css";

function Blog() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/backend/api/blogs?per_page=50", { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error("Blog list request failed");
        return res.json();
      })
      .then((result) => {
        if (!result?.success || !Array.isArray(result.data)) {
          throw new Error("Blog list response was invalid");
        }
        setPosts(result.data);
      })
      .catch((error) => {
        if (error.name !== "AbortError") setLoadError(true);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, []);

  const allPosts = posts.map((post) => ({
    ...post,
    image: post.featured_image || fallbackImage,
    date: String(post.published_at || "").replace(" ", "T"),
    link: `/blogs/${encodeURIComponent(post.slug)}`,
  }));

  return (
    <main className="blog-page-ui">
      <Helmet>
        <title>Train Ambulance Blog | Medical Transport Insights | Humancare</title>
        <meta
          name="description"
          content="Explore expert insights, healthcare guidance, and useful information about train ambulance services, patient transportation, and long-distance medical transfers."
        />
        <link rel="canonical" href="https://humancaretrainambulance.com/blogs" />
      </Helmet>

      <section className="blog-banner site-hero">
        <div className="site-hero__container blog-banner-container">
          <div className="site-hero__grid blog-banner-grid">
            <div className="site-hero__content blog-banner-content">
              <span className="blog-banner-tag site-hero__eyebrow">Knowledge &amp; Resources</span>
              <h1 className="blog-banner-title site-hero__title">Our Blog</h1>
              <h2 className="blog-banner-subtitle site-hero__subtitle">Insights for Better Medical Transportation</h2>
              <p className="blog-banner-desc site-hero__text">
                Explore expert guidance, patient transportation information,
                healthcare insights, and the latest knowledge about train ambulance
                services and medically supported long-distance transfers.
              </p>
            </div>
            <div className="site-hero__media blog-banner-media">
              <div className="site-hero__card blog-banner-card">
                <img
                  src={fallbackImage}
                  alt="Medical team supporting a patient during a train ambulance transfer"
                  className="site-hero__image blog-banner-image"
                  loading="eager"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="blog-section">
        <div className="container">
          <div className="blog-grid">
            {loading && <p role="status">Loading articles…</p>}
            {!loading && loadError && <p role="alert">Articles are temporarily unavailable. Please try again later.</p>}
            {!loading && !loadError && allPosts.map((post) => (
              <Link to={post.link} key={post.id} className="blog-card">
                <div className="blog-img-container">
                  <img
                    src={post.image}
                    alt={post.metadata?.featured_image_alt || post.title}
                    className="blog-image"
                    loading="lazy"
                  />
                  <div className="blog-title-overlay"><h3>{post.title}</h3></div>
                </div>
                <div className="blog-content">
                  <p className="blog-excerpt">{post.excerpt || ""}</p>
                  <div className="blog-meta">
                    <Calendar size={14} />
                    <span>{post.date ? new Date(post.date).toLocaleDateString() : ""}</span>
                  </div>
                  <span className="blog-btn">Read More <ArrowRight size={16} className="arrow-icon" /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FAQSection
        eyebrow="More about patient transfers"
        title="Train Ambulance Questions Answered"
        description="Explore practical answers about planning a train ambulance journey and the medical arrangements involved."
        faqs={sharedServiceFaqs}
      />
    </main>
  );
}

export default Blog;
