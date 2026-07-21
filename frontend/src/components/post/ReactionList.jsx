import { useEffect, useState } from "react";
import { getPostVotes } from "../../api/post.api";

const ReactionList = ({ postId, type }) => {
  const [loading, setLoading] = useState(true);
  const [reactions, setReactions] = useState([]);
  const [error, setError] = useState("");

  const loadReactions = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getPostVotes(postId);

      const votes = response.data.data || [];

      setReactions(
        votes.filter((vote) => vote.vote_type === type)
      );
    } catch (err) {
      console.error(err);
      setError("Unable to load reactions.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (postId) {
      loadReactions();
    }
  }, [postId, type]);

  if (loading) {
    return (
      <div className="reaction-loading">
        Loading reactions...
      </div>
    );
  }

  if (error) {
    return (
      <div className="reaction-error">
        {error}
      </div>
    );
  }

  if (reactions.length === 0) {
    return (
      <div className="reaction-empty">
        No employees have{" "}
        {type === "UPVOTE"
          ? "agreed"
          : "disagreed"}{" "}
        yet.
      </div>
    );
  }

  return (
    <div className="reaction-list">

      <h3 className="reaction-list-title">
        {type === "UPVOTE"
          ? "WHO REACTED"
          : "WHO DISAGREED"}
      </h3>

      {reactions.map((vote) => {
        const employee = vote.employees || {};

        const initials =
          employee.full_name
            ?.split(" ")
            .map((word) => word[0])
            .join("")
            .substring(0, 2)
            .toUpperCase() || "AP";

        return (
          <div
            key={vote.id}
            className="reaction-item"
          >

            <div className="reaction-avatar">
              {initials}
            </div>

            <div className="reaction-content">

              <div className="reaction-top">

                <div>

                  <h4>
                    {employee.full_name ||
                      "Unknown Employee"}
                  </h4>

                  <p>
                    {employee.designation ||
                      "Employee"}

                    {" • "}

                    {employee.circle ||
                      employee.department ||
                      "APDCL"}
                  </p>

                  {employee.employee_code && (
                    <small>
                      {employee.employee_code}
                    </small>
                  )}

                </div>

                <span
                  className={
                    type === "UPVOTE"
                      ? "reaction-badge agree"
                      : "reaction-badge disagree"
                  }
                >
                  {type === "UPVOTE"
                    ? "👍 Agreed"
                    : "👎 Disagreed"}
                </span>

              </div>

              {vote.comment && (
                <div className="reaction-comment">
                  {vote.comment}
                </div>
              )}

            </div>

          </div>
        );
      })}
    </div>
  );
};

export default ReactionList;