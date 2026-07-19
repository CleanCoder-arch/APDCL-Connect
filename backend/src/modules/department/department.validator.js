const { z } = require("zod");

const createDepartmentSchema = z.object({
    departmentName: z
        .string()
        .trim()
        .min(3, "Department name must be at least 3 characters")
});

const updateDepartmentSchema = z.object({
    departmentName: z
        .string()
        .trim()
        .min(3, "Department name must be at least 3 characters")
});

module.exports = {
    createDepartmentSchema,
    updateDepartmentSchema
};