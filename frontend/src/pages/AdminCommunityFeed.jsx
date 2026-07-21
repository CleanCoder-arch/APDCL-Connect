import { useEffect, useState } from "react";

import { getAllPosts, deletePost, getPostComments } from "../api/post.api";

import CommunityHeader from "../components/post/CommunityHeader";
import CommunityCard from "../components/post/CommunityCard";
import PostComments from "../components/post/PostComments";

const AdminCommunityFeed = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [openCommentsPostId, setOpenCommentsPostId] = useState(null);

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
  // VIEW COMMENTS
  // ===============================

  const handleViewComments = (postId) => {
    if (openCommentsPostId === postId) {
      setOpenCommentsPostId(null);
    } else {
      setOpenCommentsPostId(postId);
    }
  };

  // ===============================
  // DELETE POST
  // ===============================

  const handleDeletePost = async (postId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this post?",
    );

    if (!confirmed) return;

    try {
      await deletePost(postId);

      setPosts((previous) => previous.filter((post) => post.id !== postId));
    } catch (err) {
      console.error(err);

      alert(err.response?.data?.message || "Unable to delete post");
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
      <CommunityHeader totalPosts={posts.length} />

      {posts.length === 0 ? (
        <p>No company queries found.</p>
      ) : (
        posts.map((post) => (
          <div key={post.id}>
            <CommunityCard
              post={post}
              onDelete={handleDeletePost}
              onViewComments={handleViewComments}
            />

            {openCommentsPostId === post.id && (
              <PostComments
                postId={post.id}
                onClose={() => setOpenCommentsPostId(null)}
              />
            )}
          </div>
        ))
      )}
    </div>
  );
};

export default AdminCommunityFeed;
