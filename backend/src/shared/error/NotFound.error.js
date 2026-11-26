const BaseError = require("./base.error")

class NotFoundError extends BaseError{
    constructor( message, details){
        super(
            404, 
            "Not-Found Error",
            message, 
            details
        )
    }
}

module.exports = NotFoundError;