const express = require("express");

const router = express.Router();

const voteController =
  require("./vote.controller");

const verifyToken =
  require("../../middleware/auth.middleware");

const authorize =
  require("../../middleware/role.middleware");


// Vote on a post
router.post(
  "/posts/:postId/vote",
  verifyToken,
  authorize("Employee"),
  voteController.votePost
);


// Get vote information for a post
router.get(
  "/posts/:postId/votes",
  verifyToken,
  voteController.getPostVotes
);


module.exports = router;