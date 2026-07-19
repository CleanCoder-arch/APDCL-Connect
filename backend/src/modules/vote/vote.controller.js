const voteService = require("./vote.service");

class VoteController {
  async votePost(req, res, next) {
    try {
      const employeeId = req.user.id;
      const postId = req.params.postId;

      const { voteType } = req.body;

      const result = await voteService.votePost(
        postId,
        employeeId,
        voteType
      );

      const voteCounts =
        await voteService.getPostVotes(
          postId,
          employeeId
        );

      return res.status(200).json({
        success: true,
        message: "Vote processed successfully",
        data: {
          ...result,
          ...voteCounts,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  async getPostVotes(req, res, next) {
    try {
      const employeeId = req.user.id;
      const postId = req.params.postId;

      const result =
        await voteService.getPostVotes(
          postId,
          employeeId
        );

      return res.status(200).json({
        success: true,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new VoteController();