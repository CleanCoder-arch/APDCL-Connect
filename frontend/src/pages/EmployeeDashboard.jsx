import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getAllPosts } from "../api/post.api";

import apdclLogo from "../assets/images/9826d3e0-5464-4931-bd45-502e02519981.jpg";

const EmployeeDashboard = () => {
  const { user } = useAuth();

  const [myPosts, setMyPosts] = useState([]);

  const [dashboard, setDashboard] = useState({
    totalPosts: 0,
    engagedQueries: 0,
    engagedPeople: 0,
    posts: [],
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      setLoading(true);

      const res = await getEmployeeDashboard();

      setDashboard(res.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* Page Heading */}

      <div style={{ marginBottom: 24 }}>
        <h1
          style={{
            color: "#1e293b",
            fontSize: 42,
            fontWeight: 700,
            marginBottom: 8,
          }}
        >
          Dashboard
        </h1>

        <p
          style={{
            color: "#64748b",
            fontSize: 18,
          }}
        >
          Welcome back, {user?.fullName || "Employee"}
        </p>
      </div>

      {/* Welcome Banner */}

      <div
        style={{
          background: "linear-gradient(90deg,#233876 0%,#3152f2 100%)",
          borderRadius: 22,
          padding: 30,
          color: "#fff",
          display: "flex",
          alignItems: "center",
          gap: 22,
          marginBottom: 28,
          boxShadow: "0 15px 30px rgba(49,82,242,.18)",
        }}
      >
        <img
          src={apdclLogo}
          alt="logo"
          style={{
            width: 74,
            height: 74,
            borderRadius: 18,
            background: "#fff",
            padding: 6,
            objectFit: "cover",
          }}
        />

        <div>
          <h2
            style={{
              fontSize: 36,
              marginBottom: 6,
              fontWeight: 700,
            }}
          >
            Welcome back, {user?.fullName}
          </h2>

          <p
            style={{
              opacity: 0.9,
              fontSize: 18,
            }}
          >
            {user?.designation || "Employee"}
            {" • "}
            {user?.department || "APDCL"}
            {" • "}
            ID {user?.employeeCode}
          </p>
        </div>
      </div>

      {/* Statistics */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2,1fr)",
          gap: 25,
          marginBottom: 30,
        }}
      >
        <div
          style={{
            background: "#fff",
            borderRadius: 18,
            padding: 25,
            boxShadow: "0 6px 18px rgba(0,0,0,.06)",
          }}
        >
          <div
            style={{
              color: "#64748b",
              fontSize: 18,
            }}
          >
            Queries you've engaged with
          </div>

          <div
            style={{
              marginTop: 12,
              fontSize: 48,
              fontWeight: 700,
            }}
          >
            {stats.totalReactions}
          </div>
        </div>

        <div
          style={{
            background: "#fff",
            borderRadius: 18,
            padding: 25,
            boxShadow: "0 6px 18px rgba(0,0,0,.06)",
          }}
        >
          <div
            style={{
              color: "#64748b",
              fontSize: 18,
            }}
          >
            People engaged with your queries
          </div>

          <div
            style={{
              marginTop: 12,
              fontSize: 48,
              fontWeight: 700,
            }}
          >
            {stats.engagedPeople}
          </div>
        </div>
      </div>

      {/* Posted Queries */}

      <div
        style={{
          background: "#fff",
          borderRadius: 20,
          padding: 30,
          boxShadow: "0 6px 18px rgba(0,0,0,.06)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: 30,
          }}
        >
          <h2
            style={{
              fontSize: 30,
              color: "#1e293b",
            }}
          >
            Your Posted Queries
          </h2>

          <span
            style={{
              color: "#64748b",
              fontSize: 18,
            }}
          >
            {stats.totalPosts} posted
          </span>
        </div>

        {loading ? (
          <div
            style={{
              textAlign: "center",
              padding: 40,
            }}
          >
            Loading...
          </div>
        ) : myPosts.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              padding: 45,
              color: "#64748b",
              fontSize: 18,
            }}
          >
            You haven't posted any query yet.
            <br />
            Head to <strong>Post Query</strong> to raise one.
          </div>
        ) : (
          myPosts.map((post) => {
            const reactions = (post.upvotes || 0) + (post.downvotes || 0);

            return (
              <div
                key={post.id}
                style={{
                  paddingBottom: 20,
                  marginBottom: 20,
                  borderBottom: "1px solid #e5e7eb",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <h3
                    style={{
                      marginBottom: 8,
                    }}
                  >
                    {post.title}
                  </h3>

                  <span
                    style={{
                      color: "#64748b",
                    }}
                  >
                    {new Date(post.created_at).toLocaleString()}
                  </span>
                </div>

                <p
                  style={{
                    color: "#64748b",
                    marginBottom: 15,
                  }}
                >
                  {post.content}
                </p>

                <div
                  style={{
                    width: "100%",
                    height: 8,
                    background: "#f1f5f9",
                    borderRadius: 20,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${Math.min(reactions, 100)}%`,
                      height: "100%",
                      background: "#3152f2",
                    }}
                  />
                </div>

                <div
                  style={{
                    marginTop: 10,
                    textAlign: "right",
                    color: "#64748b",
                  }}
                >
                  {reactions} reactions
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default EmployeeDashboard;
