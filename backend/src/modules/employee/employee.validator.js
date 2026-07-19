const { z } = require("zod");

const createEmployeeSchema = z.object({

    employeeCode: z
        .string()
        .min(3, "Employee Code is required"),

    fullName: z
        .string()
        .min(3, "Full Name is required"),

    email: z
        .string()
        .email("Invalid Email"),

    phone: z
        .string()
        .min(10, "Phone number is invalid"),

    departmentId: z.string().uuid(),

    designationId: z.string().uuid(),

    roleId: z.string().uuid(),

    password: z
        .string()
        .min(8, "Password must contain at least 8 characters")

});

const updateEmployeeSchema = z.object({

    fullName: z.string().min(3),

    email: z.string().email(),

    phone: z.string().min(10),

    departmentId: z.string().uuid(),

    designationId: z.string().uuid(),

    roleId: z.string().uuid(),

    status: z.enum([
        "ACTIVE",
        "INACTIVE",
        "SUSPENDED"
    ])

});

module.exports = {
    createEmployeeSchema,
    updateEmployeeSchema
};