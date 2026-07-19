const { z } = require("zod");

// ================================
// Create Complaint
// ================================

const createComplaintSchema = z.object({
  title: z
    .string()
    .min(5, "Title must be at least 5 characters")
    .max(200, "Title cannot exceed 200 characters"),

  description: z
    .string()
    .min(10, "Description must be at least 10 characters"),

  departmentId: z
    .string()
    .uuid("Invalid department ID"),

  categoryId: z
    .string()
    .uuid("Invalid category ID"),

  priority: z.enum([
    "LOW",
    "MEDIUM",
    "HIGH",
    "CRITICAL",
  ]),

  attachmentUrl: z
    .string()
    .nullable()
    .optional()
    .or(z.literal("")),

  remarks: z
    .string()
    .nullable()
    .optional(),
});

// ================================
// Assign Complaint
// ================================

const assignComplaintSchema = z.object({
  assignedTo: z
    .string()
    .uuid("Invalid employee ID"),
});

// ================================
// Update Complaint Status
// ================================

const updateStatusSchema = z.object({
  status: z.enum([
    "OPEN",
    "IN_PROGRESS",
    "RESOLVED",
    "REJECTED",
    "CLOSED",
  ]),

  remarks: z
    .string()
    .optional(),
});

// ================================
// Update Complaint
// ================================

const updateComplaintSchema = z.object({
  title: z
    .string()
    .min(5, "Title must be at least 5 characters")
    .max(200, "Title cannot exceed 200 characters"),

  description: z
    .string()
    .min(10, "Description must be at least 10 characters"),

  departmentId: z
    .string()
    .uuid("Invalid department ID"),

  categoryId: z
    .string()
    .uuid("Invalid category ID"),

  priority: z.enum([
    "LOW",
    "MEDIUM",
    "HIGH",
    "CRITICAL",
  ]),

  attachmentUrl: z
    .string()
    .nullable()
    .optional()
    .or(z.literal("")),

  remarks: z
    .string()
    .nullable()
    .optional(),
});

module.exports = {
  createComplaintSchema,
  assignComplaintSchema,
  updateStatusSchema,
  updateComplaintSchema,
};