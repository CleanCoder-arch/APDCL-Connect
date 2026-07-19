const { z } = require("zod");

const createPostSchema = z.object({
  title: z
    .string()
    .min(3, "Title must be at least 3 characters"),

  content: z
    .string()
    .min(5, "Content must be at least 5 characters"),
});

const createCommentSchema = z.object({
  comment: z
    .string()
    .min(1, "Comment cannot be empty")
    .max(1000, "Comment is too long"),
});

module.exports = {
  createPostSchema,
  createCommentSchema,
};