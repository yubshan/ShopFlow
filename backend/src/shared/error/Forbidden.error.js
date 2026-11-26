const BaseError = require("./base.error")

class ForbiddenError extends BaseError{
    constructor(message, details){
        super(
            403, 
            "Forbidden Error",
            message, 
            details
        )
    }
}

module.exports = ForbiddenError;