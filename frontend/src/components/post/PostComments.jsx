import { useEffect, useState } from "react";

import {
  getPostComments,
  addPostComment,
} from "../../api/post.api";

const PostComments = ({ postId, onClose }) => {
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  // ===============================
  // LOAD COMMENTS
  // ===============================

  const loadComments = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getPostComments(postId);

      setComments(response.data.data || []);
    } catch (err) {
      console.error("Unable to load comments:", err);

      setError("Unable to load comments.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (postId) {
      loadComments();
    }
  }, [postId]);

  // ===============================
  // ADD COMMENT
  // ===============================

  const handleAddComment = async () => {
    const trimmedComment = commentText.trim();

    if (!trimmedComment) {
      alert("Please enter a comment");
      return;
    }

    try {
      setSubmitting(true);

      await addPostComment(
        postId,
        trimmedComment
      );

      setCommentText("");

      // Reload comments immediately
      await loadComments();

    } catch (err) {
      console.error("Unable to add comment:", err);

      alert(
        err.response?.data?.message ||
          "Unable to add comment"
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      style={{
        marginTop: "15px",
        padding: "15px",
        background: "#f8fafc",
        borderRadius: "6px",
      }}
    >
      {/* HEADER */}

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "15px",
        }}
      >
        <strong>
          💬 Comments ({comments.length})
        </strong>

        {onClose && (
          <button onClick={onClose}>
            Close
          </button>
        )}
      </div>

      {/* COMMENTS LIST */}

      {loading ? (
        <p>Loading comments...</p>
      ) : error ? (
        <p>{error}</p>
      ) : comments.length === 0 ? (
        <p>
          No comments yet. Be the first to comment.
        </p>
      ) : (
        comments.map((comment) => (
          <div
            key={comment.id}
            style={{
              padding: "10px 0",
              borderBottom:
                "1px solid #e2e8f0",
            }}
          >
            <div>
              <strong>
                {comment.employees?.full_name ||
                  "Unknown Employee"}
              </strong>

              {comment.employees
                ?.employee_code && (
                <span>
                  {" "}
                  (
                  {
                    comment.employees
                      .employee_code
                  }
                  )
                </span>
              )}
            </div>

            <p
              style={{
                margin: "6px 0",
              }}
            >
              {comment.comment}
            </p>

            <small
              style={{
                color: "#64748b",
              }}
            >
              {comment.created_at
                ? new Date(
                    comment.created_at
                  ).toLocaleString()
                : ""}
            </small>
          </div>
        ))
      )}

      {/* ADD COMMENT */}

      <div
        style={{
          marginTop: "15px",
        }}
      >
        <textarea
          value={commentText}
          onChange={(e) =>
            setCommentText(e.target.value)
          }
          placeholder="Write a comment..."
          rows={3}
          style={{
            width: "100%",
            padding: "10px",
            boxSizing: "border-box",
          }}
        />

        <button
          onClick={handleAddComment}
          disabled={submitting}
          style={{
            marginTop: "8px",
            padding: "8px 15px",
            cursor: submitting
              ? "not-allowed"
              : "pointer",
          }}
        >
          {submitting
            ? "Posting..."
            : "Post Comment"}
        </button>
      </div>
    </div>
  );
};

export default PostComments;