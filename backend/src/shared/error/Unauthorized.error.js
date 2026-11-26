const BaseError = require("./base.error")

class UnauthorizedError extends BaseError{
    constructor( message, details){
        super(
            401, 
            "UnAuthorized Error",
            message, 
            details
        )
    }
}

module.exports = UnauthorizedError;