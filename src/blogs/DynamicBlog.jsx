import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet";
import NotFound from "../pages/NotFound";
import fallbackImage from "../assets/Blogs/rail-ambulance.webp";
import "./Blog1.css";
import "./DynamicBlog.css";

const SITE_ORIGIN = "https://humancaretrainambulance.com";

const ALLOWED_TAGS = new Set([
  "a", "article", "b", "blockquote", "br", "button", "code", "details", "div", "em",
  "figcaption", "figure", "h1", "h2", "h3", "h4", "h5", "h6", "hr", "i", "img",
  "li", "main", "ol", "p", "pre", "section", "span", "strong", "table", "tbody",
  "td", "tfoot", "th", "thead", "tr", "ul", "summary",
]);
const DROP_WITH_CONTENT = new Set([
  "script", "style", "iframe", "object", "embed", "form", "input",
  "textarea", "select", "svg", "math", "link", "meta", "base",
]);

function isSafeUrl(value) {
  const v = String(value || "").trim();
  if (!v || /\s/.test(v)) return false;
  if (v.startsWith("/") && !v.startsWith("//")) return true;
  return /^(https?:|mailto:|tel:)/i.test(v) || v.startsWith("#");
}

// Defence in depth: the API already sanitises HTML on the server; this
// allow-list pass runs again in the browser before anything is injected.
function sanitize(html) {
  const doc = new DOMParser().parseFromString(html || "", "text/html");

  const walk = (node) => {
    Array.from(node.childNodes).forEach((child) => {
      if (child.nodeType === 3) return;
      if (child.nodeType !== 1) {
        child.remove();
        return;
      }
      const tag = child.tagName.toLowerCase();
      if (DROP_WITH_CONTENT.has(tag)) {
        child.remove();
        return;
      }
      walk(child);
      if (!ALLOWED_TAGS.has(tag)) {
        child.replaceWith(...Array.from(child.childNodes));
        return;
      }
      Array.from(child.attributes).forEach((attr) => {
        const name = attr.name.toLowerCase();
        const ok =
          (tag === "a" && name === "href" && isSafeUrl(attr.value)) ||
          (tag === "a" && name === "title") ||
          (tag === "meta" && name === "property") ||
          (name === "class" && /^[A-Za-z0-9 _-]{1,512}$/.test(attr.value)) ||
          (tag === "img" && name === "src" && isSafeUrl(attr.value)) ||
          (tag === "button" && name === "type" && attr.value === "button") ||
          (tag === "button" && name === "aria-expanded" && ["true", "false"].includes(attr.value)) ||
          (tag === "button" && name === "aria-controls" && /^[A-Za-z0-9_-]{1,128}$/.test(attr.value)) ||
          (tag === "div" && name === "hidden") ||
          (tag === "img" && ["alt", "title", "width", "height"].includes(name)) ||
          ((tag === "td" || tag === "th") && ["colspan", "rowspan"].includes(name));
        if (!ok) child.removeAttribute(attr.name);
      });
      if (tag === "a") {
        const href = child.getAttribute("href") || "";
        child.setAttribute("rel", "noopener noreferrer");
        if (/^https?:/i.test(href) && !href.startsWith(window.location.origin)) {
          child.setAttribute("target", "_blank");
        }
      }
      if (tag === "img") child.setAttribute("loading", "lazy");
    });
  };

  walk(doc.body);
  return doc.body.innerHTML;
}

const absolute = (value) => {
  if (!value) return "";
  try {
    return new URL(value, SITE_ORIGIN).href;
  } catch {
    return "";
  }
};

const hasOwnImage = (post) =>
  Boolean(post.featured_image) && !post.featured_image.endsWith("/default.webp");

const formatDate = (value) => {
  if (!value) return "";
  const d = new Date(String(value).replace(" ", "T"));
  return Number.isNaN(d.getTime()) ? "" : d.toLocaleDateString();
};

