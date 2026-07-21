import { useState } from "react";
import {
  ThumbsUp,
  ThumbsDown,
  MessageCircle,
  Share2,
} from "lucide-react";

import ReactionList from "./ReactionList";
import PostComments from "./PostComments";

const EmployeePostCard = ({ post }) => {
  const [showAgree, setShowAgree] = useState(false);
  const [showDisagree, setShowDisagree] = useState(false);
  const [showComments, setShowComments] = useState(false);

  const upvotes = post.upvotes ?? 0;
  const downvotes = post.downvotes ?? 0;
  const commentCount = post.comment_count ?? 0;

  const totalEmployees = 250;
  const totalReactions = upvotes + downvotes;

  const progress =
    totalEmployees > 0
      ? (totalReactions / totalEmployees) * 100
      : 0;

  const employee = post.employees || {};

  const initials =
    employee.full_name
      ?.split(" ")
      .map((word) => word[0])
      .join("")
      .substring(0, 2)
      .toUpperCase() || "AP";

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="employee-post-card">

      {/* HEADER */}

      <div className="post-header">

        <div className="post-user-info">

          <div className="post-avatar">
            {initials}
          </div>

          <div className="post-user">

            <h3>
              {employee.full_name || "Unknown Employee"}
            </h3>

            <p>
              {employee.designation || "Employee"}

              {" • "}

              {employee.circle ||
                employee.department ||
                "APDCL"}

            </p>

            {employee.employee_code && (
              <small className="employee-code">
                {employee.employee_code}
              </small>
            )}

          </div>

        </div>

        <div className="post-date">
          {post.created_at
            ? new Date(post.created_at).toLocaleString(
                "en-IN",
                {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                  hour: "numeric",
                  minute: "2-digit",
                }
              )
            : ""}
        </div>

      </div>

      {/* TITLE */}

      <h2 className="post-title">
        {post.title}
      </h2>

      {/* CONTENT */}

      <p className="post-content">
        {post.content}
      </p>

      {/* PROGRESS */}

      <div className="reaction-progress">
        <div
          className="reaction-progress-fill"
          style={{
            width: `${progress}%`,
          }}
        />
      </div>

      <div className="reaction-summary">
        <span>
          {totalReactions} of {totalEmployees} employees reacted
        </span>
      </div>

      <hr className="post-divider" />

      {/* ACTION BUTTONS */}

      <div className="post-actions">

        <button
          className="action-button"
          onClick={() => {
            setShowAgree(!showAgree);
            setShowDisagree(false);
            setShowComments(false);
          }}
        >
          <ThumbsUp size={18} />
          <span>Agree • {upvotes}</span>
        </button>

        <button
          className="action-button"
          onClick={() => {
            setShowDisagree(!showDisagree);
            setShowAgree(false);
            setShowComments(false);
          }}
        >
          <ThumbsDown size={18} />
          <span>Disagree • {downvotes}</span>
        </button>

        <button
          className="action-button"
          onClick={() => {
            setShowComments(!showComments);
            setShowAgree(false);
            setShowDisagree(false);
          }}
        >
          <MessageCircle size={18} />
          <span>Comments • {commentCount}</span>
        </button>

        <button
          className="share-button"
          onClick={copyLink}
        >
          <Share2 size={18} />
          <span>Share</span>
        </button>

      </div>

      {/* REACTION LISTS */}

      {showAgree && (
        <div className="reaction-section">

          <h4 className="reaction-heading">
            👍 Who Agreed
          </h4>

          <ReactionList
            postId={post.id}
            type="UPVOTE"
          />

        </div>
      )}

      {showDisagree && (
        <div className="reaction-section">

          <h4 className="reaction-heading">
            👎 Who Disagreed
          </h4>

          <ReactionList
            postId={post.id}
            type="DOWNVOTE"
          />

        </div>
      )}

      {showComments && (
        <div className="comment-section">

          <PostComments
            postId={post.id}
          />

        </div>
      )}

    </div>
  );
};

export default EmployeePostCard;