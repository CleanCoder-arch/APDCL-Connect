const ApiResponse = require("../utils/ApiResponse");

const home = (req, res) => {

    return res.status(200).json(

        new ApiResponse(
            200,
            "Welcome to APDCL Connect Backend API 🚀",
            {
                version: "1.0.0"
            }
        )

    );

};

module.exports = {
    home
};