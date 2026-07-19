import { useEffect, useState } from "react";
import { getAllPosts, createPost } from "../api/post.api";

const EmployeeFeed = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [creating, setCreating] = useState(false);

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
      console.error("Failed to load posts:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load community posts"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPosts();
  }, []);

  // ==========================================
  // CREATE POST
  // ==========================================

  const handleCreatePost = async (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      alert("Please enter title and content");
      return;
    }

    try {
      setCreating(true);

      await createPost({
        title: title.trim(),
        content: content.trim(),
      });

      alert("Post created successfully");

      setTitle("");
      setContent("");
      setShowCreateForm(false);

      await loadPosts();
    } catch (err) {
      console.error("Create post error:", err);

      alert(
        err.response?.data?.message ||
          "Unable to create post"
      );
    } finally {
      setCreating(false);
    }
  };

  return (
    <div>
      {/* HEADER */}

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "25px",
        }}
      >
        <div>
          <h1 style={{ margin: 0 }}>
            Community Feed
          </h1>

          <p style={{ marginTop: "5px" }}>
            View posts and discussions from APDCL employees.
          </p>
        </div>

        <button
          onClick={() =>
            setShowCreateForm(!showCreateForm)
          }
          style={{
            padding: "10px 18px",
            cursor: "pointer",
          }}
        >
          {showCreateForm
            ? "Cancel"
            : "+ Create Post"}
        </button>
      </div>

      {/* CREATE POST FORM */}

      {showCreateForm && (
        <form
          onSubmit={handleCreatePost}
          style={{
            background: "white",
            padding: "20px",
            marginBottom: "20px",
            borderRadius: "8px",
          }}
        >
          <h3>Create New Post</h3>

          <input
            type="text"
            placeholder="Post title"
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "12px",
              boxSizing: "border-box",
            }}
          />

          <textarea
            placeholder="Write your post..."
            value={content}
            onChange={(e) =>
              setContent(e.target.value)
            }
            rows={5}
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "12px",
              boxSizing: "border-box",
            }}
          />

          <button
            type="submit"
            disabled={creating}
            style={{
              padding: "10px 18px",
              cursor: "pointer",
            }}
          >
            {creating
              ? "Posting..."
              : "Publish Post"}
          </button>
        </form>
      )}

      {/* LOADING */}

      {loading && (
        <p>Loading posts...</p>
      )}

      {/* ERROR */}

      {!loading && error && (
        <p>{error}</p>
      )}

      {/* EMPTY */}

      {!loading &&
        !error &&
        posts.length === 0 && (
          <div
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "8px",
            }}
          >
            No posts available yet.
          </div>
        )}

      {/* POSTS */}

      {!loading &&
        !error &&
        posts.map((post) => (
          <div
            key={post.id}
            style={{
              background: "white",
              padding: "20px",
              marginBottom: "15px",
              borderRadius: "8px",
              border: "1px solid #e2e8f0",
            }}
          >
            {/* EMPLOYEE */}

            <div
              style={{
                marginBottom: "12px",
              }}
            >
              <strong>
                {post.employees?.full_name ||
                  "APDCL Employee"}
              </strong>

              <span
                style={{
                  marginLeft: "8px",
                  fontSize: "13px",
                }}
              >
                {post.employees?.employee_code
                  ? `(${post.employees.employee_code})`
                  : ""}
              </span>
            </div>

            {/* POST */}

            <h2>{post.title}</h2>

            <p>{post.content}</p>

            {/* DATE */}

            <div
              style={{
                fontSize: "13px",
                marginTop: "15px",
              }}
            >
              {post.created_at
                ? new Date(
                    post.created_at
                  ).toLocaleString()
                : ""}
            </div>

            {/* ACTIONS - NEXT STEP */}

            <div
              style={{
                display: "flex",
                gap: "15px",
                marginTop: "15px",
                paddingTop: "12px",
                borderTop:
                  "1px solid #e2e8f0",
              }}
            >
              <button disabled>
                👍 Upvote
              </button>

              <button disabled>
                👎 Downvote
              </button>

              <button disabled>
                💬 Comments
              </button>
            </div>
          </div>
        ))}
    </div>
  );
};

export default EmployeeFeed;