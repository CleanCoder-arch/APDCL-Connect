import api from "./axios";

// ===============================
// POSTS
// ===============================

// Get all community posts
export const getAllPosts = () => {
    return api.get("/posts");
};

// Create new post
export const createPost = (postData) => {
    return api.post("/posts", postData);
};

// Get logged-in employee posts
export const getMyPosts = () => {
    return api.get("/posts/my");
};

// Get single post
export const getPostById = (id) => {
    return api.get(`/posts/${id}`);
};

// ===============================
// COMMENTS
// ===============================

export const getPostComments = (postId) => {
    return api.get(`/posts/${postId}/comments`);
};

export const addPostComment = (postId, comment) => {
    return api.post(`/posts/${postId}/comments`, {
        comment,
    });
};

// ===============================
// VOTING
// ===============================

// Upvote / Downvote / Remove vote
export const votePost = (postId, voteType) => {
    return api.post(
        `/posts/${postId}/vote`,
        {
            voteType,
        }
    );
};

// Get vote count + voter details
export const getPostVotes = (postId) => {
    return api.get(
        `/posts/${postId}/votes`
    );
};

export const deletePost = (postId) => {
  return api.delete(`/posts/${postId}`);
};