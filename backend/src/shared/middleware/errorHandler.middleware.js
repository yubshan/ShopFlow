const BaseError = require("../error/base.error");
const logger = require("../utils/logger.utils");

function errorHandler (err, req, res, next){
    if(err instanceof BaseError){
        return res.status(err.statusCode).json({
            success: false, 
            message: err.message, 
            error: err.details || null, 
            data : null
        });
    }
    logger.error("Unhandled Error:", {
        message: err.message, 
        stack : err.stack
    });
    return res.status(500).json({
        success: false,
        message: "Internal server error.",
        error : null,
        data: null
    })
}

module.exports = errorHandler;