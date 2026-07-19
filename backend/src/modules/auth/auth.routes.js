const express = require("express");

const router = express.Router();

const authController = require("./auth.controller");

const authMiddleware = require("../../middleware/auth.middleware");

const authorize = require("../../middleware/role.middleware");

router.post("/login", authController.login);

router.get(
    "/me",
    authMiddleware,
    authController.me
);

router.get(
    "/admin",
    authMiddleware,
    authorize("Admin"),
    authController.adminOnly
);

router.put(
    "/change-password",
    authMiddleware,
    authController.changePassword
);

module.exports = router;