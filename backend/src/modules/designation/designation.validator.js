const { z } = require("zod");

const createDesignationSchema = z.object({
    designationName: z
        .string()
        .min(3, "Designation name must be at least 3 characters")
});

const updateDesignationSchema = z.object({
    designationName: z
        .string()
        .min(3, "Designation name must be at least 3 characters")
});

module.exports = {
    createDesignationSchema,
    updateDesignationSchema
};