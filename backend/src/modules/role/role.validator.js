const { z } = require("zod");

const createRoleSchema = z.object({

    roleName: z
        .string()
        .min(3, "Role name is required")

});

const updateRoleSchema = z.object({

    roleName: z
        .string()
        .min(3, "Role name is required")

});

module.exports = {

    createRoleSchema,

    updateRoleSchema

};