function DynamicBlog({ slugOverride }) {
  const params = useParams();
  const slug = slugOverride || params.slug;
  const articleRef = useRef(null);
  const [state, setState] = useState({
    loading: true,
    post: null,
    related: [],
    error: "",
  });

  useEffect(() => {
    const controller = new AbortController();
    setState({ loading: true, post: null, related: [], error: "" });

    fetch(`/backend/api/blogs/${encodeURIComponent(slug)}`, {
      signal: controller.signal,
    })
      .then(async (res) => {
        if (res.status === 404) {
          setState({ loading: false, post: null, related: [], error: "" });
          return;
        }
        const payload = await res.json();
        if (!res.ok || !payload.success || !payload.data) {
          throw new Error("bad response");
        }
        setState({
          loading: false,
          post: payload.data,
          related: Array.isArray(payload.related) ? payload.related : [],
          error: "",
        });
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          setState({
            loading: false,
            post: null,
            related: [],
            error: "This article is temporarily unavailable. Please try again later.",
          });
        }
      });

    return () => controller.abort();
  }, [slug]);

  useEffect(() => {
    const root = articleRef.current;
    if (!root) return undefined;
    const toggleFaq = (event) => {
      const button = event.target.closest(".b5-faq-question");
      if (!button || !root.contains(button)) return;
      const item = button.closest(".b5-faq-item");
      if (!item) return;
      const open = !item.classList.contains("b5-faq-open");
      item.classList.toggle("b5-faq-open", open);
      button.setAttribute("aria-expanded", String(open));
      const answer = button.nextElementSibling;
      if (answer?.classList.contains("b5-faq-answer")) answer.hidden = !open;
    };
    root.addEventListener("click", toggleFaq);
    return () => root.removeEventListener("click", toggleFaq);
  }, [state.post]);

  const { loading, post, related, error } = state;
  const html = useMemo(() => (post ? sanitize(post.content) : ""), [post]);

  if (loading) {
    return (
      <section className="dyn-blog-status" aria-live="polite">
        Loading article...
      </section>
    );
  }
  if (error) {
    return (
      <section className="dyn-blog-status" role="alert">
        {error}
      </section>
    );
  }
  if (!post) return <NotFound />;

  const meta = post.metadata || {};
  // Links added by the admin; only http(s) or site-relative URLs are rendered.
  const manualLinks = (Array.isArray(meta.related_links) ? meta.related_links : [])
    .filter((l) => l && typeof l.url === "string" && /^(\/(?!\/)|https?:\/\/)/i.test(l.url));
  const title = post.meta_title || post.title;
  const description = post.meta_description || (meta.legacy_template ? "" : post.excerpt || post.title);
  const documentTitle = meta.legacy_template ? title : `${title} | Humancare Blog`;
  const canonical =
    absolute(post.canonical_url) || `${SITE_ORIGIN}/blogs/${post.slug}`;
  const heroSrc = hasOwnImage(post) ? post.featured_image : fallbackImage;
  const shareImage = hasOwnImage(post) ? absolute(post.featured_image) : "";
  const robots = meta.meta_robots || "index, follow";
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description,
    image: shareImage || undefined,
    author: { "@type": "Organization", name: post.author || "Humancare" },
    publisher: { "@type": "Organization", name: "Humancare Train Ambulance" },
    datePublished: post.published_at || undefined,
    dateModified: post.updated_at || post.published_at || undefined,
    mainEntityOfPage: canonical,
  };

  return (
    <>
      <Helmet>
        <title>{documentTitle}</title>
        {description && <meta name="description" content={description} />}
        {(!meta.legacy_template || meta.meta_robots) && <meta name="robots" content={robots} />}
        <link rel="canonical" href={canonical} />
        {(!meta.legacy_template || meta.schema_type) && <meta property="og:type" content="article" />}
        {(!meta.legacy_template || meta.og_title) && <meta property="og:title" content={meta.og_title || title} />}
        {(!meta.legacy_template || meta.og_description) && <meta property="og:description" content={meta.og_description || description} />}
        {(!meta.legacy_template || meta.og_url) && <meta property="og:url" content={meta.og_url || canonical} />}
        {(meta.og_image || (!meta.legacy_template && shareImage)) && <meta property="og:image" content={absolute(meta.og_image) || shareImage} />}
        {(!meta.legacy_template || meta.legacy_twitter_card) && <meta name="twitter:card" content={meta.legacy_twitter_card || "summary_large_image"} />}
        {(!meta.legacy_template || meta.twitter_title) && <meta name="twitter:title" content={meta.twitter_title || title} />}
        {(!meta.legacy_template || meta.twitter_description) && <meta name="twitter:description" content={meta.twitter_description || description} />}
        {(meta.twitter_image || (!meta.legacy_template && shareImage)) && <meta name="twitter:image" content={absolute(meta.twitter_image) || shareImage} />}
        {meta.legacy_template && Array.isArray(meta.legacy_jsonld)
          ? meta.legacy_jsonld.map((item, index) => <script key={`legacy-schema-${index}`} type="application/ld+json">{JSON.stringify(item).replace(/</g, "\\u003c")}</script>)
          : !meta.legacy_template && <script type="application/ld+json">{JSON.stringify(schema)}</script>}
      </Helmet>

      {meta.legacy_template && meta.legacy_full_markup ? (
        <div
          ref={articleRef}
          className="legacy-blog-page"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      ) : (
        <>
          <section className={meta.legacy_template ? "blog-banner-d" : "blog-banner-d dyn-blog-banner"}>
            <img
              src={heroSrc}
              alt={meta.featured_image_alt || post.title}
              className="banner-img"
              onError={(e) => {
                if (e.currentTarget.dataset.fallback) return;
                e.currentTarget.dataset.fallback = "1";
                e.currentTarget.src = fallbackImage;
              }}
            />
            <div className="banner-overlay"></div>
            <div className="banner-text"><h1>{post.title}</h1></div>
          </section>

          <section className={meta.legacy_template ? "blog-content" : "dyn-blog-section"}>
            <div
              ref={articleRef}
              className={meta.legacy_template ? "content-wrapper" : "content-wrapper dyn-blog-body"}
            >
              {!meta.legacy_template && <p className="dyn-blog-meta">
                {post.author && <span>By {post.author}</span>}
                {post.category?.name && <span>{post.category.name}</span>}
                {formatDate(post.published_at) && <span>{formatDate(post.published_at)}</span>}
              </p>}
              <div dangerouslySetInnerHTML={{ __html: html }} />
            </div>
          </section>
        </>
      )}

      {!meta.legacy_template && <>
        {(manualLinks.length > 0 || related.length > 0) && (
          <div className="dyn-blog-related">
            <h2>Related articles</h2>
            <ul>
              {manualLinks.map((l, i) => (
                <li key={`ml-${i}`}>
                  {l.url.startsWith("/") ? (
                    <Link to={l.url}>{l.title || l.url}</Link>
                  ) : (
                    <a href={l.url} target="_blank" rel="noopener noreferrer">
                      {l.title || l.url}
                    </a>
                  )}
                </li>
              ))}
              {related.map((r) => (
                <li key={r.id}>
                  <Link to={`/blogs/${encodeURIComponent(r.slug)}`}>
                    {r.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        <p className="dyn-blog-back">
          <Link to="/blogs">&larr; Back to all articles</Link>
        </p>
      </>}
    </>
  );
}

export default DynamicBlog;
