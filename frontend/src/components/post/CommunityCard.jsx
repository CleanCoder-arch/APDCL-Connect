import "./CommunityCard.css";

const CommunityCard = ({
  post,
  onDelete,
  onViewComments,
}) => {
  return (
    <div className="community-card">

      {/* Header */}

      <div className="card-header">

        <div className="employee">

          <div className="avatar">
            {post.employees?.full_name?.charAt(0)}
          </div>

          <div>

            <h3>

              {post.employees?.full_name}

            </h3>

            <span>

              {post.employees?.employee_code}

            </span>

          </div>

        </div>

        <small>

          {new Date(post.created_at).toLocaleString()}

        </small>

      </div>

      {/* Title */}

      <h2 className="post-title">

        {post.title}

      </h2>

      {/* Description */}

      <p className="post-content">

        {post.content}

      </p>

      {/* Footer */}

      <div className="post-actions">

    <button
    className="query-action-btn"
>
    👍 Agree ({post.agree_count})
</button>

    <button
    className="query-action-btn"
>
    👎 Disagree ({post.disagree_count})
</button>

    <button
    className="query-action-btn"
    onClick={() => onViewComments(post.id)}
>
    💬 Comments ({post.comment_count})
</button>

</div>

    </div>
  );
};

export default CommunityCard;