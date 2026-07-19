const authService = require("./auth.service");

const {
    loginSchema,
    changePasswordSchema,
} = require("./auth.validator");
class AuthController {

    async login(req, res, next) {

        try {

            const validatedData = loginSchema.parse(req.body);

            const result = await authService.login(
                validatedData.employeeCode,
                validatedData.password
            );

            return res.status(200).json({
                success: true,
                message: "Login Successful",
                data: {
                    token: result.token,
                    user: {
                        id: result.employee.id,
                        employeeCode: result.employee.employee_code,
                        fullName: result.employee.full_name,
                        role: result.role.role_name
                    }
                }
            });

        } catch (error) {
            next(error);
        }

    }

    async me(req, res, next) {
        try {
            const profile = await authService.getProfile(req.user.id);

            return res.status(200).json({
                success: true,
                message: "Profile fetched successfully",
                data: profile,
            });
        } catch (error) {
            next(error);
        }
    }

    async adminOnly(req, res) {

        return res.status(200).json({

            success: true,

            message: "Welcome Admin!",

            user: req.user

        });

    }

    async changePassword(req, res, next) {

        try {

            const validatedData =
                changePasswordSchema.parse(req.body);

            await authService.changePassword(

                req.user.id,

                validatedData.currentPassword,

                validatedData.newPassword

            );

            return res.status(200).json({

                success: true,

                message: "Password changed successfully"

            });

        } catch (error) {

            next(error);

        }

    }

}

module.exports = new AuthController();