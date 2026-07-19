const { z } = require("zod");

const loginSchema = z.object({
    employeeCode: z
        .string()
        .min(1, "Employee Code is required"),

    password: z
        .string()
        .min(6, "Password must be at least 6 characters")
});


const changePasswordSchema = z.object({
    currentPassword: z
        .string()
        .min(6),

    newPassword: z
        .string()
        .min(6),
});

module.exports = {
    loginSchema,
    changePasswordSchema,
};
