import React, { useMemo } from 'react';
import { blogPosts, navigationSections } from '../data/blogData';
import './Home.css';

const Home: React.FC = () => {
  
  return (
    <div className="home-container">
      <div className="home-content">        
        <h2 className="section-title">Quick Navigation</h2>
        {/* Navigation Cards */}
        <div className="navigation-grid">
          {navigationSections.map((section) => (
            <div key={`nav-section-${section.name}`} className="nav-card">
              <h3 className="nav-card-title">{section.name}</h3>
              <p className="nav-card-description">{section.description}</p>
              <a href="#" className="nav-card-link">→</a>
            </div>
          ))}
        </div>

        {/* Latest Posts Section */}
        <section className="latest-posts">
          <h2 className="section-title">Latest Posts</h2>
          
          <div className="posts-grid">
            {blogPosts.map((post) => (
              <article key={`post-${post.id}`} className="post-card">
                <div className="post-meta">
                  <span className="post-date">{post.date}</span>
                  {post.readTime && <span className="post-read-time">{post.readTime}</span>}
                </div>
                
                <h3 className="post-title">{post.title}</h3>
                
                <p className="post-excerpt">{post.excerpt}</p>
                
                <div className="post-footer">
                  {post.category && <span className="post-category">{post.category}</span>}
                  <button className="read-more-btn">Read full post</button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;