import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import API from "../api";

import Navbar from "../components/Navbar";
import PostCard from "../components/PostCard";

import "../styles/Home.css";

function Home() {
  const [posts, setPosts] = useState([]);

  const fetchPosts = async () => {
    try {
      const res = await API.get("/posts");
      setPosts(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <>
      <Navbar />

      <section className="hero">
        <div className="hero-overlay">
          <div className="hero-content">
            <span className="hero-badge">Modern Blogging Platform</span>

            <h1>
              Share Ideas,
              <br />
              Stories & Creativity
            </h1>

            <p>
              Create blogs, connect with readers, share experiences and build
              your own digital space with BlogSphere.
            </p>

            <div className="hero-buttons">
              <Link to="/create">
                <button className="primary-btn">Start Writing</button>
              </Link>

              <Link to="/register">
                <button className="secondary-btn">Join Community</button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="stat-card">
          <h2>{posts.length}+</h2>
          <p>Published Blogs</p>
        </div>

        <div className="stat-card">
          <h2>100+</h2>
          <p>Active Writers</p>
        </div>

        <div className="stat-card">
          <h2>500+</h2>
          <p>Community Comments</p>
        </div>
      </section>

      <section className="blogs-section">
        <div className="section-header">
          <h2>Latest Blogs</h2>
          <p>Explore stories, knowledge and inspiration from writers.</p>
        </div>

        <div className="posts-grid">
          {posts.map((post) => (
            <PostCard key={post._id} post={post} />
          ))}
        </div>
      </section>

      <section className="newsletter">
        <div className="newsletter-content">
          <h2>Stay Updated</h2>

          <p>
            Get the latest blogs and trending stories directly in your inbox.
          </p>

          <div className="newsletter-box">
            <input type="email" placeholder="Enter your email" />

            <button>Subscribe</button>
          </div>
        </div>
      </section>

      <footer className="footer">
        <h2>BlogSphere</h2>
        <p>Built with React, Node.js and MongoDB</p>
      </footer>
    </>
  );
}

export default Home;
