import React, { useState, useEffect } from "react";
import "./Blog.css";

const Blog = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBlog, setSelectedBlog] = useState(null);
  const [showBlogDetail, setShowBlogDetail] = useState(false);

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const response = await fetch("http://localhost:8000/api/blogs/");
      if (response.ok) {
        const data = await response.json();
        setBlogs(data);
      }
    } catch (error) {
      console.error("Error fetching blogs:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleBlogClick = async (blogId) => {
    try {
      const response = await fetch(
        `http://localhost:8000/api/blogs/${blogId}/`
      );
      if (response.ok) {
        const data = await response.json();
        setSelectedBlog(data);
        setShowBlogDetail(true);
      }
    } catch (error) {
      console.error("Error fetching blog detail:", error);
    }
  };

  const closeBlogDetail = () => {
    setShowBlogDetail(false);
    setSelectedBlog(null);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="blog-container">
        <div className="loading">Loading blogs...</div>
      </div>
    );
  }

  return (
    <div className="blog-container">
      <div className="blog-hero">
        <div className="hero-content">
          <h1>Our Blog</h1>
          <p>
            Stay updated with the latest insights on waste management,
            sustainability, and environmental solutions.
          </p>
        </div>
      </div>

      <div className="blog-content">
        <div className="container">
          {blogs.length === 0 ? (
            <div className="no-blogs">
              <p>No blogs available at the moment. Check back later!</p>
            </div>
          ) : (
            <div className="blogs-grid">
              {blogs.map((blog) => (
                <div key={blog.id} className="blog-card">
                  <div className="blog-image">
                    {blog.featured_image ? (
                      <img
                        src={blog.featured_image}
                        alt={blog.title}
                        onError={(e) => {
                          e.target.src =
                            "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
                        }}
                      />
                    ) : (
                      <img
                        src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                        alt="Default blog image"
                      />
                    )}
                    <div className="blog-overlay">
                      <button
                        className="read-more-btn"
                        onClick={() => handleBlogClick(blog.id)}
                      >
                        Read More
                      </button>
                    </div>
                  </div>

                  <div className="blog-content-card">
                    <div className="blog-meta">
                      <span className="blog-author">👤 {blog.author}</span>
                      <span className="blog-date">
                        📅 {formatDate(blog.created_at)}
                      </span>
                    </div>

                    <h3 className="blog-title">{blog.title}</h3>

                    <p className="blog-excerpt">
                      {blog.excerpt || blog.content.substring(0, 150) + "..."}
                    </p>

                    {blog.tags && (
                      <div className="blog-tags">
                        {blog.tags.split(",").map((tag, index) => (
                          <span key={index} className="tag">
                            {tag.trim()}
                          </span>
                        ))}
                      </div>
                    )}

                    <button
                      className="read-full-btn"
                      onClick={() => handleBlogClick(blog.id)}
                    >
                      Read Full Article →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {showBlogDetail && selectedBlog && (
        <div className="blog-detail-modal">
          <div className="modal-content">
            <div className="modal-header">
              <button className="close-btn" onClick={closeBlogDetail}>
                ×
              </button>
            </div>

            <div className="blog-detail-content">
              <div className="blog-detail-image">
                {selectedBlog.featured_image ? (
                  <img
                    src={selectedBlog.featured_image}
                    alt={selectedBlog.title}
                    onError={(e) => {
                      e.target.src =
                        "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
                    }}
                  />
                ) : (
                  <img
                    src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                    alt="Default blog image"
                  />
                )}
              </div>

              <div className="blog-detail-text">
                <div className="blog-detail-meta">
                  <span className="blog-author">👤 {selectedBlog.author}</span>
                  <span className="blog-date">
                    📅 {formatDate(selectedBlog.created_at)}
                  </span>
                </div>

                <h1 className="blog-detail-title">{selectedBlog.title}</h1>

                {selectedBlog.tags && (
                  <div className="blog-detail-tags">
                    {selectedBlog.tags.split(",").map((tag, index) => (
                      <span key={index} className="tag">
                        {tag.trim()}
                      </span>
                    ))}
                  </div>
                )}

                <div className="blog-detail-body">
                  {selectedBlog.content.split("\n").map((paragraph, index) => (
                    <p key={index} className="blog-paragraph">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Blog;
