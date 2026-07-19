import { useEffect, useState } from "react";

import {
  getAllPosts,
  deletePost,
  getPostComments,
} from "../api/post.api";

const AdminCommunityFeed = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [openCommentsPostId, setOpenCommentsPostId] =
    useState(null);

  const [comments, setComments] = useState({});

  // ===============================
  // LOAD POSTS
  // ===============================

  const loadPosts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getAllPosts();

      setPosts(response.data.data || []);
    } catch (err) {
      console.error(err);

      setError("Unable to load community posts.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPosts();
  }, []);

  // ===============================
  // LOAD COMMENTS
  // ===============================

  const handleViewComments = async (postId) => {
    if (openCommentsPostId === postId) {
      setOpenCommentsPostId(null);
      return;
    }

    try {
      const response =
        await getPostComments(postId);

      setComments((previous) => ({
        ...previous,
        [postId]: response.data.data || [],
      }));

      setOpenCommentsPostId(postId);
    } catch (err) {
      console.error(err);

      alert("Unable to load comments");
    }
  };

  // ===============================
  // DELETE POST
  // ===============================

  const handleDeletePost = async (postId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this post?"
    );

    if (!confirmed) {
      return;
    }

    try {
      await deletePost(postId);

      alert("Post deleted successfully");

      setPosts((previousPosts) =>
        previousPosts.filter(
          (post) => post.id !== postId
        )
      );
    } catch (err) {
      console.error(err);

      alert(
        err.response?.data?.message ||
          "Unable to delete post"
      );
    }
  };

  // ===============================
  // LOADING
  // ===============================

  if (loading) {
    return <h2>Loading Community Posts...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  // ===============================
  // UI
  // ===============================

  return (
    <div>
      <div
        style={{
          marginBottom: "25px",
        }}
      >
        <h1>Community Monitoring</h1>

        <p>
          Monitor posts and discussions created by
          APDCL employees.
        </p>
      </div>

      {posts.length === 0 ? (
        <div>
          <p>No community posts found.</p>
        </div>
      ) : (
        posts.map((post) => (
          <div
            key={post.id}
            style={{
              background: "white",
              padding: "20px",
              marginBottom: "20px",
              borderRadius: "8px",
              border: "1px solid #e2e8f0",
            }}
          >
            {/* EMPLOYEE */}

            <div>
              <strong>
                {post.employees?.full_name ||
                  "Unknown Employee"}
              </strong>

              {post.employees?.employee_code && (
                <span>
                  {" "}
                  (
                  {
                    post.employees
                      .employee_code
                  }
                  )
                </span>
              )}
            </div>

            {/* POST */}

            <h2
              style={{
                marginBottom: "5px",
              }}
            >
              {post.title}
            </h2>

            <p>{post.content}</p>

            <small>
              {post.created_at
                ? new Date(
                    post.created_at
                  ).toLocaleString()
                : ""}
            </small>

            <hr />

            {/* INFORMATION */}

            <div
              style={{
                display: "flex",
                gap: "15px",
                alignItems: "center",
                flexWrap: "wrap",
              }}
            >
              <span>
                👍 Upvotes:{" "}
                {post.upvotes ?? 0}
              </span>

              <span>
                👎 Downvotes:{" "}
                {post.downvotes ?? 0}
              </span>

              <button
                onClick={() =>
                  handleViewComments(post.id)
                }
              >
                💬 View Comments
              </button>

              <button
                onClick={() =>
                  handleDeletePost(post.id)
                }
                style={{
                  color: "#dc2626",
                }}
              >
                Delete Post
              </button>
            </div>

            {/* COMMENTS */}

            {openCommentsPostId ===
              post.id && (
              <div
                style={{
                  marginTop: "15px",
                  padding: "15px",
                  background: "#f8fafc",
                }}
              >
                <h3>
                  Comments (
                  {comments[post.id]?.length ||
                    0}
                  )
                </h3>

                {!comments[post.id] ||
                comments[post.id].length ===
                  0 ? (
                  <p>No comments.</p>
                ) : (
                  comments[post.id].map(
                    (comment) => (
                      <div
                        key={comment.id}
                        style={{
                          padding: "10px 0",
                          borderBottom:
                            "1px solid #ddd",
                        }}
                      >
                        <strong>
                          {comment.employees
                            ?.full_name ||
                            "Unknown Employee"}
                        </strong>

                        {comment.employees
                          ?.employee_code && (
                          <span>
                            {" "}
                            (
                            {
                              comment
                                .employees
                                .employee_code
                            }
                            )
                          </span>
                        )}

                        <p>
                          {comment.comment}
                        </p>

                        <small>
                          {comment.created_at
                            ? new Date(
                                comment.created_at
                              ).toLocaleString()
                            : ""}
                        </small>
                      </div>
                    )
                  )
                )}
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
};

export default AdminCommunityFeed;