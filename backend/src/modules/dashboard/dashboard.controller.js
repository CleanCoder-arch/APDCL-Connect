const dashboardService = require("./dashboard.service");

class DashboardController {

    async getDashboardStats(req, res, next) {
        try {
            const stats = await dashboardService.getDashboardStats();

            res.status(200).json({
                success: true,
                message: "Dashboard statistics fetched successfully",
                data: stats
            });
        } catch (err) {
            next(err);
        }
    }

    async getStatusChart(req, res, next) {
        try {
            const data = await dashboardService.getStatusChart();

            res.status(200).json({
                success: true,
                data
            });
        } catch (err) {
            next(err);
        }
    }

    async getPriorityChart(req, res, next) {
        try {
            const data = await dashboardService.getPriorityChart();

            res.status(200).json({
                success: true,
                data
            });
        } catch (err) {
            next(err);
        }
    }

    async getMonthlyChart(req, res, next) {
        try {
            const data = await dashboardService.getMonthlyChart();

            res.status(200).json({
                success: true,
                data
            });
        } catch (err) {
            next(err);
        }
    }

    async employeeDashboard(req,res,next){

    try{

        const data =
        await dashboardService.getEmployeeDashboard(
            req.user.id
        );

        return res.json({

            success:true,

            data

        });

    }catch(error){

        next(error);

    }

}

}

module.exports = new DashboardController();