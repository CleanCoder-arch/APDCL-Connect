const express = require("express");

const router = express.Router();

const postController =
  require("./post.controller");

const verifyToken =
  require("../../middleware/auth.middleware");

const authorize =
  require("../../middleware/role.middleware");

const validate =
  require("../../middleware/validate.middleware");

const {
  createPostSchema,
  createCommentSchema,
} = require("./post.validator");


// CREATE POST
router.post(
  "/",
  verifyToken,
  authorize("Employee"),
  validate(createPostSchema),
  postController.createPost
);

// ADD COMMENT
router.post(
  "/:id/comments",
  verifyToken,
  authorize("Employee"),
  validate(createCommentSchema),
  postController.addComment
);


// GET POST COMMENTS
router.get(
  "/:id/comments",
  verifyToken,
  postController.getPostComments
);

// GET MY POSTS
// IMPORTANT: Must be above /:id
router.get(
  "/my",
  verifyToken,
  authorize("Employee"),
  postController.getMyPosts
);


// GET ALL POSTS
router.get(
  "/",
  verifyToken,
  postController.getAllPosts
);


// GET SINGLE POST
router.get(
  "/:id",
  verifyToken,
  postController.getPostById
);


// ADMIN DELETE / MODERATE POST
router.delete(
  "/:id",
  verifyToken,
  authorize("Admin"),
  postController.deletePost
);


module.exports = router;