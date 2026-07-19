const postService = require("./post.service");

class PostController {
  async createPost(req, res, next) {
    try {
      const employeeId = req.user.id;

      const post = await postService.createPost(
        employeeId,
        req.body
      );

      return res.status(201).json({
        success: true,
        message: "Post created successfully",
        data: post,
      });
    } catch (error) {
      next(error);
    }
  }

  async getAllPosts(req, res, next) {
    try {
      const posts =
        await postService.getAllPosts();

      return res.status(200).json({
        success: true,
        data: posts,
      });
    } catch (error) {
      next(error);
    }
  }

  async getMyPosts(req, res, next) {
    try {
      const employeeId = req.user.id;

      const posts =
        await postService.getMyPosts(
          employeeId
        );

      return res.status(200).json({
        success: true,
        data: posts,
      });
    } catch (error) {
      next(error);
    }
  }

  async getPostById(req, res, next) {
    try {
      const post =
        await postService.getPostById(
          req.params.id
        );

      return res.status(200).json({
        success: true,
        data: post,
      });
    } catch (error) {
      next(error);
    }
  }

  async deletePost(req, res, next) {
    try {
      const post =
        await postService.deletePost(
          req.params.id
        );

      return res.status(200).json({
        success: true,
        message:
          "Post deleted successfully",
        data: post,
      });
    } catch (error) {
      next(error);
    }
  }

  async addComment(req, res, next) {
  try {
    const postId = req.params.id;
    const employeeId = req.user.id;

    const { comment } = req.body;

    const result = await postService.addComment(
      postId,
      employeeId,
      comment
    );

    return res.status(201).json({
      success: true,
      message: "Comment added successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
}


async getPostComments(req, res, next) {
  try {
    const postId = req.params.id;

    const comments =
      await postService.getPostComments(postId);

    return res.status(200).json({
      success: true,
      data: comments,
    });
  } catch (error) {
    next(error);
  }
}
}

module.exports = new PostController();