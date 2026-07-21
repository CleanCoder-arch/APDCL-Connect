import { useEffect, useMemo, useState } from "react";
import EmployeePostCard from "../components/post/EmployeePostCard";
import { getAllPosts } from "../api/post.api";
import "../styles/community.css";

const EmployeeCommunityFeed = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [filter, setFilter] = useState("all");

  // ==========================================
  // LOAD POSTS
  // ==========================================

  const loadPosts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getAllPosts();

      setPosts(response.data.data || []);
    } catch (err) {
      console.error(err);
      setError("Unable to load company queries.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPosts();
  }, []);

  // ==========================================
  // FILTER (Future Ready)
  // ==========================================

  const filteredPosts = useMemo(() => {
    return posts;
  }, [posts, filter]);

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <div className="community-loading">
        <h2>Loading Company Queries...</h2>
      </div>
    );
  }

  // ==========================================
  // ERROR
  // ==========================================

  if (error) {
    return (
      <div className="community-error">
        <h2>{error}</h2>

        <button
          className="community-retry-btn"
          onClick={loadPosts}
        >
          Retry
        </button>
      </div>
    );
  }

  // ==========================================
  // UI
  // ==========================================

  return (
    <div className="community-page">

      {/* Header */}

      <div className="community-header">

        <div>

          <h1>Company Query</h1>

          <p>
            View and participate in discussions shared by APDCL employees.
          </p>

        </div>

        <select
          className="community-filter"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All Time</option>
          <option value="today">Today</option>
          <option value="week">This Week</option>
          <option value="month">This Month</option>
        </select>

      </div>

      {/* Count */}

      <div className="community-count">
        Showing <strong>{filteredPosts.length}</strong> of{" "}
        <strong>{posts.length}</strong> queries
      </div>

      {/* Empty */}

      {filteredPosts.length === 0 ? (

        <div className="community-empty">

          <div className="community-empty-icon">
            💬
          </div>

          <h2>No Company Queries Found</h2>

          <p>
            There are currently no discussions available.
            Once employees begin posting, they will appear here.
          </p>

        </div>

      ) : (

        <div className="community-list">

          {filteredPosts.map((post) => (

            <EmployeePostCard
              key={post.id}
              post={post}
            />

          ))}

        </div>

      )}

    </div>
  );
};

export default EmployeeCommunityFeed;