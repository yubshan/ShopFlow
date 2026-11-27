const BaseError = require("./base.error")

class ConflictError extends BaseError{
    constructor(message, details){
        super(
            409, 
            "Conflict-entry Error",
            message, 
            details
        )
    }
}

module.exports = ConflictError;