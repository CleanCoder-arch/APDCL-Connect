const express = require("express");

const router = express.Router();

const complaintCategoryController =
    require("./complaint-category.controller");

const verifyToken =
    require("../../middleware/auth.middleware");

router.get(
    "/",
    verifyToken,
    complaintCategoryController.getAllCategories
);

module.exports = router;