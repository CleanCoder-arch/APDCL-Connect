const CommunityHeader = ({ totalPosts }) => {
  return (
    <div className="community-header">
      <div>
        <h1>Company Queries</h1>

        <p>
          View and manage discussions shared across APDCL employees.
        </p>
      </div>

      <div className="community-summary-card">
        <h2>{totalPosts}</h2>
        <span>Total Queries</span>
      </div>
    </div>
  );
};

export default CommunityHeader;