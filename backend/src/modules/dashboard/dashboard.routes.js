const express = require("express");

const router = express.Router();

const dashboardController = require("./dashboard.controller");
const verifyToken = require("../../middleware/auth.middleware");

router.get(
    "/stats",
    verifyToken,
    dashboardController.getDashboardStats
);

router.get(
    "/status-chart",
    verifyToken,
    dashboardController.getStatusChart
);

router.get(
    "/priority-chart",
    verifyToken,
    dashboardController.getPriorityChart
);

router.get(
    "/monthly-chart",
    verifyToken,
    dashboardController.getMonthlyChart
);



module.exports = router;