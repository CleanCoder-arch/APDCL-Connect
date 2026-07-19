import { useEffect, useState } from "react";

import {
  getAllPosts,
  getPostVotes,
  votePost,
  createPost,
} from "../api/post.api";

import PostComments from "../components/post/PostComments";

const CommunityFeed = () => {
  const [posts, setPosts] = useState([]);
  const [votes, setVotes] = useState({});
  const [loading, setLoading] = useState(true);

  const [openCommentsPostId, setOpenCommentsPostId] = useState(null);
  const [showVoters, setShowVoters] = useState(null);

  // Create Post States
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [postTitle, setPostTitle] = useState("");
  const [postContent, setPostContent] = useState("");
  const [creatingPost, setCreatingPost] = useState(false);

  // ===============================
  // LOAD POSTS
  // ===============================

  const loadPosts = async () => {
    try {
      setLoading(true);

      const response = await getAllPosts();

      const postList = response.data?.data || [];

      setPosts(postList);

      // Load vote information
      const voteResults = await Promise.all(
        postList.map(async (post) => {
          try {
            const voteResponse = await getPostVotes(post.id);

            return {
              postId: post.id,
              data: voteResponse.data?.data,
            };
          } catch (error) {
            console.error("Unable to load votes:", error);

            return {
              postId: post.id,
              data: {
                upvotes: 0,
                downvotes: 0,
                userVote: null,
                upvotedBy: [],
                downvotedBy: [],
              },
            };
          }
        }),
      );

      const voteMap = {};

      voteResults.forEach((item) => {
        voteMap[item.postId] = item.data;
      });

      setVotes(voteMap);
    } catch (error) {
      console.error("Unable to load posts:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPosts();
  }, []);

  // ===============================
  // CREATE POST
  // ===============================

  const handleCreatePost = async (e) => {
    e.preventDefault();

    if (!postTitle.trim()) {
      alert("Please enter a post title");
      return;
    }

    if (!postContent.trim()) {
      alert("Please enter post content");
      return;
    }

    try {
      setCreatingPost(true);

      await createPost({
        title: postTitle.trim(),
        content: postContent.trim(),
      });

      alert("Post created successfully");

      // Clear form
      setPostTitle("");
      setPostContent("");

      // Close create post form
      setShowCreatePost(false);

      // Reload posts
      await loadPosts();
    } catch (error) {
      console.error("Unable to create post:", error);

      alert(
        error.response?.data?.message ||
          "Unable to create post",
      );
    } finally {
      setCreatingPost(false);
    }
  };

  // ===============================
  // HANDLE VOTE
  // ===============================

  const handleVote = async (postId, voteType) => {
    try {
      const response = await votePost(postId, voteType);

      setVotes((previous) => ({
        ...previous,

        [postId]: {
          ...previous[postId],

          ...response.data.data,
        },
      }));
    } catch (error) {
      console.error("Unable to vote:", error);

      alert(
        error.response?.data?.message ||
          "Unable to process vote",
      );
    }
  };

  // ===============================
  // LOADING
  // ===============================

  if (loading) {
    return <h2>Loading Community Feed...</h2>;
  }

  return (
    <div>
      {/* ===============================
          HEADER
      =============================== */}

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "30px",
        }}
      >
        <div>
          <h1
            style={{
              marginBottom: "5px",
            }}
          >
            Community Feed
          </h1>

          <p>
            View posts and discussions from APDCL employees.
          </p>
        </div>

        <button
          onClick={() => setShowCreatePost(true)}
        >
          + Create Post
        </button>
      </div>

      {/* ===============================
          CREATE POST FORM
      =============================== */}

      {showCreatePost && (
        <div
          style={{
            background: "white",
            padding: "25px",
            border: "1px solid #dbe2ea",
            borderRadius: "10px",
            marginBottom: "25px",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "20px",
            }}
          >
            <h2>Create New Post</h2>

            <button
              onClick={() => {
                setShowCreatePost(false);
                setPostTitle("");
                setPostContent("");
              }}
            >
              Close
            </button>
          </div>

          <form onSubmit={handleCreatePost}>
            {/* TITLE */}

            <div
              style={{
                marginBottom: "15px",
              }}
            >
              <label
                style={{
                  display: "block",
                  marginBottom: "5px",
                  fontWeight: "600",
                }}
              >
                Title
              </label>

              <input
                type="text"
                value={postTitle}
                onChange={(e) =>
                  setPostTitle(e.target.value)
                }
                placeholder="Enter post title"
                style={{
                  width: "100%",
                  padding: "12px",
                  border: "1px solid #dbe2ea",
                  borderRadius: "5px",
                  boxSizing: "border-box",
                }}
              />
            </div>

            {/* CONTENT */}

            <div
              style={{
                marginBottom: "15px",
              }}
            >
              <label
                style={{
                  display: "block",
                  marginBottom: "5px",
                  fontWeight: "600",
                }}
              >
                Content
              </label>

              <textarea
                value={postContent}
                onChange={(e) =>
                  setPostContent(e.target.value)
                }
                placeholder="Write your post..."
                rows="5"
                style={{
                  width: "100%",
                  padding: "12px",
                  border: "1px solid #dbe2ea",
                  borderRadius: "5px",
                  resize: "vertical",
                  boxSizing: "border-box",
                }}
              />
            </div>

            {/* ACTION BUTTONS */}

            <div
              style={{
                display: "flex",
                gap: "10px",
              }}
            >
              <button
                type="submit"
                disabled={creatingPost}
              >
                {creatingPost
                  ? "Creating..."
                  : "Create Post"}
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowCreatePost(false);
                  setPostTitle("");
                  setPostContent("");
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ===============================
          POSTS
      =============================== */}

      {posts.length === 0 ? (
        <p>No posts available.</p>
      ) : (
        posts.map((post) => {
          const voteData = votes[post.id] || {
            upvotes: 0,
            downvotes: 0,
            userVote: null,
            upvotedBy: [],
            downvotedBy: [],
          };

          return (
            <div
              key={post.id}
              style={{
                background: "white",
                padding: "25px",
                border: "1px solid #dbe2ea",
                borderRadius: "10px",
                marginBottom: "20px",
              }}
            >
              {/* EMPLOYEE */}

              <div
                style={{
                  fontWeight: "600",
                  marginBottom: "15px",
                }}
              >
                {post.employees?.full_name ||
                  "Employee"}

                {post.employees?.employee_code && (
                  <span
                    style={{
                      marginLeft: "8px",
                      fontWeight: "normal",
                    }}
                  >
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

              <h2>{post.title}</h2>

              <p>{post.content}</p>

              <p
                style={{
                  fontSize: "14px",
                  marginTop: "15px",
                }}
              >
                {post.created_at
                  ? new Date(
                      post.created_at,
                    ).toLocaleString()
                  : ""}
              </p>

              <hr />

              {/* ACTIONS */}

              <div
                style={{
                  display: "flex",
                  gap: "12px",
                  marginTop: "15px",
                  flexWrap: "wrap",
                }}
              >
                <button
                  onClick={() =>
                    handleVote(
                      post.id,
                      "UPVOTE",
                    )
                  }
                  style={{
                    fontWeight:
                      voteData.userVote ===
                      "UPVOTE"
                        ? "bold"
                        : "normal",
                  }}
                >
                  👍 Upvote {voteData.upvotes}
                </button>

                <button
                  onClick={() =>
                    handleVote(
                      post.id,
                      "DOWNVOTE",
                    )
                  }
                  style={{
                    fontWeight:
                      voteData.userVote ===
                      "DOWNVOTE"
                        ? "bold"
                        : "normal",
                  }}
                >
                  👎 Downvote{" "}
                  {voteData.downvotes}
                </button>

                <button
                  onClick={() =>
                    setOpenCommentsPostId(
                      openCommentsPostId ===
                        post.id
                        ? null
                        : post.id,
                    )
                  }
                >
                  💬 Comments
                </button>

                <button
                  onClick={() =>
                    setShowVoters(
                      showVoters === post.id
                        ? null
                        : post.id,
                    )
                  }
                >
                  👥 View Voters
                </button>
              </div>

              {/* ===============================
                  COMMENTS
              =============================== */}

              {openCommentsPostId ===
                post.id && (
                <PostComments
                  postId={post.id}
                  onClose={() =>
                    setOpenCommentsPostId(
                      null,
                    )
                  }
                />
              )}

              {/* ===============================
                  VOTER LIST
              =============================== */}

              {showVoters === post.id && (
                <div
                  style={{
                    marginTop: "20px",
                    padding: "15px",
                    background: "#f8fafc",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      gap: "50px",
                    }}
                  >
                    {/* UPVOTES */}

                    <div>
                      <strong>
                        👍 Upvoted By
                      </strong>

                      {voteData.upvotedBy
                        ?.length > 0 ? (
                        voteData.upvotedBy.map(
                          (employee) => (
                            <p
                              key={
                                employee.id
                              }
                            >
                              {
                                employee.fullName
                              }{" "}
                              (
                              {
                                employee.employeeCode
                              }
                              )
                            </p>
                          ),
                        )
                      ) : (
                        <p>No upvotes</p>
                      )}
                    </div>

                    {/* DOWNVOTES */}

                    <div>
                      <strong>
                        👎 Downvoted By
                      </strong>

                      {voteData.downvotedBy
                        ?.length > 0 ? (
                        voteData.downvotedBy.map(
                          (employee) => (
                            <p
                              key={
                                employee.id
                              }
                            >
                              {
                                employee.fullName
                              }{" "}
                              (
                              {
                                employee.employeeCode
                              }
                              )
                            </p>
                          ),
                        )
                      ) : (
                        <p>No downvotes</p>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })
      )}
    </div>
  );
};

export default CommunityFeed;