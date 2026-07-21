const { z } = require("zod");


// ==========================================
// CREATE EMPLOYEE
// All important fields required
// ==========================================

const createEmployeeSchema = z.object({

    employeeCode: z
        .string()
        .min(
            3,
            "Employee Code is required"
        ),

    fullName: z
        .string()
        .min(
            3,
            "Full Name is required"
        ),

    email: z
        .string()
        .email(
            "Invalid Email"
        ),

    phone: z
        .string()
        .min(
            10,
            "Phone number is invalid"
        ),

    departmentId:
        z.string().uuid(),

    designationId:
        z.string().uuid(),

    roleId:
        z.string().uuid(),

    password: z
        .string()
        .min(
            8,
            "Password must contain at least 8 characters"
        )

});


// ==========================================
// UPDATE EMPLOYEE
// All fields optional
// Allows partial update
// Password intentionally NOT included
// ==========================================

const updateEmployeeSchema = z.object({

    fullName:
        z.string()
            .min(3)
            .optional(),

    email:
        z.string()
            .email()
            .optional(),

    phone:
        z.string()
            .min(10)
            .optional(),

    departmentId:
        z.string()
            .uuid()
            .optional(),

    designationId:
        z.string()
            .uuid()
            .optional(),

    roleId:
        z.string()
            .uuid()
            .optional(),

    status:
        z.enum([
            "ACTIVE",
            "INACTIVE",
            "SUSPENDED"
        ])
        .optional()

}).refine(
    (data) =>
        Object.keys(data).length > 0,
    {
        message:
            "At least one field must be provided for update"
    }
);


module.exports = {
    createEmployeeSchema,
    updateEmployeeSchema
};