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

  const loadComments = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getPostComments(postId);

      setComments(response.data.data || []);
    } catch (err) {
      console.error(err);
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

  const handleAddComment = async () => {
    const text = commentText.trim();

    if (!text) {
      alert("Please enter a comment.");
      return;
    }

    try {
      setSubmitting(true);

      await addPostComment(postId, text);

      setCommentText("");

      await loadComments();
    } catch (err) {
      console.error(err);

      alert(
        err.response?.data?.message ||
          "Unable to add comment."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="comments-wrapper">

      <div className="comments-header">

        <div>
          <h3>
            Comments ({comments.length})
          </h3>

          <p>
            Employee discussion on this query
          </p>
        </div>

        {onClose && (
          <button
            className="close-btn"
            onClick={onClose}
          >
            Close
          </button>
        )}

      </div>

      {loading && (
        <div className="comments-empty">
          Loading comments...
        </div>
      )}

      {!loading && error && (
        <div className="comments-empty">
          {error}
        </div>
      )}

      {!loading &&
        !error &&
        comments.length === 0 && (
          <div className="comments-empty">
            No comments yet.
          </div>
        )}

      {!loading &&
        !error &&
        comments.map((comment) => {
          const employee =
            comment.employees || {};

          const initials =
            employee.full_name
              ?.split(" ")
              .map((x) => x[0])
              .join("")
              .substring(0, 2)
              .toUpperCase() || "A";

          return (
            <div
              key={comment.id}
              className="comment-card"
            >
              <div className="comment-avatar">
                {initials}
              </div>

              <div className="comment-content">

                <div className="comment-top">

                  <div>

                    <strong>
                      {employee.full_name ||
                        "Unknown Employee"}
                    </strong>

                    <div className="comment-role">
                      {employee.employee_code}
                    </div>

                  </div>

                  <span className="comment-date">
                    {comment.created_at
                      ? new Date(
                          comment.created_at
                        ).toLocaleString()
                      : ""}
                  </span>

                </div>

                <p className="comment-text">
                  {comment.comment}
                </p>

              </div>

            </div>
          );
        })}

      <div className="comment-box">

        <textarea
          rows={4}
          value={commentText}
          onChange={(e) =>
            setCommentText(e.target.value)
          }
          placeholder="Write a comment..."
        />

        <button
          onClick={handleAddComment}
          disabled={submitting}
          className="post-comment-btn"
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