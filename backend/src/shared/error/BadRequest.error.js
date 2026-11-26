const BaseError = require("./base.error")

class BadRequestError extends BaseError{
    constructor(statusCode = 400, message, details){
        super(
            statusCode, 
            "Bad-Request Error",
            message, 
            details
        )
    }
}

module.exports = BadRequestError;