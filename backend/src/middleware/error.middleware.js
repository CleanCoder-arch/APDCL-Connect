const { ZodError } = require("zod");

module.exports = (err, req, res, next) => {

    console.error(err);

    // Validation Errors
    if (err instanceof ZodError) {

        return res.status(400).json({
            success: false,
            message: err.issues[0].message
        });

    }

    return res.status(500).json({

        success: false,
        message: err.message || "Internal Server Error"

    });

};